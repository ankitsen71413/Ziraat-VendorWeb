export function BreakdownRow({ label, value, muted, bold, separator, accent }) {
  const valueColor =
    accent === "primary"
      ? "var(--color-primary)"
      : accent === "secondary"
        ? "var(--color-secondary)"
        : "var(--color-black)";

  return (
    <div
      className={`flex justify-between items-center py-2 ${
        separator ? "border-t" : ""
      }`}
      style={separator ? { borderColor: "var(--color-border)" } : {}}
    >
      <span
        className={`text-sm ${bold ? "font-semibold" : "font-normal"}`}
        style={{
          color: muted ? "var(--color-muted-text)" : "var(--color-black)",
        }}
      >
        {label}
      </span>
      <span
        className={`text-sm ${bold ? "font-semibold" : "font-medium"}`}
        style={{ color: valueColor }}
      >
        {value}
      </span>
    </div>
  );
}
