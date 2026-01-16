export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">{label}</label>
      <input
        {...props}
        className="rounded-md border border-[var(--color-primary)] px-4 py-2 text-sm outline-none focus:border-[var(--color-black)]"
      />
    </div>
  );
}
