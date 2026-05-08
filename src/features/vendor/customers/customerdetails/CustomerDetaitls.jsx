import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    `, ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`
  );
};

const InfoRow = ({ icon, label, children }) => (
  <div className="flex items-center gap-3 py-[10px] border-b border-gray-50 last:border-b-0">
    <div className="w-[34px] h-[34px] rounded-[9px] bg-[#f1f5f1] flex items-center justify-center text-[15px] flex-shrink-0">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-[10.5px] text-gray-400 font-medium mb-[1px]">
        {label}
      </div>
      <div className="text-[13.5px] font-semibold text-[#1a1a1a]">
        {children}
      </div>
    </div>
  </div>
);

const SectionCard = ({ title, children }) => (
  <div className="bg-white rounded-2xl px-[18px] pt-[18px] pb-[6px] shadow-sm mb-[14px]">
    <div className="flex items-center gap-2 mb-3">
      <span className="text-[11.5px] font-bold text-[#2d6b06] uppercase tracking-widest">
        {title}
      </span>
      <div className="flex-1 h-[1.5px] bg-gradient-to-r from-gray-200 to-transparent" />
    </div>
    {children}
  </div>
);

const CustomerDetails = () => {
  const [isBlocked, setIsBlocked] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen  p-4 pb-10"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center shadow-sm text-base"
        >
          ←
        </button>
        <h1 className="text-[17px] font-semibold">Customer Details</h1>
      </div>

      {/* Hero Card */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-md mb-[14px]">
        <div className="h-[200px] bg-gradient-to-r from-[#2d6b06] to-[#4a9e0e]" />

        <div className="flex flex-col items-center  px-5 pb-5">
          <img
            src={user.profilePic}
            alt={user.fullName}
            className="w-[200px] h-[200px] rounded-full border-4 border-white shadow-md object-cover bg-gray-200"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
          {/* Fallback avatar */}
          <div
            className="w-[200px] h-[200px] rounded-full border-4 border-white shadow-md hidden items-center justify-center text-white text-2xl font-bold"
            style={{
              background: "linear-gradient(135deg,#c7611f,#e88b44)",
              marginTop: "-200px",
            }}
          >
            {user.fullName[0]}
          </div>

          <h2 className="text-[19px] font-bold mt-3">{user.fullName}</h2>
          <p className="text-[11px] text-gray-400 mt-[2px]">
            #USR-{String(user.id).padStart(5, "0")} &nbsp;·&nbsp; Core ID:{" "}
            {user.coreUserId}
          </p>

          {/* Block / Unblock Toggle */}
          <button
            onClick={() => setIsBlocked((p) => !p)}
            className="w-full flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-[10px] mt-4 hover:bg-gray-100 transition-all"
          >
            <span
              className={`w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-[17px] flex-shrink-0 ${isBlocked ? "bg-red-100" : "bg-green-100"}`}
            >
              {isBlocked ? "🔒" : "🔓"}
            </span>
            <span
              className={`text-[13.5px] font-semibold ${isBlocked ? "text-red-500" : "text-green-600"}`}
            >
              {isBlocked ? "User is Blocked" : "User is Active"}
            </span>
            <span
              className={`ml-auto text-[10.5px] font-bold px-3 py-[3px] rounded-full flex-shrink-0 ${isBlocked ? "bg-red-100 text-red-500" : "bg-green-100 text-green-600"}`}
            >
              {isBlocked ? "BLOCKED" : "ACTIVE"}
            </span>
          </button>
        </div>
      </div>

      {/* Personal Info */}
      <SectionCard title="Personal Info">
        <InfoRow icon="👤" label="Full Name">
          {user.fullName}
        </InfoRow>
        <InfoRow icon="📧" label="Email Address">
          {user.email}
        </InfoRow>
        <InfoRow icon="📱" label="Phone Number">
          +91 {user.phone}
        </InfoRow>
        <InfoRow icon="🎂" label="Age">
          {user.age} years
        </InfoRow>
        <InfoRow icon="⚧" label="Gender">
          <span className="inline-block px-[10px] py-[2px] rounded-full text-[11px] font-semibold bg-pink-100 text-pink-600 capitalize">
            {user.gender}
          </span>
        </InfoRow>
      </SectionCard>

      {/* Account Info */}
      <SectionCard title="Account Info">
        <InfoRow icon="🆔" label="User ID">
          #{user.id}
        </InfoRow>
        <InfoRow icon="🔗" label="Core User ID">
          {user.coreUserId}
        </InfoRow>
        <InfoRow icon="🗓️" label="Registered On">
          {formatDate(user.createdOn)}
        </InfoRow>
        <InfoRow icon="✅" label="Account Status">
          <span
            className={`inline-block px-[10px] py-[2px] rounded-full text-[11px] font-semibold ${isBlocked ? "bg-red-100 text-red-500" : "bg-green-100 text-green-600"}`}
          >
            {isBlocked ? "Blocked" : "Active"}
          </span>
        </InfoRow>
      </SectionCard>
    </div>
  );
};

export default CustomerDetails;
