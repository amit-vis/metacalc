import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { clearAuth, getAccessToken, getUser, normalizeSession, setAccessToken, setUser, type AuthUser } from "../auth/store";

// Normal API calls go straight to Express. Only verify-otp / refresh / logout go through Next (/api/auth/*).
export const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}/app`,
  timeout: 15000,
  withCredentials: true,
});

// Routes that must never trigger a refresh on 401
const PUBLIC_PATHS = ["/user/send-otp", "/user/verify-otp", "/user/create", "/user/refresh"];

axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/* ---------- Refresh: only ONE refresh at a time ----------
   Express rotates the refresh token and revokes the whole family on reuse.
   Two parallel refreshes (two 401s together, React StrictMode running effects twice,
   or two open tabs) would send the same rt twice → reuse detected → user logged out.
   - refreshPromise: dedupes calls inside one tab
   - navigator.locks: makes other tabs wait, so they send the NEW rt cookie */

let refreshPromise: Promise<AuthUser | null> | null = null;

async function doRefresh(): Promise<AuthUser | null> {
  try {
    const { data } = await axios.post("/api/auth/refresh", {}, { timeout: 15000 });
    const session = normalizeSession(data);
    if (!session) throw new Error("Bad refresh response");
    setAccessToken(session.accessToken);
    setUser(session.user);
    return session.user;
  } catch {
    clearAuth();
    return null;
  }
}

export function refreshSession(): Promise<AuthUser | null> {
  if (refreshPromise) return refreshPromise;

  const run: Promise<AuthUser | null> =
    typeof navigator !== "undefined" && navigator.locks
      ? new Promise((resolve) => {
          navigator.locks
            .request("metacalc-refresh", async () => resolve(await doRefresh()))
            .catch(() => resolve(null));
        })
      : doRefresh();

  const current = run.finally(() => {
    refreshPromise = null;
  });
  refreshPromise = current;
  return current;
}

// Call on protected pages: uses the in-memory token if present, otherwise refreshes (e.g. after page reload)
export async function initAuth(): Promise<AuthUser | null> {
  if (getAccessToken() && getUser()) return getUser();
  return refreshSession();
}

function redirectToLogin() {
  if (typeof window === "undefined") return;
  const onAdmin = window.location.pathname.startsWith("/admin");
  // ⬇️ pehle yahan "/admin/login" tha — middleware "/admin/signin" use karta hai. Mismatch tha.
  window.location.href = onAdmin ? "/admin/signin" : "/signin";
}

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    const isPublic = PUBLIC_PATHS.some((p) => original?.url?.includes(p));

    if (error.response?.status !== 401 || !original || original._retry || isPublic) {
      return Promise.reject(error);
    }

    original._retry = true;
    const user = await refreshSession();

    if (!user) {
      redirectToLogin();
      return Promise.reject(error);
    }

    original.headers.Authorization = `Bearer ${getAccessToken()}`;
    return axiosInstance(original);
  }
);