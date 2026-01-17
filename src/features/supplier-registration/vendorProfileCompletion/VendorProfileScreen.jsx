import { useEffect, useState } from "react";
import { QueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Spinner from "@/components/ui/Spinner";

import VendorProfileHeader from "./components/VendorProfileHeader";
import DetailsCard from "./components/DetailsCard";
import ProfileProgressBar from "../vendorProfileCompletion/components/ProfileProgressBar";
import ConfirmDeleteModal from "../vendorProfileCompletion/components/ConfirmDeleteModal";

import { useProfileProgress } from "../hooks/useProfileProgress";
import {
  useVendorFinancialDeleteMutation,
  useVendorFinancialQuery,
  useVendorLicenseDeleteMutation,
  useVendorLicenseQuery,
  useVendorOperationsDeleteMutation,
  useVendorOperationsQuery,
  useVendorProductsDeleteMutation,
  useVendorProductsQuery,
  useVendorProfileQuery,
  useVendorSupportDeleteMutation,
  useVendorSupportQuery,
} from "../hooks/vendorQueryHooks";

import { vendorDeleteConfig } from "../config/vendorDeleteConfig";
import { vendorRoutes } from "../config/vendorRoutes";

import { useAuth } from "@/providers/AuthContext";
import ContentWrapper from "@/components/shared/ContentWrapper";
import {
  Building,
  Building2,
  Mail,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  UserCheck,
  Workflow,
} from "lucide-react";
import { colors } from "@mui/material";

export default function VendorProfileScreen() {
  const navigate = useNavigate();
  const queryClient = new QueryClient();

  const { userId, setVendorProfileId, vendorProfileId } = useAuth();

  const [deleteSection, setDeleteSection] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: profileData } = useVendorProfileQuery(userId);
  const { data: licenseData } = useVendorLicenseQuery(vendorProfileId);
  const { data: productsData } = useVendorProductsQuery(vendorProfileId);
  const { data: operationsData } = useVendorOperationsQuery(vendorProfileId);
  const { data: financialData } = useVendorFinancialQuery(vendorProfileId);
  const { data: supportData } = useVendorSupportQuery(vendorProfileId);

  const { mutateAsync: deleteLicenseApi } = useVendorLicenseDeleteMutation();
  const { mutateAsync: deleteProductsApi } = useVendorProductsDeleteMutation();
  const { mutateAsync: deleteOperationsApi } =
    useVendorOperationsDeleteMutation();
  const { mutateAsync: deleteFinancialApi } =
    useVendorFinancialDeleteMutation();
  const { mutateAsync: deleteSupportApi } = useVendorSupportDeleteMutation();

  const { progress, missingSections } = useProfileProgress({
    business: profileData,
    license: licenseData,
    products: productsData,
    operations: operationsData,
    financial: financialData,
    support: supportData,
  });

  useEffect(() => {
    if (profileData?.id) {
      setVendorProfileId(profileData.id);
    }
  }, [profileData, setVendorProfileId]);

  const deleteActions = {
    license: deleteLicenseApi,
    products: deleteProductsApi,
    operations: deleteOperationsApi,
    financial: deleteFinancialApi,
    support: deleteSupportApi,
  };

  const handleDelete = async (section) => {
    const config = vendorDeleteConfig[section];
    const api = deleteActions[section];

    queryClient.setQueryData([config.apiKey, vendorProfileId], null);
    await api(vendorProfileId);

    toast.success(config.success);
  };

  const confirmDelete = async () => {
    if (!deleteSection) return;

    try {
      setDeleting(true);
      await handleDelete(deleteSection);
      setDeleteSection(null);
    } finally {
      setDeleting(false);
    }
  };

  // if (!profileData) {
  //   return (
  //     <div className="flex justify-center py-20">
  //       <Spinner />
  //     </div>
  //   );
  // }

  return (
    <ContentWrapper topSpacing>
      <div className="mx-auto w-full max-w-6xl space-y-8">
        {/* ---------- HEADER ---------- */}
      {/* ---------- HEADER + PROGRESS ---------- */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
  
  {/* Left: Profile Header (Takes 1 column) */}
  <div className="lg:col-span-1 h-full">
    <VendorProfileHeader
      data={profileData}
      onEdit={() => navigate(vendorRoutes.business)}
    />
  </div>

  {/* Right: Progress (Takes 2 columns) */}
  <div className="lg:col-span-2 h-full">
    <ProfileProgressBar
      progress={progress}
      missingSections={missingSections}
      completedSections={[
        "Business",
        "License",
        "Products",
        "Operations",
        "Financial",
        "Support",
      ].filter((s) => !missingSections.includes(s.toLowerCase()))}
    />
  </div>
</div>

        {/* ---------- DETAILS ---------- */}
        <div className="space-y-6 ">
          <div className="">
            <DetailsCard
              heading="Business Details"
              items={[
                {
                  title: "Shop Name",
                  value: profileData?.shopName,
                  icon: <Workflow size={22} color="var(--color-white)"/>,
                },
                {
                  title: "Owner Name",
                  value: profileData?.ownerName,
                  icon: <UserCheck size={22} color="var(--color-white)" />,
                },
                {
                  title: "Primary Contact",
                  value: profileData?.contactNumberPrimary,
                  icon: <Phone size={22} color="var(--color-white)" />,
                },
                {
                  title: "Alternate Contact",
                  value: profileData?.contactNumberAlternate,
                  icon: <PhoneCall size={22} color="var(--color-white)" />,
                },
                {
                  title: "Email",
                  value: profileData?.email,
                  icon: <Mail size={22} color="var(--color-white)" />,
                },
                {
                  title: "State",
                  value: profileData?.state,
                  icon: <MapPin size={22} color="var(--color-white)" />,
                },
                {
                  title: "District",
                  value: profileData?.district,
                  icon: <Building size={22} color="var(--color-white)" />,
                },
                {
                  title: "Tehsil",
                  value: profileData?.tehsil,
                  icon: <Navigation size={22} color="var(--color-white)" />,
                },
                {
                  title: "Shop Address",
                  value: profileData?.village,
                  icon: <Building2 size={22} color="var(--color-white)" />,
                },
                {
                  title: "Pincode",
                  value: profileData?.pincode,
                  icon: <MapPin size={22} color="var(--color-white)" />,
                },
              ]}
              onEdit={() => navigate("/bussiness-screen")}
            />
          </div>

          <DetailsCard
            heading="License & Compliance"
            items={licenseData || []}
            onEdit={licenseData ? () => navigate("/license-screen") : undefined}
            onDelete={
              licenseData ? () => setDeleteSection("license") : undefined
            }
            onAdd={() => navigate("/license-screen")}
            emptyActionLabel="Add License Details"
          />

          <DetailsCard
            heading="Product Portfolio"
            items={productsData || []}
            onEdit={
              productsData ? () => navigate("/product-screen") : undefined
            }
            onDelete={
              productsData ? () => setDeleteSection("products") : undefined
            }
            onAdd={() => navigate("/product-screen")}
            emptyActionLabel="Add Products"
          />

          <DetailsCard
            heading="Operations"
            items={operationsData || []}
            onEdit={
              operationsData ? () => navigate("/operations-screen") : undefined
            }
            onDelete={
              operationsData ? () => setDeleteSection("operations") : undefined
            }
            onAdd={() => navigate("/operations-screen")}
            emptyActionLabel="Add Operational Details"
          />

          <DetailsCard
            heading="Financial Info"
            items={financialData || []}
            onEdit={
              financialData ? () => navigate("/finance-screen") : undefined
            }
            onDelete={
              financialData ? () => setDeleteSection("financial") : undefined
            }
            onAdd={() => navigate("/finance-screen")}
            emptyActionLabel="Add Financial Details"
          />

          <DetailsCard
            heading="Support Services"
            items={supportData || []}
            onEdit={supportData ? () => navigate("/support-screen") : undefined}
            onDelete={
              supportData ? () => setDeleteSection("support") : undefined
            }
            onAdd={() => navigate("/support-screen")}
            emptyActionLabel="Add Support Info"
          />
        </div>

        {/* ---------- DELETE MODAL ---------- */}
        <ConfirmDeleteModal
          visible={!!deleteSection}
          title="Confirm deletion"
          description="Are you sure you want to delete this information?"
          onCancel={() => setDeleteSection(null)}
          onConfirm={confirmDelete}
          loading={deleting}
        />
      </div>
    </ContentWrapper>
  );
}
