import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  ShieldCheck,
  Lock,
  Unlock,
} from "lucide-react";

const user = {
  id: 37,
  coreUserId: 20125,
  fullName: "Sahil",
  email: "7780923675@handicraft.com",
  phone: "7780923675",
  age: 26,
  gender: "female",
  profilePic:
    "https://codestrixstorage.blob.core.windows.net/handicraftcontainer/supplier//37_27af2d71-ade0-4397-b816-d21d36fb07f3.jpg",
  createdOn: "2026-02-13T08:51:06.647",
};

const formatDate = (iso) => {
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

const CustomerDetails = () => {
  const [isBlocked, setIsBlocked] = useState(false);

  const navigate = useNavigate();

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
            <h1 className="text-[24px] md:text-[28px] font-bold text-[var(--color-black)] leading-tight">
              Customer Details
            </h1>

            <p className="text-[13px] md:text-[14px] text-[var(--color-muted-text)] mt-1">
              Customer profile information
            </p>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-[32px] overflow-hidden mb-8 shadow-sm pt-10">
          <div className="p-6 md:px-7">
            <div className="flex flex-col lg:flex-row lg:items-end gap-6">
              {/* Image */}
              <div className="-mt-14 relative">
                <div className="p-[4px] rounded-full bg-[var(--color-white)] shadow-md">
                  <img
                    src={user.profilePic}
                    alt={user.fullName}
                    className="w-[120px] h-[120px] rounded-full object-cover bg-[var(--color-muted)]"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />

                  {/* Fallback */}
                  <div
                    className="hidden w-[120px] h-[120px] rounded-full items-center justify-center text-white text-4xl font-bold"
                    style={{
                      background: "var(--color-primary)",
                    }}
                  >
                    {user.fullName[0]}
                  </div>
                </div>
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div>
                    <h2 className="text-[28px] md:text-[32px] font-bold text-[var(--color-black)] leading-tight">
                      {user.fullName}
                    </h2>

                    <div className="flex flex-wrap items-center gap-3 mt-3">
                      <div className="px-3 py-1.5 rounded-full bg-[var(--color-muted)] border border-[var(--color-border)] text-[12px] font-medium text-[var(--color-black)]">
                        #USR-{String(user.id).padStart(5, "0")}
                      </div>

                      <div className="px-3 py-1.5 rounded-full bg-[var(--color-muted)] border border-[var(--color-border)] text-[12px] font-medium text-[var(--color-muted-text)]">
                        Core ID : {user.coreUserId}
                      </div>
                    </div>
                  </div>

                  {/* Status Button */}
                  <button
                    onClick={() => setIsBlocked((p) => !p)}
                    className={`flex items-center gap-3 px-5 py-4 rounded-3xl border transition-all duration-300 shadow-sm hover:shadow-md ${
                      isBlocked
                        ? "border-red-200 bg-red-50"
                        : "border-[var(--color-primary)] bg-[var(--color-primary)]"
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                        isBlocked
                          ? "bg-red-100 text-red-600 border border-red-200"
                          : "bg-white/20 text-white border border-white/20"
                      }`}
                    >
                      {isBlocked ? (
                        <Lock size={18} />
                      ) : (
                        <Unlock size={18} />
                      )}
                    </div>

                    <div className="text-left">
                      <p
                        className={`text-[14px] font-semibold ${
                          isBlocked ? "text-red-600" : "text-white"
                        }`}
                      >
                        {isBlocked ? "Blocked User" : "Active User"}
                      </p>

                      <p
                        className={`text-[12px] mt-0.5 ${
                          isBlocked ? "text-red-500" : "text-white/80"
                        }`}
                      >
                        Tap to change status
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <SectionTitle title="Personal Information" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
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
            value={`+91 ${user.phone}`}
          />

          <InfoCard
            icon={<Cake size={18} />}
            label="Age"
            value={`${user.age} Years`}
          />

          <InfoCard
            icon={<Users size={18} />}
            label="Gender"
            value={<span className="capitalize">{user.gender}</span>}
          />
        </div>

        {/* Account Information */}
        <SectionTitle title="Account Information" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

          <InfoCard
            icon={<ShieldCheck size={18} />}
            label="Account Status"
            value={isBlocked ? "Blocked" : "Active"}
          />
        </div>
      </ContentWrapper>
    </div>
  );
};

export default CustomerDetails;