import { useMutation } from "@tanstack/react-query";
import { apiClient } from "@/shared/api/axios.instance";
import type { ApiResponse, UserProfile } from "@/shared/types";

/**
 * Verify the Firebase ID token with our backend.
 *
 * The token is attached automatically via the Axios interceptor,
 * so we just need to hit the endpoint. The backend decodes the token,
 * upserts the user, and returns the profile.
 */
async function verifyToken(): Promise<UserProfile> {
  const { data } = await apiClient.post<ApiResponse<UserProfile>>(
    "/auth/verify-token",
  );
  return data.data;
}

/**
 * Server-side logout — revokes Firebase refresh tokens for this user.
 */
async function logoutFromServer(): Promise<void> {
  await apiClient.post("/auth/logout");
}

// ─── Mutations ────────────────────────────────────────────────

export function useVerifyToken() {
  return useMutation({
    mutationFn: verifyToken,
  });
}

export function useLogoutFromServer() {
  return useMutation({
    mutationFn: logoutFromServer,
  });
}
