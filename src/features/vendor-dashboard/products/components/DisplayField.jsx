export function DisplayField({ label, value }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-medium text-gray-600">{label}</span>
      <div className="text-base font-semibold text-gray-900 bg-gray-50 px-4 py-3 rounded-lg">
        {value || "—"}
      </div>
    </div>
  );
}
