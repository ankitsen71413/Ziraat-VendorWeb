export default function SectionTitle({
  title,
  className = "",
  centered = false,
}) {
  return (
    <h2
      className={`
        ${centered ? "text-center" : "text-left"} lg:text-2xl sm:text-md
         font-semibold text-[var(--color-black)] ${className} mb-2
      `}
    >
      {title}
    </h2>
  );
}
