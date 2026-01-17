import React, { useMemo } from "react";
import { MapPin, Settings, BadgeCheck, Boxes, FileText, HelpCircle, BadgeCheckIcon } from "lucide-react";
import { Link } from "react-router-dom";

import ProfileSidebar from "@/components/shared/profileComponents/ProfileSidebar";
import AddressDetails from "@/components/shared/profileComponents/AddressCard";
import ProfessionDetails from "@/components/shared/profileComponents/ProfessionalDetailsCard";
import SectionTitle from "@/components/shared/SectionTitle";
import EducationDetailsCard from "@/components/shared/profileComponents/EducationDetailsCard";
import ImageBanner from "@/components/shared/profileComponents/ImageComponent";

import {
  supplierInfo,
  supplierAddress,
  farmerLicenceDetails,
  productPortfolio,
  operationalDetails,
  supportAndServices,
} from "./DummyData";

import SupplierProgressBar from "../../../components/shared/SupplierProgressBar";

// --- Field-based section completion ---
const countFieldsInSection = (section, keyToCheck = "value") => {
  if (!section) return { filled: 0, total: 0 };

  if (Array.isArray(section)) {
    let filled = 0;
    section.forEach(item => {
      if (typeof item === "object" && keyToCheck in item) {
        if (item[keyToCheck] !== "" && item[keyToCheck] !== null && item[keyToCheck] !== undefined) filled += 1;
      }
    });
    return { filled, total: section.length };
  }

  if (typeof section === "object") {
    let filled = 0, total = 0;
    Object.values(section).forEach(value => {
      const counts = countFieldsInSection(value, keyToCheck);
      filled += counts.filled;
      total += counts.total;
    });
    return { filled, total };
  }

  return section !== "" && section !== null && section !== undefined ? { filled: 1, total: 1 } : { filled: 0, total: 1 };
};

const SupplierProfilePage = () => {

  const sections = [
    { data: supplierInfo.details, key: "subtitle" },
    { data: supplierAddress, key: "value" },
    { data: farmerLicenceDetails, key: "value" },
    { data: productPortfolio, key: "value" },
    { data: operationalDetails, key: "subtitle" },
    { data: supportAndServices, key: "title" },
  ];

  
  const { filled, total } = useMemo(() => {
    let totalFilled = 0, totalFields = 0;
    sections.forEach(section => {
      const counts = countFieldsInSection(section.data, section.key);
      totalFilled += counts.filled;
      totalFields += counts.total;
    });
    return { filled: totalFilled, total: totalFields };
  }, []);

  const percent = total ? Math.round((filled / total) * 100) : 0;

  return (
    <div className="lg:pt-36 lg:p-8 flex items-center justify-center font-sans">
      <div className="lg:rounded-sm lg:shadow-sm w-full max-w-6xl overflow-hidden bg-[var(--color-white)]">

        {/* Header */}
        <div className="w-full border-b border-[var(--color-gray)] px-1 py-4 bg-[var(--color-white)]">
          <div className="flex justify-between items-center">
            <SectionTitle title="Supplier Profile" className="lg:font-bold lg:text-2xl" />
            <div className="flex items-center space-x-4">
              {percent < 100 && (
                <Link
                  to={"/supplier-profile-completion"}
                  className="px-2 py-2 text-sm font-medium text-white bg-[var(--color-secondary)] rounded-sm hover:bg-[var(--color-secondary-hover)] transition-colors"
                >
                  Complete Your Profile
                </Link>
              )}
              <div className="p-2 border rounded-full cursor-pointer hover:bg-[var(--color-gray)]" title="Settings">
                <Settings className="w-5 h-5 text-[var(--color-black)]" />
              </div>
            </div>
          </div>
          <div className="mt-4">
            <SupplierProgressBar percent={percent} />
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid md:grid-cols-[280px_1fr]">

          {/* Sidebar */}
          <div className="flex flex-col mt-0 lg:mt-8 md:mt-2">
            <ImageBanner
              imageSrc="assets/images/supplierPro.png"
              altText="Farmer field background"
              logoSrc="https://placehold.co/24x24/ffffff/000000?text=I"
              height="h-[310px]"
            />
            <ProfileSidebar userData={supplierInfo} icon={BadgeCheckIcon} />
          </div>

          {/* Right Content */}
          <div className="p-2 lg:p-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8">

              {/* Left Column */}
              <div className="space-y-8">
                <AddressDetails title="Address Details" icon={MapPin} addressData={supplierAddress} />
                <AddressDetails title="Licence Details" icon={BadgeCheck} addressData={farmerLicenceDetails} />
                <EducationDetailsCard icon={Boxes} title="Product Portfolio" educationData={productPortfolio} />
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                <ProfessionDetails icon={FileText} title="Operational Details" professionData={operationalDetails} />
                <ProfessionDetails icon={HelpCircle} title="Support & Services" professionData={supportAndServices} />
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SupplierProfilePage;
