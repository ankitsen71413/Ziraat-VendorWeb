// import { Trash2, ArrowUpDown, EyeIcon, PencilIcon } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const CustomerTable = ({
//   customers,
//   onEdit,
//   onDelete,
//   onSort,
//   sortConfig,
//   onToggleLink,
// }) => {
//   const navigate = useNavigate();

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "—";
//     try {
//       return new Date(dateStr).toLocaleDateString("en-IN", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       });
//     } catch {
//       return dateStr;
//     }
//   };

//   const getSortIcon = (key) => {
//     const isActive = sortConfig?.key === key;
//     return (
//       <ArrowUpDown
//         size={14}
//         className={`ml-1 transition-transform duration-200
//         ${isActive && sortConfig.direction === "desc" ? "rotate-180" : ""}
//         `}
//       />
//     );
//   };

//   const headerClass =
//     "p-3 text-left cursor-pointer transition whitespace-nowrap ";

//   return (
//     <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded shadow-sm overflow-hidden">
//       <div className="w-full overflow-x-auto no-scrollbar">
//         <table className="w-full text-sm min-w-[800px]">
//           <thead className="bg-[var(--color-gray)] font-semibold text-[var(--color-black)]">
//             <tr>
//               <th className={headerClass} onClick={() => onSort?.("name")}>
//                 <span className="flex items-center">
//                   Name {getSortIcon("name")}
//                 </span>
//               </th>
//               <th className={headerClass} onClick={() => onSort?.("mobile")}>
//                 <span className="flex items-center">
//                   Mobile {getSortIcon("mobile")}
//                 </span>
//               </th>
//               <th className={headerClass} onClick={() => onSort?.("credit")}>
//                 <span className="flex items-center">
//                   Credit {getSortIcon("credit")}
//                 </span>
//               </th>
//               <th className={headerClass} onClick={() => onSort?.("balance")}>
//                 <span className="flex items-center">
//                   Balance {getSortIcon("balance")}
//                 </span>
//               </th>
//               <th className={headerClass} onClick={() => onSort?.("startDate")}>
//                 <span className="flex items-center">
//                   Start Date {getSortIcon("startDate")}
//                 </span>
//               </th>
//               <th className={headerClass}>
//                 <span className="flex justify-center">Active/Inactive</span>
//               </th>
//               <th className="p-3 text-center whitespace-nowrap">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {customers.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="py-16 text-center text-sm text-[var(--color-muted-text)]"
//                 >
//                   No customers found.
//                 </td>
//               </tr>
//             ) : (
//               customers.map((c) => (
//                 <tr
//                   key={c.id}
//                   className="border-b border-[var(--color-border)] hover:bg-[var(--color-muted)] transition-colors"
//                 >
//                   {/* Name */}
//                   <td
//                     className="p-3 whitespace-nowrap text-[var(--color-black)] underline cursor-pointer"
//                     onClick={() =>
//                       navigate("/customer-details", {
//                         state: { customerId: c.id },
//                       })
//                     }
//                   >
//                     {c.name || "—"}
//                   </td>

//                   {/* Mobile */}
//                   <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
//                     {c.mobile || "—"}
//                   </td>

//                   {/* Credit */}
//                   <td className="p-3 font-semibold whitespace-nowrap text-[var(--color-black)]">
//                     ₹{c.credit ?? 0}
//                   </td>

//                   {/* Balance */}
//                   <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
//                     <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[var(--color-secondary)] text-[12px] font-semibold">
//                       ₹{c.balance ?? 0}
//                     </span>
//                   </td>

//                   {/* Start Date */}
//                   <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
//                     {formatDate(c.startDate)}
//                   </td>

//                   {/* Active/Inactive toggle */}
//                   <td className="p-3 whitespace-nowrap">
//                     <div className="flex justify-center">
//                       <label className="relative inline-flex items-center cursor-pointer">
//                         <input
//                           type="checkbox"
//                           className="sr-only peer"
//                           checked={c.isLinked ?? false}
//                           onChange={() => onToggleLink?.(c.id, c.isLinked)}
//                         />
//                         <div className="w-11 h-6 bg-gray-300 peer-checked:bg-green-500 rounded-full transition-colors duration-300"></div>
//                         <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform duration-300 peer-checked:translate-x-5"></span>
//                       </label>
//                     </div>
//                   </td>

//                   {/* Actions */}
//                   <td className="p-3 text-center whitespace-nowrap">
//                     {/* View Settlement */}
//                     <div className="relative group inline-flex">
//                       <button
//                         type="button"
//                         onClick={() =>
//                           navigate("/customer-orders", {
//                             state: { customerId: c.id },
//                           })
//                         }
//                         className="mr-3 hover:scale-110 transition duration-200"
//                       >
//                         <EyeIcon
//                           size={18}
//                           className="text-[var(--color-black)] hover:text-[var(--color-primary)]"
//                         />
//                       </button>
//                       <span className="absolute left-1/2 -translate-x-1/2 top-[-34px] whitespace-nowrap rounded-md bg-gray-900 text-white text-[10px] px-2 py-1 shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-50">
//                         View Settlement
//                       </span>
//                     </div>

//                     {/* Edit button */}
//                     <button
//                       type="button"
//                       onClick={() => onEdit?.(c)}
//                       className="mr-3 hover:scale-110 transition"
//                     >
//                       <PencilIcon
//                         size={16}
//                         className="text-[var(--color-black)] hover:text-[var(--color-primary)]"
//                       />
//                     </button>

//                     {/* Delete button */}
//                     <button
//                       type="button"
//                       onClick={() => onDelete?.(c.id)}
//                       className="hover:scale-110 transition"
//                     >
//                       <Trash2
//                         size={18}
//                         className="text-[var(--color-secondary)] hover:text-[var(--color-secondary-hover)]"
//                       />
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default CustomerTable;

import {
  Trash2,
  ArrowUpDown,
  EyeIcon,
  PencilIcon,
  User,
  Users,
  Mail,
  Phone,
  Cake,
  Link2,
  CalendarDays,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useGetCustomerProfile } from "../hooks/usecustomerhooks";
import Modal from "@/components/shared/Modal";

// ── Helpers ────────────────────────────────────────────────────────────────────
const formatDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }) +
    ` • ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`
  );
};

// ── Skeleton ───────────────────────────────────────────────────────────────────
const Skeleton = ({ className = "" }) => (
  <div
    className={`animate-pulse bg-[var(--color-border)] rounded-xl ${className}`}
  />
);

// ── InfoCard ───────────────────────────────────────────────────────────────────
const InfoCard = ({ icon, label, value, accent = "primary" }) => {
  const isPrimary = accent === "primary";
  return (
    <div className="group bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-4 flex items-start gap-3">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
        style={{
          background: isPrimary ? "#eef5e9" : "#fdf0e8",
          color: isPrimary ? "#2d6b06" : "#c7611f",
        }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-[1.2px] text-[var(--color-muted-text)] mb-1">
          {label}
        </p>
        <div className="text-[15px] font-semibold text-[var(--color-black)] break-words leading-snug">
          {value}
        </div>
      </div>
    </div>
  );
};

const InfoCardSkeleton = () => (
  <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-4 flex items-start gap-3">
    <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
    <div className="flex-1 space-y-2 pt-1">
      <Skeleton className="w-16 h-2.5" />
      <Skeleton className="w-36 h-4" />
    </div>
  </div>
);

const SectionTitle = ({ title, accent = "primary" }) => {
  const color = accent === "primary" ? "#2d6b06" : "#c7611f";
  return (
    <div className="flex items-center gap-3 mb-4 mt-1">
      <div
        className="w-1 h-7 rounded-full shrink-0"
        style={{ background: color }}
      />
      <h2 className="text-[16px] font-bold text-[var(--color-black)]">
        {title}
      </h2>
    </div>
  );
};

const StatItem = ({ label, value, last }) => (
  <div
    className={`flex-1 text-center py-3 ${!last ? "border-r border-[var(--color-border)]" : ""}`}
  >
    <div className="text-[16px] font-bold text-[var(--color-black)] capitalize">
      {value ?? "—"}
    </div>
    <div className="text-[10px] text-[var(--color-muted-text)] uppercase tracking-wide mt-0.5">
      {label}
    </div>
  </div>
);

// ── Customer Profile Modal Content ─────────────────────────────────────────────
const CustomerProfileContent = ({ customerId }) => {
  const { data: user, isLoading, isError } = useGetCustomerProfile(customerId);

  if (isError) {
    return (
      <div className="py-8 text-center">
        <p className="text-[var(--color-muted-text)] text-sm">
          Failed to load customer details.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-h-[70vh] overflow-y-auto no-scrollbar">
      {/* Profile Card */}
      {isLoading ? (
        <div className="bg-[var(--color-muted)] border border-[var(--color-border)] rounded-3xl overflow-hidden">
          <Skeleton className="w-full h-[60px] rounded-none" />
          <div className="px-5 pb-6 flex flex-col items-center gap-3 -mt-9">
            <Skeleton className="w-[76px] h-[76px] rounded-full" />
            <Skeleton className="w-40 h-5 mt-1" />
            <Skeleton className="w-24 h-3.5" />
            <div className="flex gap-2">
              <Skeleton className="w-20 h-6 rounded-full" />
              <Skeleton className="w-28 h-6 rounded-full" />
            </div>
            <Skeleton className="w-64 h-12 rounded-2xl" />
          </div>
        </div>
      ) : (
        <div className="bg-[var(--color-muted)] border border-[var(--color-border)] rounded-3xl overflow-hidden">
          {/* Body */}
          <div className="px-5 pb-6 flex flex-col items-center text-center mt-6">
            {/* Avatar */}
            <div className="relative">
              <div
                className="rounded-full border-4 border-white overflow-hidden"
                style={{ boxShadow: "0 0 0 1.5px #e5e7eb" }}
              >
                {user.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt={user.fullName}
                    className="w-[76px] h-[76px] object-cover bg-[var(--color-muted)]"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                ) : null}
                <div
                  className={`${user.profilePic ? "hidden" : "flex"} w-[76px] h-[76px] items-center justify-center text-white text-[28px] font-bold`}
                  style={{ background: "#2d6b06" }}
                >
                  {user.fullName?.[0] ?? "?"}
                </div>
              </div>
              <span
                className="absolute bottom-1 right-0.5 w-[13px] h-[13px] rounded-full border-2 border-white"
                style={{ background: "#2d6b06" }}
              />
            </div>

            <h3 className="text-[20px] font-bold text-[var(--color-black)] mt-3 leading-tight">
              {user.fullName}
            </h3>
            <p className="text-[12px] text-[var(--color-muted-text)] mt-0.5">
              Customer Profile
            </p>

            {/* Badges */}
            <div className="flex flex-wrap justify-center gap-2 mt-3">
              <span
                className="px-3 py-1.5 rounded-full text-[11px] font-semibold border"
                style={{
                  background: "#eef5e9",
                  borderColor: "#b5d6a0",
                  color: "#2d6b06",
                }}
              >
                #USR-{String(user.id).padStart(5, "0")}
              </span>
              <span
                className="px-3 py-1.5 rounded-full text-[11px] font-medium border"
                style={{
                  background: "#fdf0e8",
                  borderColor: "#e8bfa0",
                  color: "#7a3d10",
                }}
              >
                Core ID :{" "}
                <span className="font-semibold" style={{ color: "#c7611f" }}>
                  {user.coreUserId}
                </span>
              </span>
            </div>

            {/* Stats row */}
            <div
              className="flex items-stretch mt-4 w-full max-w-[300px] rounded-2xl overflow-hidden border border-[var(--color-border)]"
              style={{ background: "#f9fafb" }}
            >
              <StatItem label="Age" value={user.age} />
              <StatItem label="Gender" value={user.gender} />
              <StatItem label="User ID" value={`#${user.id}`} last />
            </div>
          </div>
        </div>
      )}

      {/* Personal Info */}
      <div>
        <SectionTitle title="Personal Information" accent="primary" />
        <div className="grid grid-cols-1 gap-3">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <InfoCardSkeleton key={i} />
            ))
          ) : (
            <>
              <InfoCard
                icon={<User size={16} />}
                label="Full Name"
                value={user.fullName}
                accent="primary"
              />
              <InfoCard
                icon={<Mail size={16} />}
                label="Email Address"
                value={user.email}
                accent="primary"
              />
              <InfoCard
                icon={<Phone size={16} />}
                label="Phone Number"
                value={user.phone ? `+91 ${user.phone}` : "—"}
                accent="primary"
              />
              <InfoCard
                icon={<Cake size={16} />}
                label="Age"
                value={user.age ? `${user.age} Years` : "—"}
                accent="primary"
              />
              <InfoCard
                icon={<Users size={16} />}
                label="Gender"
                value={<span className="capitalize">{user.gender ?? "—"}</span>}
                accent="primary"
              />
            </>
          )}
        </div>
      </div>

      {/* Account Info */}
      <div className="pb-2">
        <SectionTitle title="Account Information" accent="secondary" />
        <div className="grid grid-cols-1 gap-3">
          {isLoading ? (
            Array.from({ length: 2 }).map((_, i) => (
              <InfoCardSkeleton key={i} />
            ))
          ) : (
            <>
              <InfoCard
                icon={<Link2 size={16} />}
                label="Core User ID"
                value={user.coreUserId}
                accent="secondary"
              />
              <InfoCard
                icon={<CalendarDays size={16} />}
                label="Registered On"
                value={formatDate(user.createdOn)}
                accent="secondary"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// ── CustomerTable ──────────────────────────────────────────────────────────────
const CustomerTable = ({
  customers,
  onEdit,
  onDelete,
  onSort,
  sortConfig,
  onToggleLink,
}) => {
  const navigate = useNavigate();
  const [popupCustomerId, setPopupCustomerId] = useState(null);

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
        className={`ml-1 transition-transform duration-200 ${isActive && sortConfig.direction === "desc" ? "rotate-180" : ""}`}
      />
    );
  };

  const headerClass =
    "p-3 text-left cursor-pointer transition whitespace-nowrap";

  return (
    <>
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
                    Max Credit Allowed{getSortIcon("credit")}
                  </span>
                </th>
                <th
                  className={headerClass}
                  onClick={() => onSort?.("credittotal")}
                >
                  <span className="flex items-center">
                    Credit Total {getSortIcon("credittotal")}
                  </span>
                </th>
                <th className={headerClass} onClick={() => onSort?.("balance")}>
                  <span className="flex items-center">
                    Balance {getSortIcon("balance")}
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
                    {/* Name — opens modal */}
                    <td
                      className="p-3 whitespace-nowrap cursor-pointer"
                      onClick={() => setPopupCustomerId(c.id)}
                    >
                      <span
                        className="font-semibold transition-colors"
                        style={{ color: "#2d6b06" }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = "#245805")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = "#2d6b06")
                        }
                      >
                        {c.name || "—"}
                      </span>
                    </td>

                    <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                      {c.mobile || "—"}
                    </td>

                    <td className="pl-10 font-semibold whitespace-nowrap text-[var(--color-black)]">
                      ₹{c.credit ?? 0}
                    </td>
                    <td className="pl-10 font-semibold whitespace-nowrap text-[var(--color-black)]">
                      ₹{c.totalOrderAmount ?? 0}
                    </td>

                    <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[var(--color-secondary)] text-[20px] font-semibold">
                        ₹{c.balance ?? 0}
                      </span>
                    </td>

                    <td className="p-3 whitespace-nowrap text-[var(--color-black)]">
                      {formatDate(c.startDate)}
                    </td>

                    {/* Toggle */}
                    <td className="p-3 whitespace-nowrap">
                      <div className="flex justify-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={c.isLinked ?? false}
                            onChange={() => onToggleLink?.(c.id, c.isLinked)}
                          />
                          <div className="w-11 h-6 bg-gray-300 peer-checked:bg-green-500 rounded-full transition-colors duration-300"></div>
                          <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition-transform duration-300 peer-checked:translate-x-5"></span>
                        </label>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="p-3 text-center whitespace-nowrap">
                      <div className="relative group inline-flex">
                        <button
                          type="button"
                          onClick={() =>
                            navigate("/customer-orders", {
                              state: { customerId: c.id },
                            })
                          }
                          className="mr-3 hover:scale-110 transition duration-200"
                        >
                          <EyeIcon
                            size={18}
                            className="text-[var(--color-black)] hover:text-[var(--color-primary)]"
                          />
                        </button>
                        <span className="absolute left-1/2 -translate-x-1/2 top-[-34px] whitespace-nowrap rounded-md bg-gray-900 text-white text-[10px] px-2 py-1 shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-50">
                          View Settlement
                        </span>
                      </div>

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

      {/* Modal */}
      <Modal
        open={popupCustomerId !== null}
        onClose={() => setPopupCustomerId(null)}
        title="Customer Details"
      >
        {popupCustomerId !== null && (
          <CustomerProfileContent customerId={popupCustomerId} />
        )}
      </Modal>
    </>
  );
};

export default CustomerTable;
