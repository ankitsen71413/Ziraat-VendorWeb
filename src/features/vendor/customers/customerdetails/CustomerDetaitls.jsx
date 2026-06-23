// import React, { useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import ContentWrapper from "@/components/shared/ContentWrapper";

// import {
//   ArrowLeft,
//   User,
//   Users,
//   Mail,
//   Phone,
//   Cake,
//   BadgeInfo,
//   Link2,
//   CalendarDays,
// } from "lucide-react";
// import { useGetCustomerProfile } from "../hooks/usecustomerhooks";

// // ── Helpers ────────────────────────────────────────────────────────────────────
// const formatDate = (iso) => {
//   if (!iso) return "—";
//   const d = new Date(iso);
//   return (
//     d.toLocaleDateString("en-IN", {
//       day: "numeric",
//       month: "long",
//       year: "numeric",
//     }) +
//     ` • ${d.toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit",
//     })}`
//   );
// };

// // ── Sub-components ─────────────────────────────────────────────────────────────
// const Skeleton = ({ className = "" }) => (
//   <div
//     className={`animate-pulse bg-[var(--color-muted)] rounded-2xl ${className}`}
//   />
// );

// const InfoCard = ({ icon, label, value }) => (
//   <div className="group bg-[var(--color-white)] border border-[var(--color-border)] rounded-3xl p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-[2px]">
//     <div className="flex items-start gap-4">
//       <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary)] border border-[var(--color-secondary)] flex items-center justify-center text-white shrink-0 transition-all duration-300 group-hover:scale-105">
//         {icon}
//       </div>
//       <div className="flex-1 min-w-0">
//         <p className="text-[11px] text-[var(--color-muted-text)] font-semibold uppercase tracking-[1px] mb-1">
//           {label}
//         </p>
//         <div className="text-[15px] md:text-[16px] font-semibold text-[var(--color-black)] break-words leading-relaxed">
//           {value}
//         </div>
//       </div>
//     </div>
//   </div>
// );

// const InfoCardSkeleton = () => (
//   <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-3xl p-5">
//     <div className="flex items-start gap-4">
//       <Skeleton className="w-12 h-12 rounded-2xl shrink-0" />
//       <div className="flex-1 space-y-2">
//         <Skeleton className="w-20 h-3" />
//         <Skeleton className="w-40 h-5" />
//       </div>
//     </div>
//   </div>
// );

// const SectionTitle = ({ title }) => (
//   <div className="flex items-center justify-between mb-5 mt-1">
//     <div>
//       <h2 className="text-[19px] font-bold text-[var(--color-black)]">
//         {title}
//       </h2>
//       <div className="w-12 h-[3px] rounded-full bg-[var(--color-primary)] mt-2" />
//     </div>
//   </div>
// );

// // ── Main component ─────────────────────────────────────────────────────────────
// const CustomerDetails = () => {
//   const navigate = useNavigate();
//   const { state } = useLocation();
//   const customerId = state?.customerId; // passed from CustomerTable via navigate state

//   const { data: user, isLoading, isError } = useGetCustomerProfile(customerId);

//   // ── No ID guard ──────────────────────────────────────────────────────────────
//   if (!customerId) {
//     return (
//       <div className="min-h-screen bg-[var(--color-muted)] py-8">
//         <ContentWrapper>
//           <div className="min-h-[60vh] flex items-center justify-center">
//             <div className="text-center">
//               <p className="text-[var(--color-muted-text)] mb-4">
//                 No customer selected.
//               </p>
//               <button
//                 onClick={() => navigate(-1)}
//                 className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
//               >
//                 <ArrowLeft size={15} /> Go Back
//               </button>
//             </div>
//           </div>
//         </ContentWrapper>
//       </div>
//     );
//   }

//   // ── Error guard ──────────────────────────────────────────────────────────────
//   if (isError) {
//     return (
//       <div className="min-h-screen bg-[var(--color-muted)] py-8">
//         <ContentWrapper>
//           <div className="min-h-[60vh] flex items-center justify-center">
//             <div className="text-center">
//               <p className="text-[var(--color-muted-text)] mb-4">
//                 Failed to load customer details.
//               </p>
//               <button
//                 onClick={() => navigate(-1)}
//                 className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
//               >
//                 <ArrowLeft size={15} /> Go Back
//               </button>
//             </div>
//           </div>
//         </ContentWrapper>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[var(--color-muted)] py-8">
//       <ContentWrapper>
//         {/* Header */}
//         <div className="flex items-center gap-4 mb-7">
//           <button
//             onClick={() => navigate(-1)}
//             className="w-11 h-11 rounded-2xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center text-[var(--color-black)] shadow-sm hover:bg-[var(--color-muted)] transition-all duration-300"
//           >
//             <ArrowLeft size={18} />
//           </button>
//           <div>
//             <h1 className="text-[22px] md:text-[26px] font-bold text-[var(--color-black)] leading-tight">
//               Customer Details
//             </h1>
//             <p className="text-[13px] md:text-[14px] text-[var(--color-muted-text)] mt-1">
//               Customer profile information
//             </p>
//           </div>
//         </div>

//         {/* Profile Card */}
//         {isLoading ? (
//           <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-[36px] shadow-sm overflow-hidden mb-8 min-h-[240px] flex items-center justify-center">
//             <div className="w-full px-6 py-8 md:px-10 md:py-10 flex flex-col items-center gap-4">
//               <Skeleton className="w-[128px] h-[128px] rounded-full" />
//               <Skeleton className="w-40 h-7" />
//               <Skeleton className="w-28 h-4" />
//               <div className="flex gap-8 mt-2">
//                 <Skeleton className="w-14 h-10" />
//                 <Skeleton className="w-14 h-10" />
//                 <Skeleton className="w-14 h-10" />
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-[36px] shadow-sm overflow-hidden mb-8 min-h-[240px] flex items-center">
//             <div className="w-full px-6 py-8 md:px-10 md:py-10">
//               <div className="flex flex-col items-center text-center">
//                 {/* Profile Image */}
//                 <div className="relative group">
//                   <div className="p-[4px] rounded-full border-2 border-[var(--color-border)] bg-[var(--color-white)] shadow-md transition-all duration-300 group-hover:scale-105">
//                     {user.profilePic ? (
//                       <img
//                         src={user.profilePic}
//                         alt={user.fullName}
//                         className="w-[120px] h-[120px] rounded-full object-cover bg-[var(--color-muted)]"
//                         onError={(e) => {
//                           e.target.style.display = "none";
//                           e.target.nextSibling.style.display = "flex";
//                         }}
//                       />
//                     ) : null}
//                     {/* Fallback initials avatar */}
//                     <div
//                       className={`${user.profilePic ? "hidden" : "flex"} w-[120px] h-[120px] rounded-full items-center justify-center text-white text-[40px] font-bold`}
//                       style={{ background: "var(--color-primary)" }}
//                     >
//                       {user.fullName?.[0] ?? "?"}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Name */}
//                 <h2 className="text-[28px] md:text-[32px] font-bold text-[var(--color-black)] mt-4 leading-tight">
//                   {user.fullName}
//                 </h2>
//                 <p className="text-[14px] text-[var(--color-muted-text)] mt-1">
//                   Customer Profile
//                 </p>

//                 {/* Stats */}
//                 <div className="flex items-center justify-center gap-8 mt-5">
//                   <div className="text-center min-w-[70px]">
//                     <h3 className="text-[20px] font-bold text-[var(--color-black)]">
//                       {user.age ?? "—"}
//                     </h3>
//                     <p className="text-[12px] text-[var(--color-muted-text)]">
//                       Age
//                     </p>
//                   </div>

//                   <div className="w-px h-10 bg-[var(--color-border)]" />

//                   <div className="text-center min-w-[70px]">
//                     <h3 className="text-[16px] font-bold text-[var(--color-black)] capitalize">
//                       {user.gender ?? "—"}
//                     </h3>
//                     <p className="text-[12px] text-[var(--color-muted-text)]">
//                       Gender
//                     </p>
//                   </div>

//                   <div className="w-px h-10 bg-[var(--color-border)]" />

//                   <div className="text-center min-w-[70px]">
//                     <h3 className="text-[20px] font-bold text-[var(--color-black)]">
//                       #{user.id}
//                     </h3>
//                     <p className="text-[12px] text-[var(--color-muted-text)]">
//                       User ID
//                     </p>
//                   </div>
//                 </div>

//                 {/* Badges */}
//                 <div className="flex flex-wrap justify-center gap-3 mt-5">
//                   <div className="px-4 py-2 rounded-full bg-[var(--color-muted)] border border-[var(--color-border)] text-[12px] font-semibold text-[var(--color-black)]">
//                     #USR-{String(user.id).padStart(5, "0")}
//                   </div>
//                   <div className="px-4 py-2 rounded-full bg-[var(--color-muted)] border border-[var(--color-border)] text-[12px] font-medium text-[var(--color-muted-text)]">
//                     Core ID :{" "}
//                     <span className="font-semibold text-[var(--color-black)]">
//                       {user.coreUserId}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Personal Information */}
//         <SectionTitle title="Personal Information" />
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
//           {isLoading ? (
//             Array.from({ length: 5 }).map((_, i) => (
//               <InfoCardSkeleton key={i} />
//             ))
//           ) : (
//             <>
//               <InfoCard
//                 icon={<User size={18} />}
//                 label="Full Name"
//                 value={user.fullName}
//               />
//               <InfoCard
//                 icon={<Mail size={18} />}
//                 label="Email Address"
//                 value={user.email}
//               />
//               <InfoCard
//                 icon={<Phone size={18} />}
//                 label="Phone Number"
//                 value={user.phone ? `+91 ${user.phone}` : "—"}
//               />
//               <InfoCard
//                 icon={<Cake size={18} />}
//                 label="Age"
//                 value={user.age ? `${user.age} Years` : "—"}
//               />
//               <InfoCard
//                 icon={<Users size={18} />}
//                 label="Gender"
//                 value={<span className="capitalize">{user.gender ?? "—"}</span>}
//               />
//             </>
//           )}
//         </div>

//         {/* Account Information */}
//         <SectionTitle title="Account Information" />
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//           {isLoading ? (
//             Array.from({ length: 3 }).map((_, i) => (
//               <InfoCardSkeleton key={i} />
//             ))
//           ) : (
//             <>
//               <InfoCard
//                 icon={<BadgeInfo size={18} />}
//                 label="User ID"
//                 value={`#${user.id}`}
//               />
//               <InfoCard
//                 icon={<Link2 size={18} />}
//                 label="Core User ID"
//                 value={user.coreUserId}
//               />
//               <InfoCard
//                 icon={<CalendarDays size={18} />}
//                 label="Registered On"
//                 value={formatDate(user.createdOn)}
//               />
//             </>
//           )}
//         </div>
//       </ContentWrapper>
//     </div>
//   );
// };

// export default CustomerDetails;

import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ContentWrapper from "@/components/shared/ContentWrapper";
import {
  ArrowLeft,
  User,
  Users,
  Mail,
  Phone,
  Cake,
  BadgeInfo,
  Link2,
  CalendarDays,
} from "lucide-react";

import { useGetCustomerProfile } from "../hooks/usecustomerhooks";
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
    ` • ${d.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    })}`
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
    <div className="group bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-4 flex items-start gap-3 transition-all duration-200 hover:-translate-y-[1px]">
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

// ── InfoCard Skeleton ──────────────────────────────────────────────────────────
const InfoCardSkeleton = () => (
  <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl p-4 flex items-start gap-3">
    <Skeleton className="w-10 h-10 rounded-xl shrink-0" />
    <div className="flex-1 space-y-2 pt-1">
      <Skeleton className="w-16 h-2.5" />
      <Skeleton className="w-36 h-4" />
    </div>
  </div>
);

// ── Section Title ──────────────────────────────────────────────────────────────
const SectionTitle = ({ title, accent = "primary" }) => {
  const color = accent === "primary" ? "#2d6b06" : "#c7611f";
  const bg = accent === "primary" ? "#eef5e9" : "#fdf0e8";
  return (
    <div className="flex items-center gap-3 mb-4 mt-1">
      <div
        className="w-1 h-7 rounded-full shrink-0"
        style={{ background: color }}
      />
      <h2 className="text-[17px] font-bold text-[var(--color-black)]">
        {title}
      </h2>
    </div>
  );
};

// ── Stat Item ──────────────────────────────────────────────────────────────────
const StatItem = ({ label, value, last }) => (
  <div
    className={`flex-1 text-center py-3 ${!last ? "border-r border-[var(--color-border)]" : ""}`}
  >
    <div className="text-[17px] font-bold text-[var(--color-black)] capitalize">
      {value ?? "—"}
    </div>
    <div className="text-[10px] text-[var(--color-muted-text)] uppercase tracking-wide mt-0.5">
      {label}
    </div>
  </div>
);

// ── Main Component ─────────────────────────────────────────────────────────────
const CustomerDetails = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const customerId = state?.customerId;

  const { data: user, isLoading, isError } = useGetCustomerProfile(customerId);

  const GoBackButton = () => (
    <button
      onClick={() => navigate(-1)}
      className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-colors"
      style={{ background: "#2d6b06" }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "#245805")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "#2d6b06")}
    >
      <ArrowLeft size={15} /> Go Back
    </button>
  );

  if (!customerId) {
    return (
      <div className="min-h-screen bg-[var(--color-muted)] py-8">
        <ContentWrapper>
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center space-y-4">
              <p className="text-[var(--color-muted-text)]">
                No customer selected.
              </p>
              <GoBackButton />
            </div>
          </div>
        </ContentWrapper>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[var(--color-muted)] py-8">
        <ContentWrapper>
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center space-y-4">
              <p className="text-[var(--color-muted-text)]">
                Failed to load customer details.
              </p>
              <GoBackButton />
            </div>
          </div>
        </ContentWrapper>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-muted)]">
      <ContentWrapper>
        {/* ── Profile Card ── */}
        {isLoading ? (
          <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-3xl overflow-hidden mb-8">
            <Skeleton className="w-full h-[80px] rounded-none" />
            <div className="px-6 pb-8 flex flex-col items-center gap-4 -mt-10">
              <Skeleton className="w-[84px] h-[84px] rounded-full" />
              <Skeleton className="w-44 h-6 mt-1" />
              <Skeleton className="w-28 h-3.5" />
              <div className="flex gap-2">
                <Skeleton className="w-24 h-7 rounded-full" />
                <Skeleton className="w-32 h-7 rounded-full" />
              </div>
              <Skeleton className="w-72 h-14 rounded-2xl" />
            </div>
          </div>
        ) : (
          <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-3xl overflow-hidden mb-8">
            {/* Banner — primary green with subtle diagonal stripes */}
            <div
              className="h-[60px] relative"
              style={{
                background:
                  "linear-gradient(135deg, #2d6b06 0%, #3d8f08 60%, #4aaa09 100%)",
              }}
            >
              {/* Subtle stripe texture */}
              <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
                  backgroundSize: "12px 12px",
                }}
              />
              {/* Orange accent strip at bottom right */}
              <div
                className="absolute bottom-0 right-0 w-32 h-full opacity-30"
                style={{
                  background: "linear-gradient(to left, #c7611f, transparent)",
                }}
              />
            </div>

            {/* Body */}
            <div className="px-6 pb-8 flex flex-col items-center text-center -mt-10">
              {/* Avatar */}
              <div className="relative">
                <div
                  className="rounded-full border-4 border-[var(--color-white)] overflow-hidden"
                  style={{ boxShadow: "0 0 0 1.5px #e5e7eb" }}
                >
                  {user.profilePic ? (
                    <img
                      src={user.profilePic}
                      alt={user.fullName}
                      className="w-[84px] h-[84px] object-cover bg-[var(--color-muted)]"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.nextSibling.style.display = "flex";
                      }}
                    />
                  ) : null}
                  <div
                    className={`${user.profilePic ? "hidden" : "flex"} w-[84px] h-[84px] items-center justify-center text-white text-[32px] font-bold`}
                    style={{ background: "#2d6b06" }}
                  >
                    {user.fullName?.[0] ?? "?"}
                  </div>
                </div>
                {/* Online dot */}
                <span
                  className="absolute bottom-1 right-0.5 w-[15px] h-[15px] rounded-full border-2 border-[var(--color-white)]"
                  style={{ background: "#2d6b06" }}
                />
              </div>

              {/* Name & subtitle */}
              <h2 className="text-[24px] md:text-[28px] font-bold text-[var(--color-black)] mt-4 leading-tight">
                {user.fullName}
              </h2>
              <p className="text-[13px] text-[var(--color-muted-text)] mt-1">
                Customer Profile
              </p>

              {/* Badges */}
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <span
                  className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold border"
                  style={{
                    background: "#eef5e9",
                    borderColor: "#b5d6a0",
                    color: "#2d6b06",
                  }}
                >
                  #USR-{String(user.id).padStart(5, "0")}
                </span>
                <span
                  className="px-3.5 py-1.5 rounded-full text-[11px] font-medium border"
                  style={{
                    background: "#fdf0e8",
                    borderColor: "#e8bfa0",
                    color: "#7a3d10",
                  }}
                >
                  Core ID :{" "}
                  <span className="font-semibold text-[#c7611f]">
                    {user.coreUserId}
                  </span>
                </span>
              </div>

              {/* Stats pill row */}
              <div
                className="flex items-stretch mt-5 w-full max-w-[340px] rounded-2xl overflow-hidden border border-[var(--color-border)]"
                style={{ background: "#f9fafb" }}
              >
                <StatItem label="Age" value={user.age} />
                <StatItem label="Gender" value={user.gender} />
                <StatItem label="User ID" value={`#${user.id}`} last />
              </div>
            </div>
          </div>
        )}

        {/* ── Personal Information ── */}
        <SectionTitle title="Personal Information" accent="primary" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-8">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <InfoCardSkeleton key={i} />
            ))
          ) : (
            <>
              <InfoCard
                icon={<User size={17} />}
                label="Full Name"
                value={user.fullName}
                accent="primary"
              />
              <InfoCard
                icon={<Mail size={17} />}
                label="Email Address"
                value={user.email}
                accent="primary"
              />
              <InfoCard
                icon={<Phone size={17} />}
                label="Phone Number"
                value={user.phone ? `+91 ${user.phone}` : "—"}
                accent="primary"
              />
              <InfoCard
                icon={<Cake size={17} />}
                label="Age"
                value={user.age ? `${user.age} Years` : "—"}
                accent="primary"
              />
              <InfoCard
                icon={<Users size={17} />}
                label="Gender"
                value={<span className="capitalize">{user.gender ?? "—"}</span>}
                accent="primary"
              />
            </>
          )}
        </div>

        {/* ── Account Information ── */}
        <SectionTitle title="Account Information" accent="secondary" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <InfoCardSkeleton key={i} />
            ))
          ) : (
            <>
              <InfoCard
                icon={<Link2 size={17} />}
                label="Core User ID"
                value={user.coreUserId}
                accent="secondary"
              />
              <InfoCard
                icon={<CalendarDays size={17} />}
                label="Registered On"
                value={formatDate(user.createdOn)}
                accent="secondary"
              />
            </>
          )}
        </div>
      </ContentWrapper>
    </div>
  );
};

export default CustomerDetails;
