import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import type { ReactNode } from "react";

interface GuestRouteProps {
  children: ReactNode;
}

/**
 * Route guard that redirects authenticated users away from auth pages.
 * If a user is already logged in, they shouldn't see the phone/otp pages.
 */
export function GuestRoute({ children }: GuestRouteProps) {
  const location = useLocation();
  const { isAuthenticated, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  // Wait for auth state to resolve
  if (!isInitialized) {
    return null;
  }

  if (isAuthenticated) {
    // If they were redirected from a protected route, send them back there
    const from = (location.state as { from?: Location })?.from?.pathname ?? "/dashboard";
    return <Navigate to={from} replace />;
  }

  return <>{children}</>;
}
