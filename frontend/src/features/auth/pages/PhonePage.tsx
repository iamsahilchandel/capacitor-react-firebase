import { AuthLayout } from "@/features/auth/components/AuthLayout";
import { PhoneForm } from "@/features/auth/components/PhoneForm";

export function PhonePage() {
  return (
    <AuthLayout>
      <PhoneForm />
    </AuthLayout>
  );
}
