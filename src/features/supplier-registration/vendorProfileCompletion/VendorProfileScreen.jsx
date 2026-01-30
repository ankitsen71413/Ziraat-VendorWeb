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
  useBankAccountDeleteMutation,
  useProfileQuery,
  useToggleBankStatusMutation,
  useUpdateProfileMutation,
  useVendorFinancialDeleteMutation,
  useVendorFinancialMutation,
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

import { useAuth } from "@/providers/AuthContext";
import ContentWrapper from "@/components/shared/ContentWrapper";
import {
  BadgeCheck,
  Boxes,
  Building,
  Building2,
  CalendarClock,
  Car,
  CheckCircle,
  Coins,
  Container,
  Headphones,
  HeartHandshake,
  Layers,
  Mail,
  MapPin,
  MapPinIcon,
  MessageCircle,
  Monitor,
  Navigation,
  Phone,
  PhoneCall,
  Smartphone,
  Store,
  TrendingUp,
  Truck,
  UserCheck,
  Users,
  Workflow,
  XCircle,
} from "lucide-react";

import { maskValue } from "../maskValue";
import { useZodForm } from "../hooks/useZodForm";
import TableDetailsCard from "./table/TableDetailsCard";
import TableModal from "./table/TableModal";
import BankTableRow from "./table/TableRow";
import BankAccountScreen from "../screens/BankAccountScreen";

export default function VendorProfileScreen() {
  const form = useZodForm("");

  const {
    setValue,
    handleSubmit,
    formState: { errors },
    control,
  } = form;

  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [selectedBankToEdit, setSelectedBankToEdit] = useState(null);

  const [bankToDelete, setBankToDelete] = useState(null);

  const navigate = useNavigate();
  const queryClient = new QueryClient();

  const { userId, setVendorProfileId } = useAuth();

  console.log(userId, "userID");

  const [deleteSection, setDeleteSection] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: userProfileData } = useProfileQuery(userId);

  // console.log(userProfileData,"profile data in vendor screen");

  // const { mutateAsync: updateUserProfile, isPending } =
  //   useUpdateProfileMutation();

  const handleProfilePicUploaded = async (fileUrl) => {
    if (!userProfileData) {
      throw new Error("User profile data not loaded");
    }
  };

  const { data: profileData } = useVendorProfileQuery(userId);

  const { data: licenseData } = useVendorLicenseQuery(userId);

  const { data: productsData } = useVendorProductsQuery(userId);

  const { data: operationsData } = useVendorOperationsQuery(userId);

  const { data: financialData } = useVendorFinancialQuery(userId);

  // console.log(financialData, "financialData in vendor profile screen");

  const { mutateAsync: toggleStatus } = useToggleBankStatusMutation();

  const { data: supportData } = useVendorSupportQuery(userId);

  const { mutateAsync: deleteLicenseApi } = useVendorLicenseDeleteMutation();

  const { mutateAsync: deleteProductsApi } = useVendorProductsDeleteMutation();

  const { mutateAsync: deleteOperationsApi } =
    useVendorOperationsDeleteMutation();

  const { mutateAsync: deleteFinancialApi } =
    useVendorFinancialDeleteMutation();

  const { mutateAsync: deleteSupportApi } = useVendorSupportDeleteMutation();

  const { mutateAsync: deleteBankAccount, isPending: isDeletingBank } =
    useBankAccountDeleteMutation();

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
      profileData.id;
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

    queryClient.setQueryData([config.apiKey, userId], null);
    await api(userId);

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

  // --- API MUTATIONS ---

  const handleEditBank = (bankData) => {
    setSelectedBankToEdit(bankData); // Save data to state
    setIsBankModalOpen(true); // Open Modal
  };

  const handleToggleBankStatus = async (bankDetailsId, newValue) => {
    const banks = financialData.bankDetails;

    // console.log("Toggle attempt:", { bankDetailsId, newValue });

    if (newValue === false) {
      toast.info("Please activate a different account to switch.");

      // Revert this toggle back ON immediately
      const bankIndex = banks.findIndex((b) => b.id === bankDetailsId);
      if (bankIndex !== -1) {
        setValue(`bankDetails.${bankIndex}.isActive`, true);
      }

      return;
    }

    try {
      // OPTIMISTIC UI UPDATE
      banks.forEach((bank, index) => {
        setValue(`bankDetails.${index}.isActive`, bank.id === bankDetailsId);
      });

      await toggleStatus({
        id: financialData.id,
        bankDetailsId,
        isActive: true,
      });

      const activeBank = banks.find((b) => b.id === bankDetailsId);

      toast.success(
        `Account ${maskValue(activeBank.accountNumber, 3)} is now active`,
      );
    } catch (error) {
      console.error("Toggle failed", error);
      toast.error("Failed to update account status");
    }
  };

  useEffect(() => {
    if (!financialData?.bankDetails?.length) return;

    const banks = financialData.bankDetails;

    // Find active account from backend
    const activeIndex = banks.findIndex((b) => b.isActive === true);

    // If backend sent NO active account → fallback to first
    const finalActiveIndex = activeIndex !== -1 ? activeIndex : 0;

    console.log("Syncing toggles. Active index:", finalActiveIndex);

    banks.forEach((bank, index) => {
      setValue(`bankDetails.${index}.isActive`, index === finalActiveIndex, {
        shouldDirty: false,
        shouldTouch: false,
      });
    });
  }, [financialData, setValue]);

  const confirmBankDeletion = async () => {
    if (!financialData?.id || !bankToDelete) return;

    try {
      await deleteBankAccount({
        id: financialData.id,
        bankDetailsId: bankToDelete,
      });
    } catch (error) {
    } finally {
      setBankToDelete(null); // Close modal
    }
  };

  const onClickDeleteIcon = (bankDetailsId) => {
    setBankToDelete(bankDetailsId);
  };

  const handleDeleteBank = async (bankDetailsId) => {
    if (!financialData?.id) return;

    if (window.confirm("Are you sure you want to delete this account?")) {
      try {
        await deleteBankAccount({
          id: financialData.id, // Parent ID
          bankDetailsId: bankDetailsId, // Child ID
        });
        // Success toast is handled in the hook
      } catch (error) {
        // Error toast is handled in the hook
      }
    }
  };

  const handleAddBank = () => {
    setSelectedBankToEdit(null); // Clear data for new entry
    setIsBankModalOpen(true);
  };

  const statusValue = (value, enabledText, disabledText) => (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-800">
        {value ? enabledText : disabledText}
      </span>
      {value ? (
        <CheckCircle size={18} className="text-green-600" />
      ) : (
        <XCircle size={18} className="text-red-500" />
      )}
    </div>
  );

  return (
    // <ContentWrapper >
    <div className="mx-auto w-full max-w-7xl space-y-6 sm:space-y-8">
      {/* ---------- HEADER + PROGRESS ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
        <div className="lg:col-span-1">
          <VendorProfileHeader
            data={userProfileData}
            onEdit={() => navigate("/profile-screen")}
            onProfilePicUploaded={handleProfilePicUploaded}
          />
        </div>

        <div className="lg:col-span-2">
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

      {/* ---------- DETAILS GRID ---------- */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
        {/* BUSINESS */}
        <DetailsCard
          heading="Business Details"
          items={
            profileData
              ? [
                  { title: "Shop Name", value: profileData?.shopName },
                  { title: "Owner Name", value: profileData?.ownerName },
                  {
                    title: "Primary Contact",
                    value: profileData?.contactNumberPrimary,
                  },
                  {
                    title: "Alternate Contact",
                    value: profileData?.contactNumberAlternate,
                  },
                  { title: "Email", value: profileData?.email },
                  { title: "State", value: profileData?.state },
                  { title: "District", value: profileData?.district },
                  { title: "Tehsil", value: profileData?.tehsil },
                  { title: "Shop Address", value: profileData?.village },
                  { title: "Pincode", value: profileData?.pincode },
                ]
              : []
          }
          onEdit={profileData ? () => navigate("/bussiness-screen") : undefined}
          onAdd={() => navigate("/bussiness-screen")}
        />

        {/* LICENSE */}
        <DetailsCard
          heading="License & Compliance"
          items={
            licenseData
              ? [
                  {
                    title: "Licence Number",
                    value: maskValue(licenseData.panNumber, 3),
                  },
                  {
                    title: "Start Date",
                    value: licenseData.licenseStartDate.split("T")[0],
                  },
                  {
                    title: "Expiry Date",
                    value: licenseData.licenseExpiryDate.split("T")[0],
                  },
                  {
                    title: "GST Number",
                    value: maskValue(licenseData.panNumber, 3),
                  },
                  {
                    title: "PAN Number",
                    value: maskValue(licenseData.panNumber, 3),
                  },
                  {
                    title: "License File",
                    value: licenseData.licenseCopyUrl ? (
                      <a
                        href={licenseData.licenseCopyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline truncate max-w-[180px] inline-block"
                      >
                        View License
                      </a>
                    ) : (
                      "NA"
                    ),
                  },
                ]
              : []
          }
          onEdit={licenseData ? () => navigate("/license-screen") : undefined}
          onDelete={licenseData ? () => setDeleteSection("license") : undefined}
          onAdd={() => navigate("/license-screen")}
        />

        {/* PRODUCTS */}
        <DetailsCard
          heading="Product Portfolio"
          items={
            productsData
              ? [
                  {
                    title: "Storage Capacity",
                    value: productsData.storageCapacityValue
                      ? `${productsData.storageCapacityValue} Liter`
                      : "NA",
                  },
                  {
                    title: "Categories",
                    value:
                      productsData.inputTypes
                        ?.map((i) => i.inputType)
                        .join(", ") || "NA",
                  },
                  {
                    title: "Authorized Brands",
                    value:
                      productsData.majorBrands
                        ?.map((b) => b.brandName)
                        .join(", ") || "NA",
                  },
                  {
                    title: "Other Products",
                    value:
                      productsData.customInputs
                        ?.map((c) => c.productName)
                        .join(", ") || "NA",
                  },
                ]
              : []
          }
          onEdit={productsData ? () => navigate("/product-screen") : undefined}
          onDelete={
            productsData ? () => setDeleteSection("products") : undefined
          }
          onAdd={() => navigate("/product-screen")}
        />

        {/* OPERATIONS */}
        <DetailsCard
          heading="Operations"
          items={
            operationsData
              ? [
                  {
                    title: "Monthly Sales",
                    value: operationsData.avgMonthlySalesVolume || "NA",
                  },
                  {
                    title: "Years in Business",
                    value: operationsData.yearsInBusiness || "NA",
                  },
                  {
                    title: "Company Tie-ups",
                    value:
                      operationsData.companyTieups
                        ?.map((i) => i.name)
                        .join(", ") || "NA",
                  },
                  {
                    title: "Service Areas",
                    value:
                      operationsData.serviceAreas
                        ?.map((a) => a.placeName)
                        .join(", ") || "NA",
                  },
                ]
              : []
          }
          onEdit={
            operationsData ? () => navigate("/operations-screen") : undefined
          }
          onDelete={
            operationsData ? () => setDeleteSection("operations") : undefined
          }
          onAdd={() => navigate("/operations-screen")}
        />

        {/* FINANCIAL */}
        <DetailsCard
          heading="Financial Information"
          items={
            financialData
              ? [
                  {
                    title: "UPI Payments",
                    value: statusValue(
                      financialData.upiAvailable,
                      "Available",
                      "Not Available",
                    ),
                  },
                  {
                    title: "Credit Facility",
                    value: statusValue(
                      financialData.creditFacility,
                      "Available",
                      "Not Available",
                    ),
                  },
                  {
                    title: "Selling via Ziraat",
                    value: statusValue(
                      financialData.sellingViaZiraat,
                      "Active",
                      "Not Active",
                    ),
                  },
                ]
              : []
          }
          onEdit={financialData ? () => navigate("/finance-screen") : undefined}
          onDelete={
            financialData ? () => setDeleteSection("financial") : undefined
          }
          onAdd={() => navigate("/finance-screen")}
        />

        {/* BANK TABLE – FULL WIDTH */}
        {financialData?.sellingViaZiraat && (
          <div className="xl:col-span-2">
            <TableDetailsCard
              heading="Account Information"
              hasData={financialData.bankDetails?.length > 0}
              count={financialData.bankDetails?.length || 0}
              onAdd={() => {
                setSelectedBankToEdit(null);
                setIsBankModalOpen(true);
              }}
            >
              <div className="overflow-x-auto">
                <table className="min-w-[720px] w-full text-sm sm:text-base border-collapse">
                  <tbody className="divide-y divide-gray-100">
                    {financialData.bankDetails.map((bank, i) => (
                      <BankTableRow
                        key={bank.id}
                        index={i}
                        bank={bank}
                        totalAccounts={financialData.bankDetails.length}
                        handleToggleChange={(val) =>
                          handleToggleBankStatus(bank.id, val)
                        }
                        onEdit={() => handleEditBank(bank)}
                        onDelete={() => onClickDeleteIcon(bank.id)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </TableDetailsCard>
          </div>
        )}

        {/* SUPPORT */}
        <DetailsCard
          heading="Support Services"
          items={
            supportData
              ? [
                  {
                    title: "After Sales Support",
                    value: supportData.afterSalesService || "NA",
                  },
                  {
                    title: "Delivery Coverage",
                    value: supportData.deliveryRange || "NA",
                  },
                  {
                    title: "Field Staff",
                    value: supportData.fieldStaffCount || "NA",
                  },
                  {
                    title: "Advisory Support",
                    value: supportData.advisorySupport ? "Yes" : "No",
                  },
                  {
                    title: "Vehicle Available",
                    value: supportData.vehicleAvailable ? "Yes" : "No",
                  },
                  {
                    title: "Computer System",
                    value: supportData.computerAvailable ? "Yes" : "No",
                  },
                ]
              : []
          }
          onEdit={supportData ? () => navigate("/support-screen") : undefined}
          onDelete={supportData ? () => setDeleteSection("support") : undefined}
          onAdd={() => navigate("/support-screen")}
        />
      </div>

      {/* ---------- MODALS ---------- */}
      {isBankModalOpen && (
        <TableModal
          title={
            selectedBankToEdit ? "Update Bank Account" : "Add Bank Account"
          }
          onClose={() => setIsBankModalOpen(false)}
        >
          <div className="max-h-[85vh] overflow-y-auto">
            <BankAccountScreen
              onClose={() => setIsBankModalOpen(false)}
              initialData={selectedBankToEdit}
            />
          </div>
        </TableModal>
      )}

      <ConfirmDeleteModal
        visible={!!bankToDelete}
        title="Delete Bank Account"
        description="Are you sure you want to delete this bank account?"
        onConfirm={confirmBankDeletion}
        onCancel={() => setBankToDelete(null)}
        loading={isDeletingBank}
      />

      <ConfirmDeleteModal
        visible={!!deleteSection}
        title="Confirm deletion"
        description="Are you sure you want to delete this information?"
        onCancel={() => setDeleteSection(null)}
        onConfirm={confirmDelete}
        loading={deleting}
      />
    </div>

    // </ContentWrapper>
  );
}
