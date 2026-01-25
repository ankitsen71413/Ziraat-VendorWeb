import { Package } from "lucide-react";

export default function NoProductsState({
  title = "No products found",
  description = "Try adjusting your search or add a new product to get started.",
  action,
}) {
  return (
    <div className="bg-white border rounded-2xl p-10 flex flex-col items-center text-center">
      <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <Package size={22} className="text-gray-400" />
      </div>

      <h3 className="text-base font-semibold text-gray-800">{title}</h3>

      <p className="mt-1 text-sm text-gray-500 max-w-sm">{description}</p>

      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
