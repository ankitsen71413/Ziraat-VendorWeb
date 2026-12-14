// import { NavLink, useNavigate } from "react-router-dom";
// import {
//   Package,
//   HelpCircle,
//   Bell,
//   Menu,
//   Home,
//   Users,
//   Info,
//   LineChart,
//   BarChart,
//   User,
//   User2,
// } from "lucide-react";
// import { Dashboard, InfoOutline } from "@mui/icons-material";
// import { useEffect, useRef, useState } from "react";
// import VendorDropdownPanel from "./VendorDropdownPanel";
// import ContentWrapper from "@/components/shared/ContentWrapper";
// import { useAuth } from "@/providers/AuthContext";
// import { useProfileQuery } from "@/features/supplier-registration/hooks/vendorQueryHooks";
// import SectionHeader from "./SectionHeader";
// import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";
// import { Avatar } from "@mui/material";

// export default function VendorTopHeader() {
//   const [open, setOpen] = useState(false);
//   const navigate = useNavigate();
//   const { userId } = useAuth();
//   const { data: userProfileData } = useProfileQuery(userId);

//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setOpen(false);
//       }
//     };

//     if (open) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [open]);

//   function useVendorLinks() {
//     const { allowed } = useVendorProfileCompletion();

//     const vendorLinks = [
//       { name: "Home", path: "/", icon: <Home size={16} /> },
//       { name: "Products", path: "/products", icon: <Package size={16} /> },
//       {
//         name: "Credit Customers",
//         path: "/customers",
//         icon: <User2 size={16} />,
//       },

//       // allowed && {
//       //   name: "Analytics",
//       //   path: "/dashboard",
//       //   icon: <BarChart size={16} />,
//       // },

//       { name: "About", path: "/about-us", icon: <Info size={16} /> },
//     ].filter(Boolean);

//     return vendorLinks;
//   }

//   const vendorLinks = useVendorLinks();

//   const userName = userProfileData?.fullName || "Vendor";
//   const userInitial = userName.charAt(0).toUpperCase();

//   return (
//     <header className="sticky top-0 z-50 bg-[var(--color-white)] border-b py-2">
//       <ContentWrapper>
//         <div className="flex items-center justify-between h-16">
//           <NavLink to="/" className="flex items-center gap-2 ">
//             <img
//               src="assets/images/ziraat.jpeg"
//               alt="ziraat"
//               width={80}
//               height={80}
//             />
//           </NavLink>

//           <nav className="hidden md:flex items-center gap-1">
//             {vendorLinks?.map((link) => (
//               <NavLink
//                 key={link.path}
//                 to={link.path}
//                 className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition"
//                 style={({ isActive }) => ({
//                   backgroundColor: isActive
//                     ? "var(--color-black-hover)"
//                     : "transparent",
//                   color: "var(--color-black)",
//                 })}
//               >
//                 {link.icon}
//                 {link.name}
//               </NavLink>
//             ))}
//           </nav>

//           <div className="flex items-center gap-3">
//             <button
//               // onClick={() => navigate("/notification")}
//               className="relative p-2 rounded-full hover:bg-[var(--color-black-hover)] transition"
//             >
//               <Bell size={22} />
//             </button>

//             <div ref={dropdownRef} className="relative">
//               <button
//                 onClick={() => setOpen((p) => !p)}
//                 className="flex items-center gap-2 border rounded-full px-3 py-1.5 hover:shadow-sm transition"
//               >
//                 <Menu size={16} />

//                 <div
//                   className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold"
//                   style={{
//                     backgroundColor: "var(--color-secondary)",
//                     color: "var(--color-white)",
//                   }}
//                 >
//                   {userInitial}
//                 </div>
//               </button>

//               <div className="absolute right-0 mt-2">
//                 <VendorDropdownPanel
//                   open={open}
//                   onClose={() => setOpen(false)}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </ContentWrapper>
//     </header>
//   );
// }

import { NavLink, useNavigate } from "react-router-dom";
import { Package, Bell, Menu, Home, Info, BarChart, User2, MessageSquare } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import VendorDropdownPanel from "./VendorDropdownPanel";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useAuth } from "@/providers/AuthContext";
import { useProfileQuery } from "@/features/supplier-registration/hooks/vendorQueryHooks";
import { useVendorProfileCompletion } from "@/hooks/useVendorProfileCompletion";
import { useVendorNotifications } from "@/providers/NotificationProvider";

function useVendorLinks() {
  const { allowed } = useVendorProfileCompletion();

  const vendorLinks = useMemo(
    () =>
      [
        { name: "Home", path: "/", icon: <Home size={16} /> },
        { name: "Products", path: "/products", icon: <Package size={16} /> },
        {
          name: "Credit Customers",
          path: "/customers",
          icon: <User2 size={16} />,
        },
        allowed && {
          name: "Analytics",
          path: "/dashboard",
          icon: <BarChart size={16} />,
        },
        { name: "About", path: "/about-us", icon: <Info size={16} /> },
        { name: "Messages", path: "/messages", icon: <MessageSquare size={16} /> },
      ].filter(Boolean),
    [allowed], // ✅ fixed: allowed is now a dependency
  );

  return vendorLinks;
}

export default function VendorTopHeader() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { userId } = useAuth();
  const { data: userProfileData } = useProfileQuery(userId);
  const { unreadCount } = useVendorNotifications();

  const vendorLinks = useVendorLinks();

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const userName = userProfileData?.fullName || "Vendor";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-white)] border-b py-2">
      <ContentWrapper>
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="flex items-center gap-2">
            <img
              src="/assets/images/ziraat.jpeg"
              alt="ziraat"
              width={80}
              height={80}
            />
          </NavLink>

          <nav className="hidden md:flex items-center gap-1">
            {vendorLinks?.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition"
                style={({ isActive }) => ({
                  backgroundColor: isActive
                    ? "var(--color-black-hover)"
                    : "transparent",
                  color: "var(--color-black)",
                })}
              >
                {link.icon}
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/order-notification")}
              className="relative p-2 rounded-full hover:bg-[var(--color-black-hover)] transition"
            >
              <Bell size={22} />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[var(--color-error)] px-1 text-[10px] font-bold text-white">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setOpen((p) => !p)}
                className="flex items-center gap-2 border rounded-full px-3 py-1.5 hover:shadow-sm transition"
              >
                <Menu size={16} />
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    color: "var(--color-white)",
                  }}
                >
                  {userInitial}
                </div>
              </button>

              <div className="absolute right-0 mt-2">
                <VendorDropdownPanel
                  open={open}
                  onClose={() => setOpen(false)}
                />
              </div>
            </div>
          </div>
        </div>
      </ContentWrapper>
    </header>
  );
}
