export default function HelpCategoryCard({ title, description, icon }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6 h-full">
      
      {/* Icon */}
      <div className="mb-3 text-[var(--color-secondary)]">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500">
        {description}
      </p>

    </div>
  );
}
