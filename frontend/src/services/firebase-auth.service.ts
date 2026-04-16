import {
  signInWithPhoneNumber,
  RecaptchaVerifier,
  type ConfirmationResult,
  type UserCredential,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

/**
 * Firebase Phone Auth Service
 *
 * Thin module-level wrapper around Firebase's phone auth APIs.
 * Holds the non-serializable `ConfirmationResult` in module scope
 * so it persists across page navigations (Phone → OTP).
 *
 * WHY module-level?
 * - `ConfirmationResult` is not serializable (can't go in Redux or route state).
 * - It must survive the navigation from /auth/phone → /auth/otp.
 * - A singleton service is the cleanest approach for this.
 */

let confirmationResult: ConfirmationResult | null = null;
let recaptchaVerifier: RecaptchaVerifier | null = null;

/**
 * Initialize the invisible reCAPTCHA verifier.
 * Must be called once before `sendOtp` — typically when the Phone page mounts.
 *
 * @param containerId - The DOM element ID where reCAPTCHA will be rendered.
 *                      Use an invisible container (e.g., a hidden div).
 */
export function initRecaptcha(containerId: string): void {
  // Tear down any existing instance to avoid duplicates during HMR
  if (recaptchaVerifier) {
    recaptchaVerifier.clear();
    recaptchaVerifier = null;
  }

  recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
    size: "invisible",
    callback: () => {
      // reCAPTCHA solved — will proceed with signInWithPhoneNumber
    },
    "expired-callback": () => {
      // Reset so the next attempt gets a fresh challenge
      recaptchaVerifier?.clear();
      recaptchaVerifier = null;
    },
  });
}

/**
 * Send OTP to the given phone number via Firebase.
 *
 * @param phoneNumber - E.164 format (e.g., "+919876543210")
 * @throws Error if reCAPTCHA is not initialized
 */
export async function sendOtp(phoneNumber: string): Promise<void> {
  if (!recaptchaVerifier) {
    throw new Error(
      "[FirebaseAuthService] RecaptchaVerifier not initialized. Call initRecaptcha() first.",
    );
  }

  confirmationResult = await signInWithPhoneNumber(
    auth,
    phoneNumber,
    recaptchaVerifier,
  );
}

/**
 * Verify the OTP code entered by the user.
 *
 * @param otp - The 6-digit code
 * @returns The Firebase UserCredential on success
 * @throws Error if no OTP was sent yet (confirmationResult is null)
 */
export async function verifyOtp(otp: string): Promise<UserCredential> {
  if (!confirmationResult) {
    throw new Error(
      "[FirebaseAuthService] No OTP has been sent. Call sendOtp() first.",
    );
  }

  const credential = await confirmationResult.confirm(otp);

  // Clean up after successful verification
  confirmationResult = null;

  return credential;
}

/**
 * Get the current Firebase ID token for the authenticated user.
 * This is what you send to the backend as `Authorization: Bearer <token>`.
 *
 * @param forceRefresh - If true, forces a token refresh even if the current one hasn't expired
 * @returns The ID token string, or null if no user is signed in
 */
export async function getIdToken(forceRefresh = false): Promise<string | null> {
  const user = auth.currentUser;
  if (!user) return null;

  return user.getIdToken(forceRefresh);
}

/**
 * Sign the user out of Firebase Auth.
 */
export async function signOut(): Promise<void> {
  confirmationResult = null;

  if (recaptchaVerifier) {
    recaptchaVerifier.clear();
    recaptchaVerifier = null;
  }

  await auth.signOut();
}

/**
 * Check if an OTP has been sent (i.e., confirmationResult exists).
 * Useful for guarding the OTP page.
 */
export function hasActiveOtpSession(): boolean {
  return confirmationResult !== null;
}
