import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, AlertTriangle } from "lucide-react";

/**
 * 500 — Internal Server Error.
 * Renders when something goes critically wrong.
 */
export function ServerErrorPage() {
  const navigate = useNavigate();

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center px-6"
      style={{ backgroundColor: "var(--background)" }}
    >
      <div className="w-full max-w-md text-center space-y-8">
        {/* Icon */}
        <div className="flex justify-center">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: "rgba(158, 63, 78, 0.06)",
              boxShadow: "var(--shadow-ambient)",
            }}
          >
            <AlertTriangle
              className="size-8"
              style={{ color: "var(--destructive)" }}
            />
          </div>
        </div>

        {/* Error Code */}
        <div className="space-y-2">
          <p
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--destructive)" }}
          >
            Error 500
          </p>
          <h1
            className="text-3xl font-bold tracking-tight"
            style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
          >
            Something went wrong
          </h1>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--on-surface-variant)" }}
          >
            We&apos;re experiencing an internal issue. Please try again in a
            moment. If the problem persists, contact support.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-3">
          <Button
            onClick={handleRefresh}
            className="h-11 w-full max-w-xs rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background:
                "linear-gradient(135deg, var(--primary), var(--primary-dim))",
            }}
          >
            Try Again
          </Button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: "var(--on-surface-variant)" }}
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
