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
  FileText,
  Headphones,
  HeartHandshake,
  Layers,
  Mail,
  MapPin,
  MapPinIcon,
  MessageCircle,
  Monitor,
  Navigation,
  Paperclip,
  Pencil,
  Phone,
  PhoneCall,
  Smartphone,
  Store,
  Trash2,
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

  // console.log(userId, "userID");

  const [deleteSection, setDeleteSection] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // const { data: userProfileData } = useProfileQuery(userId);

  const handleProfilePicUploaded = async (fileUrl) => {
    if (!userProfileData) {
      throw new Error("User profile data not loaded");
    }
  };



  // ✅ KEEP THESE ABOVE return()

const formatLicenseType = (type) => {
  switch (type) {
    case "PESTICIDE":
      return "Pesticide Licence";
    case "FERTILIZER":
      return "Fertilizer Licence";
    case "TRADE":
      return "Trade Licence";
    default:
      return type;
  }
};

const formatDocType = (type) => {
  switch (type) {
    case "PRINCIPAL_AUTHORIZATION":
      return "Principal Authorization";
    case "EDUCATION_CERTIFICATE":
      return "Education Certificate";
    case "AFFIDAVIT":
      return "Affidavit";
    case "SITE_PLAN":
      return "Site Plan";
    default:
      return type;
  }
};

const formatDate = (date) => {
  return date ? date.split("T")[0] : "N/A";
};

const isExpired = (date) => {
  return new Date(date) < new Date();
};
  // const { data: profileData } = useVendorProfileQuery(userId);

  // console.log(profileData, "profileData in vendor profile screen");

  // const { data: licenseData } = useVendorLicenseQuery(userId);

  // console.log(licenseData, "licenseData in vendor profile screen");

  // const { data: productsData } = useVendorProductsQuery(userId);

  // const { data: operationsData } = useVendorOperationsQuery(userId);

  // const { data: financialData } = useVendorFinancialQuery(userId);

  // console.log(financialData, "financialData in vendor profile screen");

  const { mutateAsync: toggleStatus } = useToggleBankStatusMutation();

  // const { data: supportData } = useVendorSupportQuery(userId);

  const { mutateAsync: deleteLicenseApi } = useVendorLicenseDeleteMutation();

  const { mutateAsync: deleteProductsApi } = useVendorProductsDeleteMutation();

  const { mutateAsync: deleteOperationsApi } =
    useVendorOperationsDeleteMutation();

  const { mutateAsync: deleteFinancialApi } =
    useVendorFinancialDeleteMutation();

  const { mutateAsync: deleteSupportApi } = useVendorSupportDeleteMutation();

  const { mutateAsync: deleteBankAccount, isPending: isDeletingBank } =
    useBankAccountDeleteMutation();
  const { data: userProfileData, isLoading: userLoading } =
    useProfileQuery(userId);

  const { data: profileData, isLoading: profileLoading } =
    useVendorProfileQuery(userId);

  const { data: licenseData, isLoading: licenseLoading } =
    useVendorLicenseQuery(userId);

    console.log(userId,"userID");
    //  console.log(licenseData.id,"id.....");
     

  console.log(licenseData, "license data...");

  const { data: productsData, isLoading: productsLoading } =
    useVendorProductsQuery(userId);

  const { data: operationsData, isLoading: operationsLoading } =
    useVendorOperationsQuery(userId);

  const { data: financialData, isLoading: financialLoading } =
    useVendorFinancialQuery(userId);

  const { data: supportData, isLoading: supportLoading } =
    useVendorSupportQuery(userId);

  const { progress, missingSections } = useProfileProgress({
    business: profileData,
    licence: licenseData,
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

    if (newValue === false) {
      toast.info("Please activate a different account to switch.");

      const bankIndex = banks.findIndex((b) => b.id === bankDetailsId);
      if (bankIndex !== -1) {
        setValue(`bankDetails.${bankIndex}.isActive`, true);
      }

      return;
    }

    try {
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

    const activeIndex = banks.findIndex((b) => b.isActive === true);

    const finalActiveIndex = activeIndex !== -1 ? activeIndex : 0;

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

  const isProfileLoading =
    userLoading ||
    profileLoading ||
    licenseLoading ||
    productsLoading ||
    operationsLoading ||
    financialLoading ||
    supportLoading;
  if (isProfileLoading) {
    return (
      <ContentWrapper>
        <div className="flex justify-center items-center min-h-[60vh]">
          <Spinner />
        </div>
      </ContentWrapper>
    );
  }

  return (
    <ContentWrapper>
      <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:mt-10">
        <div className="w-full lg:w-1/3 flex">
          <VendorProfileHeader
            data={userProfileData}
            onEdit={() => navigate("/profile-screen")}
            onProfilePicUploaded={handleProfilePicUploaded}
          />
        </div>

        <div className="w-full lg:w-2/3 flex">
          <ProfileProgressBar
            progress={progress}
            missingSections={missingSections}
            completedSections={[
              "Business",
              "Licence",
              "Products",
              "Operations",
              "Financial",
              "Support",
            ].filter((s) => !missingSections.includes(s.toLowerCase()))}
          />
        </div>
      </div>

      {/* business section */}
      <div className="cs-card my-10">
        <DetailsCard
          heading="Business Details"
          items={
            profileData
              ? [
                  {
                    title: "FIRM/Shop Name",
                    value: profileData?.shopName,
                    icon: <Workflow size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Business Owner Name",
                    value: profileData?.ownerName,
                    icon: <UserCheck size={16} color="var(--color-white)" />,
                  },
                  // {
                  //   title: "Primary Contact",
                  //   value: userProfileData?.phone,
                  //   icon: <Phone size={16} color="var(--color-white)" />,
                  // },
                  {
                    title: "Alternate Contact",
                    value: profileData?.contactNumberAlternate || "N/A",
                    icon: <PhoneCall size={16} color="var(--color-white)" />,
                  },
                  // {
                  //   title: "Business Email",
                  //   value: profileData?.email || "N/A",
                  //   icon: <Mail size={16} color="var(--color-white)" />,
                  // },
                  {
                    title: "State/UT",
                    value: profileData?.state,
                    icon: <MapPin size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "District",
                    value: profileData?.district,
                    icon: <Building size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Tehsil",
                    value: profileData?.tehsil,
                    icon: <Navigation size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "FIRM/Shop Address",
                    value: profileData?.village,
                    icon: <Building2 size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Pincode",
                    value: profileData?.pincode,
                    icon: <MapPin size={16} color="var(--color-white)" />,
                  },
                ]
              : []
          }
          onEdit={
            profileData ? () => navigate("/editBussiness-screen") : undefined
          }
          onAdd={() => navigate("/bussiness-screen")}
        />
      </div>
      {/* <div className="cs-card my-7">
        <DetailsCard
          heading="Business Location"
          items={
            profileData
              ? [
                  {
                    title: "State",
                    value: profileData?.state,
                    icon: <MapPin size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "District",
                    value: profileData?.district,
                    icon: <Building size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Tehsil",
                    value: profileData?.tehsil,
                    icon: <Navigation size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "FIRM/Shop Address",
                    value: profileData?.village,
                    icon: <Building2 size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Pincode",
                    value: profileData?.pincode,
                    icon: <MapPin size={16} color="var(--color-white)" />,
                  },
                ]
              : []
          }
          // onEdit={
          //   profileData ? () => navigate("/editBussiness-screen") : undefined
          // }
          // onAdd={() => navigate("/bussiness-screen")}
        />
      </div> */}

<div className="bg-white rounded-2xl shadow-sm border border-gray-200 my-10">
  <TableDetailsCard
    heading="Licence & Compliance"
    hasData={licenseData?.licenses?.length > 0}
    count={licenseData?.licenses?.length || 0}
    onAdd={() => navigate("/license-screen")}
  >
    {licenseData?.licenses?.length > 0 ? (
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-y-2">
          
          {/* HEADER */}
          <thead>
            <tr className="text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-3 text-left">Type</th>
              <th className="px-6 py-3 text-left">Number</th>
              <th className="px-6 py-3 text-left">Start Date</th>
              <th className="px-6 py-3 text-left">Expiry</th>
              <th className="px-6 py-3 text-left">Documents</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {licenseData.licenses.map((lic) => (
              <tr
                key={lic.id}
                className="bg-white shadow-sm rounded-xl hover:shadow-md transition-all"
              >
                
                {/* TYPE */}
                <td className="px-6 py-4 font-medium text-gray-800">
                  {formatLicenseType(lic.licenseType)}
                </td>

                {/* NUMBER */}
                <td className="px-6 py-4 text-gray-600">
                  {maskValue(lic.licenseNumber, 3)}
                </td>

                {/* START DATE */}
                <td className="px-6 py-4 text-gray-600">
                  {formatDate(lic.startDate)}
                </td>

                {/* EXPIRY */}
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      isExpired(lic.expiryDate)
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {formatDate(lic.expiryDate)}
                  </span>
                </td>

                {/* DOCUMENTS */}
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">

                    {/* Main License */}
                    {lic.licenseDocument?.fileUrl && (
                      <a
                        href={lic.licenseDocument.fileUrl}
                        target="_blank"
                        className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
                      >
                        <FileText size={14} />
                        Licence
                      </a>
                    )}

                    {/* Additional Docs */}
                    {lic.additionalDocuments?.map((doc) => (
                      <a
                        key={doc.id}
                        href={doc.fileUrl}
                        target="_blank"
                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
                      >
                        <Paperclip size={14} />
                        {formatDocType(doc.documentType)}
                      </a>
                    ))}
                  </div>
                </td>

                {/* ACTIONS */}
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">

                    {/* EDIT */}
                    <button
                      onClick={() => navigate("/license-screen")}
                      className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border border-gray-200 hover:bg-gray-100 transition"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() =>
                        setDeleteSection({
                          type: "license",
                          id: lic.id,
                        })
                      }
                      className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ) : (
      /* EMPTY STATE */
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="bg-gray-100 p-4 rounded-full mb-4">
          <FileText size={28} className="text-gray-400" />
        </div>
        <p className="text-gray-600 font-medium">
          No licences added yet
        </p>
        <p className="text-sm text-gray-400 mb-4">
          Add your first licence to get started
        </p>
        <button
          onClick={() => navigate("/license-screen")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition"
        >
          + Add Licence
        </button>
      </div>
    )}
  </TableDetailsCard>
</div>
      <div className="cs-card my-10">
        <DetailsCard
          heading="Product Portfolio"
          items={
            productsData
              ? [
                  {
                    title: "Storage Capacity",
                    value:
                      productsData?.storageCapacityValue &&
                      Number(productsData.storageCapacityValue) > 0
                        ? `${productsData.storageCapacityValue} ${
                            Number(productsData.storageCapacityValue) === 1
                              ? "litre"
                              : "litres"
                          } storage capacity`
                        : "Storage capacity not available",
                    icon: <Container size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Product Categories",
                    value: productsData?.inputTypes?.length
                      ? productsData?.inputTypes
                          .map((i) => i.inputType)
                          .join(", ")
                      : "N/A",
                    icon: <Layers size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Authorized Brands",
                    value: productsData?.majorBrands?.length
                      ? productsData?.majorBrands
                          .map((b) => b.brandName)
                          .join(", ")
                      : "N/A",
                    icon: <BadgeCheck size={16} color="var(--color-white)" />,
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
      </div>
      <div className="cs-card my-10">
        <DetailsCard
          heading="Operations"
          items={
            operationsData
              ? [
                  {
                    title: "Average Monthly Sales",
                    value: operationsData?.avgMonthlySalesVolume || "N/A",
                    icon: <TrendingUp size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Years in Business",
                    value: operationsData?.yearsInBusiness || "N/A",
                    icon: (
                      <CalendarClock size={16} color="var(--color-white)" />
                    ),
                  },
                  {
                    title: "Company Tie-ups",
                    value: operationsData?.companyTieups?.length
                      ? operationsData?.companyTieups
                          .map((i) => i.name)
                          .join(", ")
                      : "N/A",
                    icon: (
                      <HeartHandshake size={16} color="var(--color-white)" />
                    ),
                  },
                  {
                    title: "Service Areas",
                    value: operationsData?.serviceAreas?.length
                      ? operationsData?.serviceAreas
                          .map((b) => b.placeName)
                          .join(", ")
                      : "N/A",
                    icon: <MapPinIcon size={16} color="var(--color-white)" />,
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
      </div>
      <div className="cs-card my-10">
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
                    icon: <Smartphone size={16} color="var(--color-white)" />,
                  },
                  {
                    title: "Credit Facility to Farmers",
                    value: statusValue(
                      financialData?.creditFacility,
                      "Available",
                      "Not Available",
                    ),
                    icon: <Coins size={16} color="var(--color-white)" />,
                  },

                  {
                    title: "Selling via Ziraat",
                    icon: <Store size={16} color="var(--color-white)" />,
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
          // onDelete={
          //   financialData ? () => setDeleteSection("financial") : undefined
          // }
          onAdd={() => navigate("/finance-screen")}
          emptyActionLabel="Add Financial Details"
        />
        <div className="mt-2">
          <p className="text-sm text-[var(--color-black)]">
            To receive payments digitally, please ensure both Digital Payments
            and Selling via Ziraat are enabled in your financial settings.
          </p>
        </div>
      </div>

      {financialData?.sellingViaZiraat && financialData?.upiAvailable && (
        <div className="cs-card my-10">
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
                  {/* ---------- TABLE HEADER ---------- */}
                  <thead>
                    <tr className="bg-[var(--color-gray)] border-b border-gray-500">
                      <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider text-black whitespace-nowrap">
                        Account Holder Name
                      </th>

                      <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider text-black whitespace-nowrap">
                        Account Number
                      </th>

                      <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider text-black whitespace-nowrap">
                        Bank Name
                      </th>

                      <th className="py-4 px-4 text-left text-xs font-semibold uppercase tracking-wider text-black whitespace-nowrap">
                        IFSC Code
                      </th>

                      <th className="py-4 px-4 text-center text-xs font-semibold uppercase tracking-wider text-black whitespace-nowrap">
                        Status
                      </th>

                      <th className="py-4 px-4 text-right text-xs font-semibold uppercase tracking-wider text-black whitespace-nowrap">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  {/* ---------- TABLE BODY ---------- */}
                  <tbody className="divide-y divide-gray-100">
                    {financialData.bankDetails.map((bank, i) => (
                      <BankTableRow
                        key={bank.id}
                        index={i}
                        bank={bank}
                        control={control}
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
            ) : (
              <div className="p-8 text-center text-gray-500">
                <p>No bank accounts added yet.</p>
              </div>
            )}
          </TableDetailsCard>
        </div>
      )}

      {isBankModalOpen && (
        <TableModal
          // title={
          //   selectedBankToEdit ? "Update Bank Account" : "Add Bank Account"
          // }
          onClose={() => setIsBankModalOpen(false)}
        >
          <BankAccountScreen
            onClose={() => setIsBankModalOpen(false)}
            initialData={selectedBankToEdit} // <--- Passed to child
          />
        </TableModal>
      )}

      <div className="cs-card mb-4 lg:mb-10">
        <DetailsCard
          heading="Support Services"
          items={
            supportData
              ? [
                  {
                    title: "After-Sales Support",
                    value: supportData?.afterSalesService
                      ? `Support available for ${supportData.afterSalesService} day${
                          supportData.afterSalesService > 1 ? "s" : ""
                        }`
                      : "No after-sales support",
                    icon: <Headphones size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Delivery Coverage",
                    value: supportData?.deliveryRange
                      ? `Available within ${supportData.deliveryRange} kms`
                      : "N/A",
                    icon: <Truck size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Field Staff Availability",
                    value: supportData?.fieldStaffCount
                      ? `${supportData.fieldStaffCount} field staff available`
                      : "No field staff available",
                    icon: <Users size={22} color="var(--color-white)" />,
                  },

                  {
                    title: "Advisory Support",
                    value: supportData?.advisorySupport
                      ? "Available"
                      : "Not Available",
                    icon: (
                      <MessageCircle size={22} color="var(--color-white)" />
                    ),
                  },
                  {
                    title: "Delivery Vehicle",
                    value: supportData?.vehicleAvailable
                      ? "Available"
                      : "Not Available",
                    icon: <Car size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Computer System ",
                    value: supportData?.computerAvailable
                      ? "Available"
                      : "Not Available",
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

      {/* ---------- DELETE MODAL ---------- */}
      <ConfirmDeleteModal
        visible={!!deleteSection}
        title="Confirm deletion"
        description="Are you sure you want to delete this information?"
        onCancel={() => setDeleteSection(null)}
        onConfirm={confirmDelete}
        loading={deleting}
      />
    </ContentWrapper>
  );
}
