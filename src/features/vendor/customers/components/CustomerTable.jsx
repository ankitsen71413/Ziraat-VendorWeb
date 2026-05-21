import { Trash2, ArrowUpDown, EyeIcon, PencilIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CustomerTable = ({
  customers,
  onEdit, // ✅ was missing from destructure
  onDelete,
  onSort,
  sortConfig,
  onToggleLink,
}) => {
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    try {
      return new Date(dateStr).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const getSortIcon = (key) => {
    const isActive = sortConfig?.key === key;
    return (
      <ArrowUpDown
        size={14}
        className={`ml-1 transition-transform duration-200
        ${isActive && sortConfig.direction === "desc" ? "rotate-180" : ""}
        `}
      />
    );
  };

  const headerClass =
    "p-3 text-left cursor-pointer transition whitespace-nowrap ";

  return (
    <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded shadow-sm overflow-hidden">
      <div className="w-full overflow-x-auto no-scrollbar">
        <table className="w-full text-sm min-w-[800px]">
          <thead className="bg-[var(--color-gray)] font-semibold text-[var(--color-black)]">
            <tr>
              <th className={headerClass} onClick={() => onSort?.("name")}>
                <span className="flex items-center">
                  Name {getSortIcon("name")}
                </span>
              </th>

              <th className={headerClass} onClick={() => onSort?.("mobile")}>
                <span className="flex items-center">
                  Mobile {getSortIcon("mobile")}
                </span>
              </th>

              <th className={headerClass} onClick={() => onSort?.("credit")}>
                <span className="flex items-center">
                  Credit {getSortIcon("credit")}
                </span>
              </th>

              <th className={headerClass} onClick={() => onSort?.("balance")}>
                <span className="flex items-center">
                  Balance {getSortIcon("balance")}
                </span>
              </th>

              <th className={headerClass} onClick={() => onSort?.("startDate")}>
                <span className="flex items-center">
                  Start Date {getSortIcon("startDate")}
                </span>
              </th>

              <th className={headerClass}>
                <span className="flex justify-center">Active/Inactive</span>
              </th>

              <th className="p-3 text-center whitespace-nowrap">Actions</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                >
                  No customers found.
                </td>
              </tr>
            ) : (
              customers.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-[var(--color-border)] hover:bg-[var(--color-muted)] transition-colors"
                >
                  {/* Name */}
                  <td
                    className="p-3 whitespace-nowrap text-[var(--color-black)] underline cursor-pointer"
                    onClick={() => navigate("/customer-details")}
                  >
                    {c.name || "—"}
                  </td>

                  {/* Mobile */}
                  <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                    {c.mobile || "—"}
                  </td>

                  {/* Credit */}
                  <td className="p-3 font-semibold whitespace-nowrap text-[var(--color-black)]">
                    ₹{c.credit ?? 0}
                  </td>

                  {/* Balance */}
                  <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                    <span
                      className="
                        inline-flex items-center
                        px-2.5 py-1
                        rounded-full
                        text-[var(--color-secondary)]
                        text-[12px]
                        font-semibold
                      "
                    >
                      ₹{c.balance ?? 0}
                    </span>
                  </td>

                  {/* Start Date */}
                  <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                    {formatDate(c.startDate)}
                  </td>

                  {/* Active/Inactive toggle */}
                  {/* Active/Inactive toggle */}
                  <td className="p-3 whitespace-nowrap">
                    <div className="flex justify-center">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={c.isLinked ?? false}
                          onChange={() => onToggleLink?.(c.id, c.isLinked)} // ✅ passes both
                        />
                        <div className="w-11 h-6 bg-gray-300 peer-checked:bg-green-500 rounded-full transition-colors duration-300"></div>
                        <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform duration-300 peer-checked:translate-x-5"></span>
                      </label>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="p-3 text-center whitespace-nowrap">
                    {/* View Settlement */}
                    <div className="relative group inline-flex">
                      <button
                        type="button"
                        onClick={() => navigate("/customer-orders")}
                        className="mr-3 hover:scale-110 transition duration-200"
                      >
                        <EyeIcon
                          size={18}
                          className="text-[var(--color-black)] hover:text-[var(--color-primary)]"
                        />
                      </button>
                      <span
                        className="
                          absolute left-1/2 -translate-x-1/2
                          top-[-34px]
                          whitespace-nowrap
                          rounded-md
                          bg-gray-900
                          text-white
                          text-[10px]
                          px-2 py-1
                          shadow-md
                          opacity-0 invisible
                          group-hover:opacity-100
                          group-hover:visible
                          transition-all duration-200
                          pointer-events-none
                          z-50
                        "
                      >
                        View Settlement
                      </span>
                    </div>

                    {/* ✅ Edit button */}
                    <button
                      type="button"
                      onClick={() => onEdit?.(c)}
                      className="mr-3 hover:scale-110 transition"
                    >
                      <PencilIcon
                        size={16}
                        className="text-[var(--color-black)] hover:text-[var(--color-primary)]"
                      />
                    </button>

                    {/* Delete button */}
                    <button
                      type="button"
                      onClick={() => onDelete?.(c.id)}
                      className="hover:scale-110 transition"
                    >
                      <Trash2
                        size={18}
                        className="text-[var(--color-secondary)] hover:text-[var(--color-secondary-hover)]"
                      />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerTable;
