import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import {
  phoneSchema,
  type PhoneFormValues,
} from "@/features/auth/schemas/auth.schema";
import { usePhoneAuth } from "@/features/auth/hooks/usePhoneAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";

const RECAPTCHA_CONTAINER_ID = "recaptcha-container";

/**
 * Phone number entry form.
 * Validates with Zod, sends OTP via Firebase, then navigates to OTP page.
 */
export function PhoneForm() {
  const navigate = useNavigate();
  const { initRecaptcha, sendOtp } = usePhoneAuth();
  const [isSending, setIsSending] = useState(false);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);

  // Initialize invisible reCAPTCHA on mount
  useEffect(() => {
    initRecaptcha(RECAPTCHA_CONTAINER_ID);
  }, [initRecaptcha]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PhoneFormValues>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phoneNumber: "" },
  });

  const onSubmit = async (data: PhoneFormValues) => {
    setFirebaseError(null);
    setIsSending(true);

    const fullPhone = `+91${data.phoneNumber}`;

    try {
      await sendOtp(fullPhone);
      navigate("/auth/otp", { state: { phoneNumber: fullPhone } });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to send OTP";
      setFirebaseError(message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Error banner — top of card */}
      {firebaseError && (
        <div
          className="flex items-start gap-3 rounded-xl px-4 py-3 text-sm"
          style={{
            backgroundColor: "color-mix(in srgb, var(--destructive) 12%, transparent)",
            color: "var(--destructive)",
          }}
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{firebaseError}</span>
        </div>
      )}

      {/* Header */}
      <div className="space-y-2">
        <h1
          className="text-3xl font-bold tracking-tight"
          style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
        >
          Welcome back
        </h1>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--on-surface-variant)" }}
        >
          Enter your phone number to sign in
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <label
            htmlFor="phone-input"
            className="text-sm font-medium"
            style={{ color: "var(--on-surface)" }}
          >
            Phone Number
          </label>
          <div
            className="flex h-11 overflow-hidden rounded-xl border transition-all duration-200"
            style={{
              backgroundColor: "var(--surface-container-low)",
              borderColor: errors.phoneNumber
                ? "var(--destructive)"
                : "transparent",
            }}
          >
            <span
              className="flex items-center border-r px-3 text-sm font-medium select-none"
              style={{
                color: "var(--on-surface-variant)",
                borderColor: errors.phoneNumber
                  ? "var(--destructive)"
                  : "var(--outline-variant)",
                backgroundColor: "var(--surface-container)",
              }}
            >
              +91
            </span>
            <Input
              id="phone-input"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="98765 43210"
              className="h-full flex-1 border-0 bg-transparent px-3 text-base shadow-none focus-visible:ring-0"
              {...register("phoneNumber")}
            />
          </div>
          {errors.phoneNumber && (
            <p className="text-xs" style={{ color: "var(--destructive)" }}>
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSending}
          className="h-11 w-full rounded-xl text-sm font-medium transition-all duration-200"
          style={{
            background:
              "linear-gradient(135deg, var(--primary), var(--primary-dim))",
          }}
        >
          {isSending ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Sending OTP...
            </>
          ) : (
            <>
              Continue
              <ArrowRight className="ml-2 size-4" data-icon="inline-end" />
            </>
          )}
        </Button>
      </form>

      {/* Invisible reCAPTCHA container */}
      <div id={RECAPTCHA_CONTAINER_ID} />

      {/* Footer links */}
      <div className="space-y-3 text-center">
        <p
          className="text-xs leading-relaxed"
          style={{ color: "var(--on-surface-variant)" }}
        >
          By continuing, you agree to our{" "}
          <a
            href="#"
            className="font-medium underline underline-offset-4 transition-colors hover:opacity-80"
            style={{ color: "var(--primary)" }}
          >
            Terms of Service
          </a>
        </p>
        <p className="text-sm" style={{ color: "var(--on-surface-variant)" }}>
          Don&apos;t have an account?{" "}
          <a
            href="#"
            className="font-medium underline underline-offset-4 transition-colors hover:opacity-80"
            style={{ color: "var(--primary)" }}
          >
            Request Access
          </a>
        </p>
      </div>
    </div>
  );
}
