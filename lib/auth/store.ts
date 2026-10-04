// In-memory auth store (client only). Never import this in server components or route handlers:
// on the server a module variable is shared between all requests.

export type AuthUser = {
  id: string;
  isAdmin: boolean;
  [key: string]: unknown;
};

let accessToken: string | null = null;
let currentUser: AuthUser | null = null;

export const getAccessToken = () => accessToken;
export const setAccessToken = (token: string | null) => {
  accessToken = token;
};
export const getUser = () => currentUser;
export const setUser = (user: AuthUser | null) => {
  currentUser = user;
};
export const clearAuth = () => {
  accessToken = null;
  currentUser = null;
};

// Where to send a user after login. Admin panel isn't built yet; this is the one place to change.
export const homeRouteFor = (user: AuthUser | null) => (user?.isAdmin ? "/admin/dashboard" : "/dashboard");

// Reads { accessToken, user } from verify-otp / refresh responses.
// Accepts isAdmin at user.isAdmin, user.userChild.isAdmin or top level, and userId at top level.
export function normalizeSession(data: unknown): { accessToken: string; user: AuthUser } | null {
  const d = (data ?? {}) as Record<string, any>;
  const raw = (d.user ?? {}) as Record<string, any>;
  const id = raw.id ?? d.userId;

  if (typeof d.accessToken !== "string" || !id) return null;

  const isAdmin = Boolean(raw.isAdmin ?? raw.userChild?.isAdmin ?? d.isAdmin ?? false);
  return { accessToken: d.accessToken, user: { ...raw, id: String(id), isAdmin } };
}