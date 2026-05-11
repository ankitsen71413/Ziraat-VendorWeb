import { Pencil, Trash2, ArrowUpDown, EyeIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CustomerTable = ({
  customers,
  onEdit,
  onDelete,
  onSort,
  sortConfig,
  onToggleLink,
}) => {
  const navigate = useNavigate();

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
          <thead className="bg-[var(--color-gray)] font-semibold text-[var(--color-black)] ">
            <tr>
              <th className={headerClass} onClick={() => onSort?.("name")}>
                <span className="flex items-center ">
                  Name {getSortIcon("name")}
                </span>
              </th>

              <th className={headerClass} onClick={() => onSort?.("email")}>
                <span className="flex items-center">
                  Email {getSortIcon("email")}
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

              <th
                className={headerClass}
                onClick={() => onSort?.("startDate")}
              >
                <span className="flex items-center">
                  Start Date {getSortIcon("startDate")}
                </span>
              </th>

              <th className={headerClass}>
                <span className="flex justify-center">Active/Inactive</span>
              </th>

              <th className="p-3 text-center whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.map((c) => (
              <tr
                key={c.id}
                className="border-b border-[var(--color-border)]"
              >
                <td
                  className="p-3 whitespace-nowrap text-[var(--color-black)] underline cursor-pointer"
                  onClick={() => navigate("/customer-details")}
                >
                  {c.name}
                </td>

                <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                  {c.email}
                </td>

                <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                  {c.mobile}
                </td>

                <td className="p-3 font-semibold whitespace-nowrap text-[var(--color-black)]">
                  ₹{c.credit}
                </td>

                <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                  {c.startDate}
                </td>

                <td className="p-3 whitespace-nowrap">
  <div className="flex justify-center">
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        checked={c.isLinked}
        onChange={() => onToggleLink?.(c.id)}
      />

      <div className="w-11 h-6 bg-gray-300 peer-checked:bg-green-500 rounded-full transition-colors duration-300"></div>

      <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform duration-300 peer-checked:translate-x-5"></span>
    </label>
  </div>
</td>

                <td className="p-3 text-center whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => navigate("/customer-orders")}
                    className="mr-3 hover:scale-110 transition"
                  >
                    <EyeIcon
                      size={18}
                      className="text-[var(--color-black)] hover:text-[var(--color-primary)]"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit?.(c)}
                    className="mr-3 hover:scale-110 transition"
                  >
                    <Pencil
                      size={18}
                      className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)]"
                    />
                  </button>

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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerTable;