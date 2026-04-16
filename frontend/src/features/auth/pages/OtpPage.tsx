import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { OtpForm } from "@/features/auth/components/OtpForm";

export function OtpPage() {
  return (
    <AuthLayout>
      <OtpForm />
    </AuthLayout>
  );
}
