import {
  PencilIcon,
  Trash2,
  ArrowUpDown,
  PackageOpen,
  EyeIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  try {
    return (
      new Date(dateStr).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) +
      ` • ${new Date(dateStr).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`
    );
  } catch {
    return dateStr;
  }
};

const headerClass =
  "p-4 text-left cursor-pointer select-none transition whitespace-nowrap text-[11px] uppercase tracking-wider";

export default function VendorOffersTable({
  offers = [],
  onEdit,
  onDelete,
  onSort,
  sortConfig,
}) {
  const navigate = useNavigate();

  const getSortIcon = (key) => {
    const isActive = sortConfig?.key === key;
    return (
      <ArrowUpDown
        size={13}
        className={`ml-1 transition-transform duration-200 ${
          isActive ? "opacity-100" : "opacity-30"
        } ${isActive && sortConfig.direction === "desc" ? "rotate-180" : ""}`}
      />
    );
  };

  return (
    <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl shadow-sm overflow-hidden">
      {/* Count bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--color-border)] bg-[var(--color-muted)]">
        <span className="text-xs font-semibold text-[var(--color-black)]">
          {offers.length} record{offers.length !== 1 ? "s" : ""} found
        </span>
      </div>

      <div className="w-full overflow-x-auto no-scrollbar">
        <table className="w-full text-sm min-w-[800px]">
          <thead className="bg-[var(--color-gray)] font-semibold text-[var(--color-black)]">
            <tr>
              <th className={headerClass} onClick={() => onSort?.("name")}>
                <span className="flex items-center">
                  Name {getSortIcon("name")}
                </span>
              </th>
              <th className={headerClass} onClick={() => onSort?.("startOn")}>
                <span className="flex items-center">
                  Start {getSortIcon("startOn")}
                </span>
              </th>
              <th className={headerClass} onClick={() => onSort?.("endOn")}>
                <span className="flex items-center">
                  End {getSortIcon("endOn")}
                </span>
              </th>
              <th className={headerClass}>
                <span className="flex justify-center">Is Active</span>
              </th>
              <th className="p-4 text-center whitespace-nowrap text-[11px] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {offers.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-16">
                  <div className="flex flex-col items-center justify-center gap-2 text-[var(--color-muted-text)]">
                    <PackageOpen size={28} className="opacity-40" />
                    <span className="text-sm">No offers found.</span>
                  </div>
                </td>
              </tr>
            ) : (
              offers.map((offer) => (
                <tr
                  key={offer.id}
                  className="border-b border-[var(--color-border)] last:border-b-0 hover:bg-[var(--color-muted)] transition-colors"
                >
                  <td className="p-4 whitespace-nowrap">
                    <span
                      className="font-semibold"
                      style={{ color: "#2d6b06" }}
                    >
                      {offer.name || "—"}
                    </span>
                  </td>

                  <td className="p-4 whitespace-nowrap text-[var(--color-black)]">
                    {formatDate(offer.startOn)}
                  </td>

                  <td className="p-4 whitespace-nowrap text-[var(--color-black)]">
                    {formatDate(offer.endOn)}
                  </td>

                  <td className="p-4 whitespace-nowrap">
                    <div className="flex justify-center">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                          offer.isActive
                            ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {offer.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </td>

                  <td className="p-4 text-center whitespace-nowrap">
                    <div className="inline-flex items-center gap-0">
                      {/* Eye icon with tooltip → Offer Usage page */}
                      <div className="relative group inline-flex">
                        <button
                          type="button"
                          onClick={() =>
                            navigate("/offer-usage", {
                              state: {
                                offerId: offer.id,
                                offerName: offer.name,
                              },
                            })
                          }
                          className="mr-1 hover:scale-110 transition inline-flex items-center justify-center w-8 h-8 rounded-full"
                          aria-label="Offer usage"
                        >
                          <EyeIcon
                            size={18}
                            className="text-[var(--color-black)]"
                          />
                        </button>
                        <span className="absolute left-1/2 -translate-x-1/2 top-[-34px] whitespace-nowrap rounded-md bg-gray-900 text-white text-[10px] px-2 py-1 shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-50">
                          Offer Usage
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onEdit?.(offer)}
                        className="hover:scale-110 transition inline-flex items-center justify-center w-8 h-8 rounded-full"
                        aria-label="Edit offer"
                      >
                        <PencilIcon
                          size={18}
                          className="text-[var(--color-primary)]"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete?.(offer.id)}
                        className="hover:scale-110 transition inline-flex items-center justify-center w-8 h-8 rounded-full"
                        aria-label="Delete offer"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
