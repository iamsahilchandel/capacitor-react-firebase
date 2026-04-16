import { useCallback } from "react";
import { useAppDispatch } from "@/app/hooks";
import { login } from "@/features/auth/store/auth.slice";
import { useVerifyToken } from "@/features/auth/api/auth.queries";
import * as firebaseAuthService from "@/services/firebase-auth.service";

/**
 * Custom hook encapsulating the full phone auth flow.
 *
 * Flow:
 *  1. initRecaptcha() — call once when Phone page mounts
 *  2. sendOtp(phoneNumber) — triggers Firebase SMS
 *  3. verifyOtp(otp) — confirms OTP, gets Firebase credential,
 *     extracts ID token, sends to backend, dispatches login to Redux
 */
export function usePhoneAuth() {
  const dispatch = useAppDispatch();
  const verifyTokenMutation = useVerifyToken();

  /**
   * Initialize invisible reCAPTCHA. Call in useEffect on Phone page.
   */
  const initRecaptcha = useCallback((containerId: string) => {
    firebaseAuthService.initRecaptcha(containerId);
  }, []);

  /**
   * Send OTP to the phone number via Firebase.
   * reCAPTCHA must be initialized before calling this.
   */
  const sendOtp = useCallback(async (phoneNumber: string) => {
    await firebaseAuthService.sendOtp(phoneNumber);
  }, []);

  /**
   * Verify the OTP, exchange for Firebase credential,
   * send token to backend, and dispatch login to Redux.
   */
  const verifyOtp = useCallback(
    async (otp: string) => {
      // 1. Confirm OTP with Firebase → get UserCredential
      const credential = await firebaseAuthService.verifyOtp(otp);

      // 2. Extract the Firebase ID token
      const idToken = await credential.user.getIdToken();

      // 3. Send token to our backend → get user profile
      // Note: the Axios interceptor attaches the token automatically,
      // but we also manually set it in the store here
      const userProfile = await verifyTokenMutation.mutateAsync();

      // 4. Dispatch login to Redux with the real user profile
      dispatch(
        login({
          user: userProfile,
          token: idToken,
        }),
      );

      return userProfile;
    },
    [dispatch, verifyTokenMutation],
  );

  return {
    initRecaptcha,
    sendOtp,
    verifyOtp,
    isVerifyingToken: verifyTokenMutation.isPending,
  };
}
