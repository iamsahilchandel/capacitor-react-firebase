import type { ReactNode } from "react";
import { Provider as ReduxProvider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { store } from "@/app/store";
import { queryClient } from "@/shared/api/query-client";
import { useAuthStateListener } from "@/features/auth/hooks/useAuthStateListener";

interface ProvidersProps {
  children: ReactNode;
}

/**
 * Inner component that uses hooks (must be inside ReduxProvider).
 */
function AuthGate({ children }: ProvidersProps) {
  useAuthStateListener();
  return <>{children}</>;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <AuthGate>{children}</AuthGate>
      </QueryClientProvider>
    </ReduxProvider>
  );
}
