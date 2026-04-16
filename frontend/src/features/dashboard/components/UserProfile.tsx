import { Mail, Phone, Calendar } from "lucide-react";

/**
 * Profile summary bento block — displayed in the main dashboard content area.
 */
export function UserProfile() {
  return (
    <section
      className="h-full relative overflow-hidden rounded-3xl p-8 group"
      style={{ backgroundColor: "var(--surface-container-low)" }}
    >
      {/* Decorative circle */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"
        style={{ backgroundColor: "rgba(73, 75, 214, 0.05)" }}
      />

      <div className="relative z-10">
        {/* Avatar */}
        <div
          className="w-24 h-24 rounded-2xl flex items-center justify-center text-2xl font-black text-white mb-6"
          style={{
            background: "linear-gradient(135deg, #1e2060 0%, #494bd6 55%, #7b7de8 100%)",
            boxShadow: "0 20px 25px -5px rgba(73, 75, 214, 0.25)",
          }}
        >
          AV
        </div>

        {/* Name */}
        <h3
          className="text-2xl font-bold mb-6"
          style={{ color: "var(--on-surface)" }}
        >
          Alexander Vance
        </h3>

        {/* Contact details */}
        <div className="space-y-4">
          <div className="flex items-center gap-3" style={{ color: "var(--on-surface-variant)" }}>
            <Mail className="size-5 shrink-0" style={{ color: "var(--primary)" }} />
            <span className="text-sm">alexander.vance@ethereal.io</span>
          </div>
          <div className="flex items-center gap-3" style={{ color: "var(--on-surface-variant)" }}>
            <Phone className="size-5 shrink-0" style={{ color: "var(--primary)" }} />
            <span className="text-sm">+1 (555) 012-3456</span>
          </div>
          <div className="flex items-center gap-3" style={{ color: "var(--on-surface-variant)" }}>
            <Calendar className="size-5 shrink-0" style={{ color: "var(--primary)" }} />
            <span className="text-sm">Member Since Jan 2023</span>
          </div>
        </div>

        {/* Edit button */}
        <button
          type="button"
          className="mt-8 w-full py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer hover:bg-secondary"
          style={{
            backgroundColor: "var(--surface-container-lowest)",
            border: "1px solid rgba(152, 177, 242, 0.2)",
            color: "var(--primary)",
          }}
        >
          Edit Profile Details
        </button>
      </div>
    </section>
  );
}
