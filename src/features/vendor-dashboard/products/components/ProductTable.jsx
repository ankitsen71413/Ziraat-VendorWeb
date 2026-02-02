import { RemoveCircle } from "@mui/icons-material";
import { Pencil, ArrowUpDown } from "lucide-react";

export default function ProductTable({
  products = [],
  onRemove,
  onEdit,
  sortBy,
  setSortBy,
  reverse,
  setReverse,
}) {
  const handleSort = (key) => {
    if (sortBy === key) {
      setReverse(!reverse);
    } else {
      setSortBy(key);
      setReverse(true);
    }
  };

  const SortHeader = ({ label, sortKey, align = "left" }) => (
    <button
      onClick={() => handleSort(sortKey)}
      className={`group flex items-center gap-1 text-sm font-medium transition
        hover:text-gray-900
        ${align === "right" ? "ml-auto" : ""}
        ${align === "center" ? "mx-auto" : ""}
      `}
    >
      <span>{label}</span>
      <ArrowUpDown
        size={14}
        className={`transition-transform duration-200
          ${
            sortBy === sortKey
              ? "text-gray-900"
              : "text-gray-300 group-hover:text-gray-500"
          }
          ${sortBy === sortKey && reverse ? "rotate-180" : ""}
        `}
      />
    </button>
  );

  return (
    <div className="hidden lg:block bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
      <table className="w-full text-sm table-fixed">
        {/* HEADER */}
        <thead className="bg-gray-50 border-b">
          <tr className="text-gray-500 font-semibold">
            <th className="px-6 py-4 w-[30%] text-left">
              <SortHeader label="Product" sortKey="productName" />
            </th>

            <th className="px-6 py-4 w-[14%] text-left">
              <SortHeader label="Price" sortKey="AssignedPrice" />
            </th>
             <th className="px-6 py-4 w-[14%] text-left">
              <SortHeader label="Our Discount" sortKey="AssignedPrice" />
            </th>
            <th className="px-6 py-4 w-[14%] text-left">
              <SortHeader label="Stock" sortKey="StockQuantity" />
            </th>

            <th className="px-6 py-4 w-[15%] text-left">
              <SortHeader label="Date" sortKey="CreatedOn" />
            </th>

            <th className="px-6 py-4 w-[12%] text-center">
              Status
            </th>

            <th className="px-6 py-4 w-[15%] text-right">
              Actions
            </th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {products.map((p) => (
            <tr
              key={p.id}
              className="
                border-b last:border-b-0
                hover:bg-gray-50
                transition
              "
            >
              {/* PRODUCT */}
              <td className="px-6 py-4">
                <div className="flex flex-col gap-0.5">
                  <p className="font-semibold text-gray-900 leading-tight">
                    {p.productName}
                  </p>
                  <p className="text-xs text-gray-500">
                    Product ID #{p.productId}
                  </p>
                </div>
              </td>

              {/* PRICE */}
              <td className="px-6 py-4">
                <span className="font-semibold text-gray-900">
                  ₹{p.assignedPrice}
                </span>
              </td>
               <td className="px-6 py-4">
                <span className="font-semibold text-gray-900">
                  {p.discountPrice}
                </span>
              </td>
              {/* STOCK */}
              <td className="px-6 py-4">
                <span
                  className={`font-medium ${
                    p.stockQuantity > 0
                      ? "text-gray-700"
                      : "text-red-600"
                  }`}
                >
                  {p.stockQuantity}
                </span>
              </td>

              {/* CREATED */}
              <td className="px-6 py-4 text-gray-600">
                {new Date(p.createdOn).toLocaleDateString()}
              </td>

              {/* STATUS */}
              <td className="px-6 py-4 text-center">
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold
                    ${
                      p.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }
                  `}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      p.isActive ? "bg-green-600" : "bg-red-500"
                    }`}
                  />
                  {p.isActive ? "Active" : "Inactive"}
                </span>
              </td>

              {/* ACTIONS */}
              <td className="px-6 py-4 text-right">
                <div className="inline-flex gap-2">
                  <button
                    onClick={() => onEdit(p)}
                    className="
                      p-2 rounded-lg border
                      text-gray-700
                      hover:bg-gray-100
                      hover:border-gray-300
                      transition
                    "
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => onRemove(p)}
                    className="
                      p-2 rounded-lg border
                      text-red-600
                      hover:bg-red-50
                      hover:border-red-300
                      transition
                    "
                    title="Delete"
                  >
                    <RemoveCircle fontSize="small" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
