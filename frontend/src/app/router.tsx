import { createBrowserRouter, Navigate } from "react-router-dom";
import { PhonePage } from "@/features/auth/pages/PhonePage";
import { OtpPage } from "@/features/auth/pages/OtpPage";
import { NotFoundPage } from "@/features/error/pages/NotFoundPage";
import { ServerErrorPage } from "@/features/error/pages/ServerErrorPage";
import { ProtectedRoute } from "@/features/auth/components/ProtectedRoute";
import { GuestRoute } from "@/features/auth/components/GuestRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/auth/phone" replace />,
    errorElement: <ServerErrorPage />,
  },
  {
    path: "/auth/phone",
    element: (
      <GuestRoute>
        <PhonePage />
      </GuestRoute>
    ),
    errorElement: <ServerErrorPage />,
  },
  {
    path: "/auth/otp",
    element: (
      <GuestRoute>
        <OtpPage />
      </GuestRoute>
    ),
    errorElement: <ServerErrorPage />,
  },
  {
    path: "/dashboard",
    lazy: async () => {
      const { DashboardPage } = await import(
        "@/features/dashboard/pages/DashboardPage"
      );
      return {
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        ),
      };
    },
    errorElement: <ServerErrorPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
