export function TaxDropdown({ value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-sm font-medium">
        Tax Rate (%) <span className="text-red-500">*</span>
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`rounded-[10px] border px-3 py-3 ${
          error ? "border-red-500" : "border-gray-400"
        }`}
      >
        <option value="">Select Tax</option>
        <option value="0">0%</option>
        <option value="5">5%</option>
        <option value="12">12%</option>
        <option value="18">18%</option>
      </select>

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
