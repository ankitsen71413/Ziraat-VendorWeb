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

      {/* ---------------- MOBILE VIEW ---------------- */}
      <div className="md:hidden divide-y">

        {customers.map((c) => (
          <div key={c.id} className="p-4 space-y-2">

            <div className="flex justify-between">
              <span className="font-semibold">{c.name}</span>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => onEdit?.(c)}
                  className="hover:scale-110 transition"
                >
                  <Pencil size={18} className="text-[var(--color-primary)]" />
                </button>

                <button
                  type="button"
                  onClick={() => onDelete?.(c.id)}
                  className="hover:scale-110 transition"
                >
                  <Trash2 size={18} className="text-[var(--color-secondary)]" />
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-600">
              <p><span className="font-medium">Email:</span> {c.email}</p>
              <p><span className="font-medium">Mobile:</span> {c.mobile}</p>
              <p><span className="font-medium">Credit:</span> ₹{c.credit}</p>
              <p><span className="font-medium">Start:</span> {c.startDate}</p>
              <p><span className="font-medium">End:</span> {c.endDate}</p>
            </div>

          </div>
        ))}

      </div>

      {/* ---------------- TABLE VIEW (md and above) ---------------- */}
      <table className="hidden md:table w-full text-sm">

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