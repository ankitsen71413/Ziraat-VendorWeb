import { Plus } from "lucide-react";

const FALLBACK_IMAGE = "/assets/images/no-image.png";
const yesNo = (v) => (v ? "Yes" : "No");

export default function ProductTable({ products, onAdd, isPending }) {
  return (
    <div className="hidden lg:block bg-white border rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-[#fafafa] border-b">
          <tr className="text-left text-gray-500">
            <th className="px-5 py-3">Product</th>
            <th className="px-5 py-3">Stock</th>
            <th className="px-5 py-3">Published</th>
            <th className="px-5 py-3">Featured</th>
            <th className="px-5 py-3">Options</th>
            <th className="px-5 py-3">Visible</th>
            <th className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b last:border-b-0">
              <td className="px-5 py-4">
                <div className="flex gap-4 items-center">
                  <img
                    src={p.image || FALLBACK_IMAGE}
                    className="h-10 w-10 rounded-lg border"
                  />
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-gray-500">ID #{p.id}</p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4">{p.stockQuantity ?? "-"}</td>
              <td className="px-5 py-4">{yesNo(p.isPublished)}</td>
              <td className="px-5 py-4">{yesNo(p.isFeatured)}</td>
              <td className="px-5 py-4">{yesNo(p.hasOptions)}</td>
              <td className="px-5 py-4">{yesNo(p.isVisibleIndividually)}</td>

              <td className="px-5 py-4 text-right">
                <button
                  onClick={() => onAdd(p)}
                  disabled={!p.isAllowToOrder || isPending}
                  className="inline-flex gap-1 px-3 py-1.5 border rounded-lg"
                >
                  <Plus size={14} /> Add
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
