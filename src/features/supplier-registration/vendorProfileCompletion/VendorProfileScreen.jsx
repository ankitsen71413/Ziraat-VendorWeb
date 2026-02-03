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

  const { data: supportData } = useVendorSupportQuery(userId);
  const { mutateAsync: toggleStatus } = useToggleBankStatusMutation();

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
    <div className="mx-auto w-full max-w-6xl space-y-8">
      {/* ---------- HEADER ---------- */}
      {/* ---------- HEADER + PROGRESS ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* Left: Profile Header (Takes 1 column) */}
        <div className="lg:col-span-1 h-full">
          <VendorProfileHeader
            data={userProfileData}
            onEdit={() => navigate("/profile-screen")}
            onProfilePicUploaded={handleProfilePicUploaded}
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
      <div className="space-y-6  ">
        <div className="">
          <DetailsCard
            heading="Business Details"
            items={
              profileData
                ? [
                    {
                      title: "Shop Name",
                      value: profileData?.shopName,
                      icon: <Workflow size={22} color="var(--color-white)" />,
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
                  ]
                : []
            }
            onEdit={
              profileData ? () => navigate("/bussiness-screen") : undefined
            }
            onAdd={() => navigate("/bussiness-screen")}
          />
        </div>

        <DetailsCard
          heading="License & Compliance"
          items={
            licenseData
              ? [
                  {
                    title: "Licence Number",
                    value: maskValue(licenseData?.panNumber, 3),
                    icon: <Workflow size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Licence Start Date",
                    value: licenseData?.licenseStartDate.split("T")[0],
                    icon: <UserCheck size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Licenec Expiry Date",
                    value: licenseData?.licenseExpiryDate.split("T")[0],

                    icon: <Phone size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "GST Number",
                    value: maskValue(licenseData?.panNumber, 3),
                    icon: <PhoneCall size={22} color="var(--color-white)" />,
                  },

                  {
                    title: "PAN Number",
                    value: maskValue(licenseData?.panNumber, 3),
                    icon: <Mail size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "License File",
                    value: licenseData?.licenseCopyUrl ? (
                      <a
                        href={licenseData.licenseCopyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View License
                      </a>
                    ) : (
                      "NA"
                    ),
                    icon: <Mail size={22} color="var(--color-white)" />,
                  },
                ]
              : []
          }
          onEdit={licenseData ? () => navigate("/license-screen") : undefined}
          onDelete={licenseData ? () => setDeleteSection("license") : undefined}
          onAdd={() => navigate("/license-screen")}
          emptyActionLabel="Add License Details"
        />

        <DetailsCard
          heading="Product Portfolio"
          items={
            productsData
              ? [
                  {
                    title: "Storage Capacity",
                    value: productsData?.storageCapacityValue
                      ? `${productsData?.storageCapacityValue} / Liter`
                      : "NA",
                    icon: <Container size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Product Categories",
                    value: productsData?.inputTypes?.length
                      ? productsData?.inputTypes
                          .map((i) => i.inputType)
                          .join(", ")
                      : "NA",
                    icon: <Layers size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Authorized Brands",
                    value: productsData?.majorBrands?.length
                      ? productsData?.majorBrands
                          .map((b) => b.brandName)
                          .join(", ")
                      : "NA",
                    icon: <BadgeCheck size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Other Products",
                    value: productsData?.customInputs?.length
                      ? productsData?.customInputs
                          .map((c) => c.productName)
                          .join(", ")
                      : "NA",
                    icon: <Boxes size={22} color="var(--color-white)" />,
                  },
                ]
              : []
          }
          onEdit={productsData ? () => navigate("/product-screen") : undefined}
          onDelete={
            productsData ? () => setDeleteSection("products") : undefined
          }
          onAdd={() => navigate("/product-screen")}
          emptyActionLabel="Add Products"
        />

        <DetailsCard
          heading="Operations"
          items={
            operationsData
              ? [
                  {
                    title: "Average Monthly Sales",
                    value: operationsData?.avgMonthlySalesVolume || "NA",
                    icon: <TrendingUp size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Years in Business",
                    value: operationsData?.yearsInBusiness || "NA",
                    icon: (
                      <CalendarClock size={22} color="var(--color-white)" />
                    ),
                  },
                  {
                    title: "Company Tie-ups",
                    value: operationsData?.companyTieups?.length
                      ? operationsData?.companyTieups
                          .map((i) => i.name)
                          .join(", ")
                      : "NA",
                    icon: (
                      <HeartHandshake size={22} color="var(--color-white)" />
                    ),
                  },
                  {
                    title: "Service Areas",
                    value: operationsData?.serviceAreas?.length
                      ? operationsData?.serviceAreas
                          .map((b) => b.placeName)
                          .join(", ")
                      : "NA",
                    icon: <MapPinIcon size={22} color="var(--color-white)" />,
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
          emptyActionLabel="Add Operational Details"
        />

        <DetailsCard
          heading="Financial Information"
          items={
            financialData
              ? [
                  {
                    title: "UPI / Digital Payments",
                    value: statusValue(
                      financialData?.upiAvailable,
                      "Available",
                      "Not Available",
                    ),
                    icon: <Smartphone size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Credit Facility to Farmers",
                    value: statusValue(
                      financialData?.creditFacility,
                      "Available",
                      "Not Available",
                    ),
                    icon: <Coins size={22} color="var(--color-white)" />,
                  },

                  {
                    title: "Selling at Ziraat",
                    icon: <Store size={22} color="var(--color-white)" />,
                    value: statusValue(
                      financialData?.sellingViaZiraat,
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
          emptyActionLabel="Add Financial Details"
        />

        {financialData?.sellingViaZiraat && (
          <TableDetailsCard
            heading="Account Information"
            hasData={financialData?.bankDetails?.length > 0}
            count={financialData?.bankDetails?.length || 0}
            onAdd={() => {
              setSelectedBankToEdit(null); // Clear data for ADD mode
              setIsBankModalOpen(true);
            }}
          >
            {financialData?.bankDetails?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  {/* ... thead ... */}
                  <tbody className="divide-y divide-gray-100">
                    {financialData.bankDetails.map((bank, i) => (
                      <BankTableRow
                        key={bank.id}
                        index={i}
                        bank={bank}
                        control={control}
                        totalAccounts={financialData.bankDetails.length} // 👈 REQUIRED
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
            ) : (
              <div className="p-8 text-center text-gray-500">
                <p>No bank accounts added yet.</p>
              </div>
            )}
          </TableDetailsCard>
        )}

        {/* 3. Pass data to the Screen */}
        {isBankModalOpen && (
          <TableModal
            title={
              selectedBankToEdit ? "Update Bank Account" : "Add Bank Account"
            }
            onClose={() => setIsBankModalOpen(false)}
          >
            <BankAccountScreen
              onClose={() => setIsBankModalOpen(false)}
              initialData={selectedBankToEdit} // <--- Passed to child
            />
          </TableModal>
        )}

        {/* ✅ 6. MODAL: DELETE BANK ACCOUNT */}
        <ConfirmDeleteModal
          visible={!!bankToDelete}
          title="Delete Bank Account"
          description="Are you sure you want to delete this bank account? This action cannot be undone."
          confirmText="Delete Account"
          cancelText="Cancel"
          onConfirm={confirmBankDeletion}
          onCancel={() => setBankToDelete(null)}
          loading={isDeletingBank}
        />

        <DetailsCard
          heading="Support Services"
          items={
            supportData
              ? [
                  {
                    title: "After-Sales Support",
                    value: supportData?.afterSalesService || "NA",
                    icon: <Headphones size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Delivery Coverage",
                    value: supportData?.deliveryRange || "NA",
                    icon: <Truck size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Field Staff Count",
                    value: supportData?.fieldStaffCount || "NA",
                    icon: <Users size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Advisory Support",
                    value: supportData?.advisorySupport ? "Yes" : "No",
                    icon: (
                      <MessageCircle size={22} color="var(--color-white)" />
                    ),
                  },
                  {
                    title: "Delivery Vehicle Available",
                    value: supportData?.vehicleAvailable ? "Yes" : "No",
                    icon: <Car size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Computer System Available",
                    value: supportData?.computerAvailable ? "Yes" : "No",
                    icon: <Monitor size={22} color="var(--color-white)" />,
                  },
                ]
              : []
          }
          onEdit={supportData ? () => navigate("/support-screen") : undefined}
          onDelete={supportData ? () => setDeleteSection("support") : undefined}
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
    // </ContentWrapper>
  );
}
