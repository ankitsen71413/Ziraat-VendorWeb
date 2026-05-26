import React, { useState } from "react";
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

// ── Sub-components ─────────────────────────────────────────────────────────────
const Skeleton = ({ className = "" }) => (
  <div
    className={`animate-pulse bg-[var(--color-muted)] rounded-2xl ${className}`}
  />
);

const InfoCard = ({ icon, label, value }) => (
  <div className="group bg-[var(--color-white)] border border-[var(--color-border)] rounded-3xl p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-[2px]">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-2xl bg-[var(--color-secondary)] border border-[var(--color-secondary)] flex items-center justify-center text-white shrink-0 transition-all duration-300 group-hover:scale-105">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-[var(--color-muted-text)] font-semibold uppercase tracking-[1px] mb-1">
          {label}
        </p>
        <div className="text-[15px] md:text-[16px] font-semibold text-[var(--color-black)] break-words leading-relaxed">
          {value}
        </div>
      </div>
    </div>
  </div>
);

const InfoCardSkeleton = () => (
  <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-3xl p-5">
    <div className="flex items-start gap-4">
      <Skeleton className="w-12 h-12 rounded-2xl shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="w-20 h-3" />
        <Skeleton className="w-40 h-5" />
      </div>
    </div>
  </div>
);

const SectionTitle = ({ title }) => (
  <div className="flex items-center justify-between mb-5 mt-1">
    <div>
      <h2 className="text-[19px] font-bold text-[var(--color-black)]">
        {title}
      </h2>
      <div className="w-12 h-[3px] rounded-full bg-[var(--color-primary)] mt-2" />
    </div>
  </div>
);

// ── Main component ─────────────────────────────────────────────────────────────
const CustomerDetails = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const customerId = state?.customerId; // passed from CustomerTable via navigate state

  const { data: user, isLoading, isError } = useGetCustomerProfile(customerId);

  // ── No ID guard ──────────────────────────────────────────────────────────────
  if (!customerId) {
    return (
      <div className="min-h-screen bg-[var(--color-muted)] py-8">
        <ContentWrapper>
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
              <p className="text-[var(--color-muted-text)] mb-4">
                No customer selected.
              </p>
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
              >
                <ArrowLeft size={15} /> Go Back
              </button>
            </div>
          </div>
        </ContentWrapper>
      </div>
    );
  }

  // ── Error guard ──────────────────────────────────────────────────────────────
  if (isError) {
    return (
      <div className="min-h-screen bg-[var(--color-muted)] py-8">
        <ContentWrapper>
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
              <p className="text-[var(--color-muted-text)] mb-4">
                Failed to load customer details.
              </p>
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-white"
              >
                <ArrowLeft size={15} /> Go Back
              </button>
            </div>
          </div>
        </ContentWrapper>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-muted)] py-8">
      <ContentWrapper>
        {/* Header */}
        <div className="flex items-center gap-4 mb-7">
          <button
            onClick={() => navigate(-1)}
            className="w-11 h-11 rounded-2xl border border-[var(--color-border)] bg-[var(--color-white)] flex items-center justify-center text-[var(--color-black)] shadow-sm hover:bg-[var(--color-muted)] transition-all duration-300"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-[22px] md:text-[26px] font-bold text-[var(--color-black)] leading-tight">
              Customer Details
            </h1>
            <p className="text-[13px] md:text-[14px] text-[var(--color-muted-text)] mt-1">
              Customer profile information
            </p>
          </div>
        </div>

        {/* Profile Card */}
        {isLoading ? (
          <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-[36px] shadow-sm overflow-hidden mb-8 min-h-[240px] flex items-center justify-center">
            <div className="w-full px-6 py-8 md:px-10 md:py-10 flex flex-col items-center gap-4">
              <Skeleton className="w-[128px] h-[128px] rounded-full" />
              <Skeleton className="w-40 h-7" />
              <Skeleton className="w-28 h-4" />
              <div className="flex gap-8 mt-2">
                <Skeleton className="w-14 h-10" />
                <Skeleton className="w-14 h-10" />
                <Skeleton className="w-14 h-10" />
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-[36px] shadow-sm overflow-hidden mb-8 min-h-[240px] flex items-center">
            <div className="w-full px-6 py-8 md:px-10 md:py-10">
              <div className="flex flex-col items-center text-center">
                {/* Profile Image */}
                <div className="relative group">
                  <div className="p-[4px] rounded-full border-2 border-[var(--color-border)] bg-[var(--color-white)] shadow-md transition-all duration-300 group-hover:scale-105">
                    {user.profilePic ? (
                      <img
                        src={user.profilePic}
                        alt={user.fullName}
                        className="w-[120px] h-[120px] rounded-full object-cover bg-[var(--color-muted)]"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />
                    ) : null}
                    {/* Fallback initials avatar */}
                    <div
                      className={`${user.profilePic ? "hidden" : "flex"} w-[120px] h-[120px] rounded-full items-center justify-center text-white text-[40px] font-bold`}
                      style={{ background: "var(--color-primary)" }}
                    >
                      {user.fullName?.[0] ?? "?"}
                    </div>
                  </div>
                </div>

                {/* Name */}
                <h2 className="text-[28px] md:text-[32px] font-bold text-[var(--color-black)] mt-4 leading-tight">
                  {user.fullName}
                </h2>
                <p className="text-[14px] text-[var(--color-muted-text)] mt-1">
                  Customer Profile
                </p>

                {/* Stats */}
                <div className="flex items-center justify-center gap-8 mt-5">
                  <div className="text-center min-w-[70px]">
                    <h3 className="text-[20px] font-bold text-[var(--color-black)]">
                      {user.age ?? "—"}
                    </h3>
                    <p className="text-[12px] text-[var(--color-muted-text)]">
                      Age
                    </p>
                  </div>

                  <div className="w-px h-10 bg-[var(--color-border)]" />

                  <div className="text-center min-w-[70px]">
                    <h3 className="text-[16px] font-bold text-[var(--color-black)] capitalize">
                      {user.gender ?? "—"}
                    </h3>
                    <p className="text-[12px] text-[var(--color-muted-text)]">
                      Gender
                    </p>
                  </div>

                  <div className="w-px h-10 bg-[var(--color-border)]" />

                  <div className="text-center min-w-[70px]">
                    <h3 className="text-[20px] font-bold text-[var(--color-black)]">
                      #{user.id}
                    </h3>
                    <p className="text-[12px] text-[var(--color-muted-text)]">
                      User ID
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap justify-center gap-3 mt-5">
                  <div className="px-4 py-2 rounded-full bg-[var(--color-muted)] border border-[var(--color-border)] text-[12px] font-semibold text-[var(--color-black)]">
                    #USR-{String(user.id).padStart(5, "0")}
                  </div>
                  <div className="px-4 py-2 rounded-full bg-[var(--color-muted)] border border-[var(--color-border)] text-[12px] font-medium text-[var(--color-muted-text)]">
                    Core ID :{" "}
                    <span className="font-semibold text-[var(--color-black)]">
                      {user.coreUserId}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Personal Information */}
        <SectionTitle title="Personal Information" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <InfoCardSkeleton key={i} />
            ))
          ) : (
            <>
              <InfoCard
                icon={<User size={18} />}
                label="Full Name"
                value={user.fullName}
              />
              <InfoCard
                icon={<Mail size={18} />}
                label="Email Address"
                value={user.email}
              />
              <InfoCard
                icon={<Phone size={18} />}
                label="Phone Number"
                value={user.phone ? `+91 ${user.phone}` : "—"}
              />
              <InfoCard
                icon={<Cake size={18} />}
                label="Age"
                value={user.age ? `${user.age} Years` : "—"}
              />
              <InfoCard
                icon={<Users size={18} />}
                label="Gender"
                value={<span className="capitalize">{user.gender ?? "—"}</span>}
              />
            </>
          )}
        </div>

        {/* Account Information */}
        <SectionTitle title="Account Information" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <InfoCardSkeleton key={i} />
            ))
          ) : (
            <>
              <InfoCard
                icon={<BadgeInfo size={18} />}
                label="User ID"
                value={`#${user.id}`}
              />
              <InfoCard
                icon={<Link2 size={18} />}
                label="Core User ID"
                value={user.coreUserId}
              />
              <InfoCard
                icon={<CalendarDays size={18} />}
                label="Registered On"
                value={formatDate(user.createdOn)}
              />
            </>
          )}
        </div>
      </ContentWrapper>
    </div>
  );
};

export default CustomerDetails;
