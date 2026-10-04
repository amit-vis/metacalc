import axios from "axios";
import { axiosInstance, refreshSession } from "./axios";
import { clearAuth, getAccessToken, normalizeSession, setAccessToken, setUser, type AuthUser } from "../auth/store";

/* ---------- Error messages ----------
   Every function below throws `new Error(readableMessage)`, so the forms'
   existing catch blocks (errorMessage(err, fallback)) show it as-is. */

const CODE_MESSAGES: Record<string, string> = {
  TOO_MANY_ATTEMPTS: "Too many attempts. Try again after some time.",
  BACKEND_UNREACHABLE: "Server is not reachable. Try again in a moment.",
};

function toError(err: unknown, fallback: string): Error {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as Record<string, unknown> | undefined;
    if (!err.response) return new Error("Network error. Check your connection and try again.");
    if (typeof data?.message === "string") return new Error(data.message);
    if (typeof data?.error === "string" && CODE_MESSAGES[data.error]) return new Error(CODE_MESSAGES[data.error]);
    if (err.response.status === 429) return new Error(CODE_MESSAGES.TOO_MANY_ATTEMPTS);
  }
  return new Error(fallback);
}

/* ---------- Request bodies ----------
   { phone } or { email }, same keys your otpPerPhone / otpVerify rate limiters read. */

export const identifierBody = (p: { type: "phone" | "email"; value: string }): Record<string, string> => ({
  [p.type]: p.value,
});

/* ---------- API calls ---------- */

// Direct to Express
export async function sendOtp(body: Record<string, string>) {
  try {
    await axiosInstance.post("/user/send-otp", body);
  } catch (err) {
    throw toError(err, "Couldn't send the OTP. Try again in a moment.");
  }
}

// Direct to Express. Keys must match what upsertUserController reads.
export async function createUser(payload: Record<string, unknown>) {
  try {
    await axiosInstance.post("/user/create", payload);
  } catch (err) {
    throw toError(err, "Couldn't create your account. Try again in a moment.");
  }
}

export async function updateUserDetails(payload: Record<string, unknown>) {
  try {
    const token = getAccessToken();
    const res = await axiosInstance.patch(
      "/user/updateUserDetails",
      payload,
      { headers: token ? { Authorization: `Bearer ${token}` } : {} }
    );
    return res.data;   // 👈 ye tera backend ka { success, message, data } hai
  } catch (err) {
    throw toError(err, "Couldn't update your account. Try again in a moment.");
  }
}
 


// Through Next, so the rt cookie is set on our domain
export async function verifyOtp(body: Record<string, string>): Promise<AuthUser> {
  let data: unknown;
  try {
    ({ data } = await axios.post("/api/auth/verify-otp", body, { timeout: 15000 }));
  } catch (err) {
    throw toError(err, "That OTP didn't work. Check the code and try again.");
  }

  const session = normalizeSession(data);
  if (!session) throw new Error("Unexpected response from server. Try again.");
  console.log("session", session);

  setAccessToken(session.accessToken);
  setUser(session.user);
  return session.user;
}

// Through Next, so the rt cookie is removed from our domain
export async function logout() {
  const send = () => {
    const token = getAccessToken();
    return axios.post("/api/auth/logout", {}, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  };

  try {
    await send();
  } catch (err) {
    // Access token expired → refresh once so Express can revoke the refresh token too
    if (axios.isAxiosError(err) && err.response?.status === 401 && (await refreshSession())) {
      await send().catch(() => {});
    }
  } finally {
    clearAuth();
  }
}

export async function getAllSession(){
  
    const token = getAccessToken();
    const response = await axiosInstance.get("/user/sessions", { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    return response.data;
 
}

export async function deleteSession(familyId: string){
  
    const token = getAccessToken();
    const response = await axiosInstance.delete(`/user/sessions/${familyId}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    return response.data;
 

}

export async function deactivateUser(reason: string){
  const token = getAccessToken();
  const response = await axiosInstance.post("/user/deactivate-user", { reason }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  return response.data;
}

export async function deleteUser(deleteInputText: string){
  const token = getAccessToken();
  const response = await axiosInstance.post("/user/delete-user", { deleteInputText }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
  return response.data;
}