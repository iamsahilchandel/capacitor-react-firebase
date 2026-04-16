import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

/**
 * Shared layout for auth screens.
 * Split-screen: left panel (branding) | right panel (form content).
 * Follows Ethereal "Precision Fluidity" — tonal separation, no hard borders.
 */
export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full">
      {/* ── Left Branding Panel ── */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12"
        style={{ backgroundColor: "var(--surface-container-low)" }}
      >
        <div className="max-w-md space-y-8">
          {/* Logo mark */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{
                background: "linear-gradient(135deg, var(--primary), var(--primary-dim))",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-white"
              >
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </div>
            <span className="text-lg font-semibold tracking-tight" style={{ color: "var(--on-surface)" }}>
              Ethereal Workspace
            </span>
          </div>

          {/* Tagline */}
          <div className="space-y-3">
            <h2
              className="text-3xl font-bold tracking-tight leading-tight"
              style={{ color: "var(--on-surface)", letterSpacing: "-0.02em" }}
            >
              Precision meets
              <br />
              fluidity.
            </h2>
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--on-surface-variant)" }}
            >
              A workspace designed for clarity, built for speed.
              Every detail intentional, every interaction effortless.
            </p>
          </div>

          {/* Decorative dots */}
          <div className="flex gap-2 pt-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: i === 1 ? "2rem" : "0.5rem",
                  backgroundColor: i === 1 ? "var(--primary)" : "var(--outline-variant)",
                  opacity: i === 1 ? 1 : 0.5,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Right Form Panel ── */}
      <div className="flex w-full lg:w-1/2 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
