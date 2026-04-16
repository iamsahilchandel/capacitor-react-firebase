import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Optional fallback component. If not provided, a default error UI is shown. */
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * React Error Boundary.
 * Catches render-time errors in child components and displays
 * a graceful fallback UI instead of crashing the page.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Future: send to error reporting service (Sentry, etc.)
    console.error("[ErrorBoundary] Caught error:", error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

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

            {/* Message */}
            <div className="space-y-2">
              <p
                className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: "var(--destructive)" }}
              >
                Application Error
              </p>
              <h1
                className="text-3xl font-bold tracking-tight"
                style={{
                  color: "var(--on-surface)",
                  letterSpacing: "-0.02em",
                }}
              >
                Oops, something broke
              </h1>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--on-surface-variant)" }}
              >
                An unexpected error occurred while rendering this page. You
                can try recovering or reload the application.
              </p>
            </div>

            {/* Error details — dev only */}
            {import.meta.env.DEV && this.state.error && (
              <div
                className="rounded-lg p-4 text-left text-xs font-mono overflow-auto max-h-32"
                style={{
                  backgroundColor: "var(--surface-container-low)",
                  color: "var(--destructive)",
                }}
              >
                {this.state.error.message}
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-center gap-3">
              <Button
                onClick={this.handleReset}
                variant="outline"
                className="h-10 rounded-xl text-sm font-medium"
              >
                <RotateCcw className="mr-2 size-4" data-icon="inline-start" />
                Try Again
              </Button>

              <Button
                onClick={this.handleReload}
                className="h-10 rounded-xl text-sm font-medium"
                style={{
                  background:
                    "linear-gradient(135deg, var(--primary), var(--primary-dim))",
                }}
              >
                Reload Page
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
