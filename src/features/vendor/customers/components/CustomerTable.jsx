
import { Pencil, Trash2, ArrowUpDown } from "lucide-react";

const CustomerTable = ({ customers, onEdit, onDelete, onSort, sortConfig }) => {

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
    "p-3 text-left cursor-pointer hover:bg-gray-100 transition";

  return (
    <div className="bg-white border rounded shadow-sm overflow-hidden">

      <table className="w-full text-sm">

        <thead className="bg-gray-100 font-semibold">
          <tr>

            <th className={headerClass} onClick={() => onSort?.("name")}>
              <span className="flex items-center">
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

            <th className={headerClass} onClick={() => onSort?.("startDate")}>
              <span className="flex items-center">
                Start Date {getSortIcon("startDate")}
              </span>
            </th>

            <th className={headerClass} onClick={() => onSort?.("endDate")}>
              <span className="flex items-center">
                End Date {getSortIcon("endDate")}
              </span>
            </th>

            <th className="p-3 text-right">Actions</th>

          </tr>
        </thead>

        <tbody>
          {customers.map((c) => (
            <tr key={c.id} className="border-b hover:bg-gray-50">

              <td className="p-3">{c.name}</td>
              <td className="p-3">{c.email}</td>
              <td className="p-3">{c.mobile}</td>
              <td className="p-3 font-semibold">₹{c.credit}</td>
              <td className="p-3">{c.startDate}</td>
              <td className="p-3">{c.endDate}</td>

              <td className="p-3 text-right">

                {/* EDIT BUTTON */}
                <button
                  type="button"
                  onClick={() => onEdit?.(c)}
                  className="mr-3 hover:scale-110 transition"
                >
                  <Pencil
                    size={18}
                    className="text-[var(--color-primary)]"
                  />
                </button>

                {/* DELETE BUTTON */}
                <button
                  type="button"
                  onClick={() => onDelete?.(c.id)}
                  className="hover:scale-110 transition"
                >
                  <Trash2
                    size={18}
                    className="text-[var(--color-secondary)]"
                  />
                </button>

              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
};

export default CustomerTable;

