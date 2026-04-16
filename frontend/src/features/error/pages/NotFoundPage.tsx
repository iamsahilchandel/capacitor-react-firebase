import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search } from "lucide-react";

/**
 * 404 — Page Not Found.
 * Renders when no route matches the current URL.
 */
export function NotFoundPage() {
  const navigate = useNavigate();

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
              backgroundColor: "var(--surface-container-low)",
              boxShadow: "var(--shadow-ambient)",
            }}
          >
            <Search
              className="size-8"
              style={{ color: "var(--on-surface-variant)" }}
            />
          </div>
        </div>

        {/* Error Code */}
        <div className="space-y-2">
          <p
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--primary)" }}
          >
            Error 404
          </p>
          <h1
            className="text-3xl font-bold tracking-tight"
            style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
          >
            Page not found
          </h1>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--on-surface-variant)" }}
          >
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-3">
          <Button
            onClick={() => navigate("/")}
            className="h-11 w-full max-w-xs rounded-xl text-sm font-medium transition-all duration-200"
            style={{
              background:
                "linear-gradient(135deg, var(--primary), var(--primary-dim))",
            }}
          >
            <ArrowLeft className="mr-2 size-4" data-icon="inline-start" />
            Back to Home
          </Button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="cursor-pointer text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: "var(--on-surface-variant)" }}
          >
            Go back to previous page
          </button>
        </div>
      </div>
    </div>
  );
}
