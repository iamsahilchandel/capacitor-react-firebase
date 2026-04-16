import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
}

/**
 * Route guard that redirects unauthenticated users to the login page.
 * Waits for auth initialization before making a decision — no flash of wrong UI.
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation();
  const { isAuthenticated, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  // Auth state hasn't resolved yet — show nothing (or a loader)
  if (!isInitialized) {
    return null;
  }

  if (!isAuthenticated) {
    // Preserve the attempted URL so we can redirect back after login
    return <Navigate to="/auth/phone" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
