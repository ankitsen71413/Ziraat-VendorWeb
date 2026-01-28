export default function Toggle({ label, value, onChange }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm font-medium">{label}</span>
      <button
        onClick={onChange}
        className={`w-11 h-6 rounded-full flex items-center transition ${
          value ? "bg-[var(--color-primary)]" : "bg-[var(--color-gray)]"
        }`}
      >
        <span
          className={`h-5 w-5 bg-white rounded-full transition ${
            value ? "translate-x-5" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
