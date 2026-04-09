import { RemoveCircle } from "@mui/icons-material";
import { Pencil, ArrowUpDown, Trash, Trash2 } from "lucide-react";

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

  const SortHeader = ({ label, sortKey }) => {
    const active = sortBy === sortKey;

    return (
      <button
        onClick={() => handleSort(sortKey)}
        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-black)] transition"
      >
        {label}
        <ArrowUpDown
          size={14}
          className={`transition-transform duration-200
            ${active ? "text-[var(--color-black)]" : ""}
            ${active && reverse ? "rotate-180" : ""}
          `}
        />
      </button>
    );
  };

  return (
    <div className="bg-[var(--color-white)] border border-[var(--color-gray)] rounded-sm shadow-sm overflow-hidden mb-10">
      <div className="overflow-x-auto">
        <div className="pointer-events-none h-full w-8 bg-gradient-to-l from-white to-transparent z-10 lg:hidden" />

        <table className="min-w-max w-full text-sm table-auto">
          <thead className="sticky top-0 z-10 bg-[var(--color-gray)] border-b">
            <tr className="text-[var(--color-black)]">
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Product" sortKey="ProductName" />
              </th>
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Batch Number" sortKey="BatchNumber" />
              </th>{" "}
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader
                  label="Manufacturing Date"
                  sortKey="ManufacturingDate"
                />
              </th>{" "}
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader
                  label="Max Retail Price"
                  sortKey="MaximumRetailPrice"
                />
              </th>
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Tax Rate" sortKey="TaxRate" />
              </th>{" "}
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Assigned Price" sortKey="AssignedPrice" />
              </th>{" "}
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Original Price" sortKey="OriginalPrice" />
              </th>
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Our Price" sortKey="DiscountPrice" />
              </th>
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader
                  label="Credit Sale Hike %"
                  sortKey="CreditSaleHikePercentage"
                />
              </th>{" "}
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader
                  label="Available For Credit Buyers"
                  sortKey="AvailableForCreditBuyers"
                />
              </th>
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Stock" sortKey="StockQuantity" />
              </th>{" "}
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader
                  label="Net Sale Price For Ziraat"
                  sortKey="NetSalePriceForZiraat"
                />
              </th>{" "}
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader
                  label="Sale Price For Creditor"
                  sortKey="SalePriceForCreditor"
                />
              </th>
              <th className="px-6 py-4 text-left whitespace-nowrap">
                <SortHeader label="Created On" sortKey="CreatedOn" />
              </th>
              <th className="px-6 py-4 text-center whitespace-nowrap">
                <SortHeader label="Status" sortKey="IsActive" />
              </th>
              <th className="px-6 py-4 text-right whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b last:border-b-0 hover:bg-[var(--color-gray)]/40 transition"
              >
                {/* PRODUCT */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[var(--color-black)]">
                    {p.productName}
                  </span>
                </td>
                {/* BATCH NUMBER */}
                <td className="px-6 py-4 font-semibold whitespace-nowrap text-[var(--color-black)]">
                  {p.batchNumber}
                </td>{" "}
                {/* MANUFACTURING DATE */}
                <td className="px-6 py-4 font-semibold whitespace-nowrap text-[var(--color-black)]">
                  {new Date(p.manufacturingDate).toLocaleDateString()}
                </td>{" "}
                {/* MAX RETAIL PRICE */}
                <td className="px-6 py-4 font-semibold whitespace-nowrap text-[var(--color-black)]">
                  ₹{p.maximumRetailPrice}
                </td>{" "}
                <td className="px-6 py-4 whitespace-nowrap text-[var(--color-black)]">
                  {p.taxRate}%
                </td>{" "}
                {/* ASSIGNED PRICE */}
                <td className="px-6 py-4 font-semibold whitespace-nowrap text-[var(--color-black)]">
                  ₹{p.assignedPrice}
                </td>{" "}
                {/* ORIGINAL PRICE */}
                <td className="px-6 py-4 font-semibold whitespace-nowrap text-[var(--color-black)]">
                  ₹{p.originalPrice}
                </td>
                {/* OUR PRICE (DISCOUNT PRICE) */}
                <td className="px-6 py-4 font-semibold whitespace-nowrap text-[var(--color-black)]">
                  ₹{p.discountPrice}
                </td>
                {/* TAX RATE */}
                {/* CREDIT SALE HIKE % */}
                <td className="px-6 py-4 whitespace-nowrap text-[var(--color-black)]">
                  {p.creditSaleHikePercentage}%
                </td>{" "}
                {/* AVAILABLE FOR CREDIT BUYERS */}
                <td className="px-6 py-4 whitespace-nowrap text-[var(--color-black)]">
                  {p.isAvailableForCreditBuyers ? "Yes" : "No"}
                </td>{" "}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`font-medium ${
                      p.stockQuantity > 0
                        ? "text-[var(--color-black)]"
                        : "text-[var(--color-error)]"
                    }`}
                  >
                    {p.stockQuantity}
                  </span>
                </td>
                {/* STOCK */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {p.netSalePriceForZiraat}
                </td>{" "}
                <td className="px-6 py-4 whitespace-nowrap">
                  {p.salePriceForCreditor ? p.salePriceForCreditor : "N/A"}
                </td>{" "}
                {/* DATE */}
                <td className="px-6 py-4 whitespace-nowrap text-[var(--color-black)]">
                  {new Date(p.createdOn).toLocaleDateString()}
                </td>
                {/* STATUS */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span
                    className={`
    inline-flex items-center px-3 py-1.5
    rounded-full text-xs font-semibold
    ${p.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}
  `}
                  >
                    {p.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                {/* ACTIONS */}
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="inline-flex gap-2">
                    <button
                      onClick={() => onEdit(p)}
                      className="p-2 text-[var(--color-black)] hover:opacity-80 transition"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => onRemove(p)}
                      className="p-2 text-[var(--color-error)] hover:opacity-80 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
