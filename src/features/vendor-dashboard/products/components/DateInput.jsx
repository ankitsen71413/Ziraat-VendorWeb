export function DateInput({ label, value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-medium">
        {label} <span className="text-red-500">*</span>
      </label>

      <div
        className={`flex items-center w-full rounded-[10px] border ${
          error ? "border-red-500" : "border-gray-400"
        }`}
        style={{ minHeight: 52 }}
      >
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 outline-none bg-transparent"
        />
      </div>

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
