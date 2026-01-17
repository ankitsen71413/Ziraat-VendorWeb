import { HelpCircle, Mail, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SupportTab() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SupportCard
          icon={<HelpCircle size={18} className="text-[var(--color-primary)]" />}
          title="Help Center"
          desc="Find answers to common questions and guides."
          action="Open Help Center"
          onClick={() => navigate("/help")}
        />

        <SupportCard
          icon={<Mail size={18} className="text-[var(--color-primary)]" />}
          title="Contact Support"
          desc="Need help? Send us your issue and we’ll reply."
          action="Email Support"
          onClick={() => window.open("mailto:support@yourwebsite.com")}
        />

        <SupportCard
          icon={<MessageSquare size={18} className="text-[var(--color-primary)]" />}
          title="Report a Problem"
          desc="Report bugs or feedback to improve the platform."
          action="Submit Report"
          onClick={() => navigate("/report")}
        />
      </div>

      <div className="rounded-xl bg-[var(--color-black-hover)] border border-[var(--color-gray)] p-4">
        <p className="text-sm text-[var(--color-black)]">
          💡 Tip: For faster support, include screenshots and your product ID or
          order ID (if available).
        </p>
      </div>
    </div>
  );
}

function SupportCard({ icon, title, desc, action, onClick }) {
  return (
    <div className="rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] p-4 hover:bg-[var(--color-black-hover)] transition">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-10 w-10 rounded-xl bg-[var(--color-black-hover)] flex items-center justify-center">
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-[var(--color-black)]">
          {title}
        </h3>
      </div>

      <p className="text-xs text-[var(--color-black)]">{desc}</p>

      <button
        onClick={onClick}
        className="mt-3 text-sm font-medium text-[var(--color-primary)] hover:underline"
      >
        {action}
      </button>
    </div>
  );
}
