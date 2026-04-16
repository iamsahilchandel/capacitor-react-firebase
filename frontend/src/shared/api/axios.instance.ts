import axios from "axios";
import { getIdToken } from "@/services/firebase-auth.service";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor — attaches the Firebase ID token to every outgoing request.
 *
 * Why here and not in a React hook?
 * - Axios interceptors run outside of React's component tree.
 * - The token comes from Firebase Auth (module-level), not from Redux.
 * - This guarantees every request to our backend is authenticated.
 */
apiClient.interceptors.request.use(
  async (config) => {
    const token = await getIdToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

/**
 * Response interceptor — handles auth errors globally.
 */
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      // Token expired or revoked — try refreshing once
      const freshToken = await getIdToken(true);
      if (freshToken && error.config) {
        error.config.headers.Authorization = `Bearer ${freshToken}`;
        return apiClient.request(error.config);
      }
      // If refresh also fails, let the error propagate
      // The UI layer (e.g., error boundary or auth listener) handles the redirect
    }
    return Promise.reject(error);
  },
);
