import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getIdToken } from "@/services/firebase-auth.service";
import { useAppDispatch } from "@/app/hooks";
import {
  setInitialized,
  login,
  logout,
} from "@/features/auth/store/auth.slice";
import { apiClient } from "@/shared/api/axios.instance";
import type { ApiResponse, UserProfile } from "@/shared/types";

/**
 * Listens to Firebase auth state changes and hydrates Redux accordingly.
 *
 * WHY this exists:
 * - Firebase persists auth sessions in IndexedDB by default.
 * - On page refresh, Firebase silently re-authenticates the user.
 * - This hook catches that event, fetches the user profile from our backend,
 *   and populates Redux so the app renders the correct state immediately.
 *
 * Mount this ONCE at the app root (e.g., in Providers or App).
 */
export function useAuthStateListener() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Firebase has a valid session — get the token and verify with backend
          const token = await getIdToken();

          if (token) {
            const { data } =
              await apiClient.post<ApiResponse<UserProfile>>(
                "/auth/verify-token",
              );

            dispatch(
              login({
                user: data.data,
                token,
              }),
            );
          }
        } catch {
          // Token verification failed — session is stale, clean up
          dispatch(logout());
        }
      } else {
        // No Firebase user — ensure Redux is clean
        dispatch(logout());
      }

      // Mark auth as resolved regardless of outcome
      dispatch(setInitialized());
    });

    return unsubscribe;
  }, [dispatch]);
}
