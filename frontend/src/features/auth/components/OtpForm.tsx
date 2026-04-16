import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useLocation } from "react-router-dom";
import {
  otpSchema,
  type OtpFormValues,
} from "@/features/auth/schemas/auth.schema";
import { usePhoneAuth } from "@/features/auth/hooks/usePhoneAuth";
import { hasActiveOtpSession } from "@/services/firebase-auth.service";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import { AlertCircle, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

const RESEND_COOLDOWN_SECONDS = 30;
const RECAPTCHA_CONTAINER_ID = "recaptcha-resend-container";

interface OtpLocationState {
  phoneNumber?: string;
}

export function OtpForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { initRecaptcha, sendOtp, verifyOtp } = usePhoneAuth();
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [resendError, setResendError] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const { phoneNumber } = (location.state as OtpLocationState) ?? {};

  // Guard: redirect to phone page if no phone number or no active OTP session
  useEffect(() => {
    if (!phoneNumber || !hasActiveOtpSession()) {
      navigate("/auth/phone", { replace: true });
    }
  }, [phoneNumber, navigate]);

  // Countdown timer for resend cooldown
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  });

  const handleResend = async () => {
    if (!phoneNumber || cooldown > 0 || isResending) return;
    setResendError(null);
    setIsResending(true);
    try {
      initRecaptcha(RECAPTCHA_CONTAINER_ID);
      await sendOtp(phoneNumber);
      setCooldown(RESEND_COOLDOWN_SECONDS);
      reset({ otp: "" });
    } catch {
      setResendError("Failed to resend OTP. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  const onSubmit = async (data: OtpFormValues) => {
    setVerifyError(null);
    setIsVerifying(true);

    try {
      await verifyOtp(data.otp);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      const code = (error as { code?: string })?.code ?? "";
      const message =
        code === "auth/invalid-verification-code" || code.includes("INVALID_CODE")
          ? "Incorrect verification code. Please check and try again."
          : code === "auth/code-expired"
            ? "Verification code has expired. Please request a new one."
            : code === "auth/session-expired"
              ? "Session expired. Please go back and request a new OTP."
              : "Something went wrong. Please try again.";
      setVerifyError(message);
      reset({ otp: "" });
    } finally {
      setIsVerifying(false);
    }
  };

  /** Mask phone number for display */
  const maskedPhone = phoneNumber
    ? `${phoneNumber.slice(0, -4).replace(/./g, "•")}${phoneNumber.slice(-4)}`
    : "";

  return (
    <div className="space-y-8">
      {/* Error banner — top of card */}
      {verifyError && (
        <div
          className="flex items-start gap-3 rounded-xl px-4 py-3 text-sm"
          style={{
            backgroundColor: "color-mix(in srgb, var(--destructive) 12%, transparent)",
            color: "var(--destructive)",
          }}
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{verifyError}</span>
        </div>
      )}

      {/* Header */}
      <div className="space-y-2">
        <h1
          className="text-3xl font-bold tracking-tight"
          style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
        >
          Verify Phone
        </h1>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--on-surface-variant)" }}
        >
          We sent a code to{" "}
          <span className="font-medium" style={{ color: "var(--on-surface)" }}>
            {maskedPhone}
          </span>
        </p>
      </div>

      {/* OTP Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col items-center space-y-3">
          <Controller
            name="otp"
            control={control}
            render={({ field }) => (
              <InputOTP
                maxLength={6}
                value={field.value}
                onChange={field.onChange}
                containerClassName="gap-2"
              >
                <InputOTPGroup className="gap-3">
                  <InputOTPSlot
                    index={0}
                    className="h-12 w-12 rounded-xl text-lg font-medium"
                    style={{ backgroundColor: "var(--surface-container-low)" }}
                  />
                  <InputOTPSlot
                    index={1}
                    className="h-12 w-12 rounded-xl text-lg font-medium"
                    style={{ backgroundColor: "var(--surface-container-low)" }}
                  />
                  <InputOTPSlot
                    index={2}
                    className="h-12 w-12 rounded-xl text-lg font-medium"
                    style={{ backgroundColor: "var(--surface-container-low)" }}
                  />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup className="gap-3">
                  <InputOTPSlot
                    index={3}
                    className="h-12 w-12 rounded-xl text-lg font-medium"
                    style={{ backgroundColor: "var(--surface-container-low)" }}
                  />
                  <InputOTPSlot
                    index={4}
                    className="h-12 w-12 rounded-xl text-lg font-medium"
                    style={{ backgroundColor: "var(--surface-container-low)" }}
                  />
                  <InputOTPSlot
                    index={5}
                    className="h-12 w-12 rounded-xl text-lg font-medium"
                    style={{ backgroundColor: "var(--surface-container-low)" }}
                  />
                </InputOTPGroup>
              </InputOTP>
            )}
          />
          {errors.otp && (
            <p className="text-xs" style={{ color: "var(--destructive)" }}>
              {errors.otp.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isVerifying}
          className="h-11 w-full rounded-xl text-sm font-medium transition-all duration-200"
          style={{
            background:
              "linear-gradient(135deg, var(--primary), var(--primary-dim))",
          }}
        >
          {isVerifying ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Verifying...
            </>
          ) : (
            <>
              Verify
              <ArrowRight className="ml-2 size-4" data-icon="inline-end" />
            </>
          )}
        </Button>
      </form>

      {/* Footer */}
      <div className="space-y-4 text-center">
        {resendError && (
          <div
            className="flex items-start gap-3 rounded-xl px-4 py-3 text-sm"
            style={{
              backgroundColor: "color-mix(in srgb, var(--destructive) 12%, transparent)",
              color: "var(--destructive)",
            }}
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{resendError}</span>
          </div>
        )}

        <p className="text-sm" style={{ color: "var(--on-surface-variant)" }}>
          Didn&apos;t receive the code?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending || cooldown > 0}
            className="font-medium underline underline-offset-4 transition-colors hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
            style={{ color: "var(--primary)" }}
          >
            {isResending ? (
              <span className="inline-flex items-center gap-1">
                <Loader2 className="size-3 animate-spin" />
                Sending...
              </span>
            ) : cooldown > 0 ? (
              `Resend in ${cooldown}s`
            ) : (
              "Resend code"
            )}
          </button>
        </p>

        <button
          type="button"
          onClick={() => navigate("/auth/phone")}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium transition-colors hover:opacity-80"
          style={{ color: "var(--on-surface-variant)" }}
        >
          <ArrowLeft className="size-4" />
          Back to Login
        </button>
      </div>

      {/* Hidden reCAPTCHA container for resend */}
      <div id={RECAPTCHA_CONTAINER_ID} />
    </div>
  );
}
