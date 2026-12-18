import { useEffect, useState } from "react";
import { QueryClient, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "@/api/client/axiosInstance";
import { API_BASE_URL } from "@/api/config/apiBaseUrl";
import { getVendorCoveragePoints } from "../services/vendorCoverageService";

const resolveFileUrl = (url) => {
  if (!url) return "#";
  if (/^https?:\/\//i.test(url)) return url;
  const base = (API_BASE_URL || "").replace(/\/+$/, "");
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${base}${path}`;
};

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
  useVendorLicenseSectionDeleteMutation,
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
  AlertCircle,
  BadgeCheck,
  Boxes,
  Building,
  Building2,
  CalendarClock,
  Car,
  CheckCircle,
  Coins,
  Container,
  CreditCard,
  Download,
  Edit3,
  ExternalLink,
  FileText,
  Headphones,
  HeartHandshake,
  Landmark,
  Layers,
  Mail,
  MapPin,
  MapPinIcon,
  MessageCircle,
  Monitor,
  Navigation,
  Paperclip,
  Phone,
  PhoneCall,
  ShieldCheck,
  Smartphone,
  Store,
  Trash2,
  Trash2Icon,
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
  const [verificationStatus, setVerificationStatus] = useState("Inactive");
  const [rejectionReason, setRejectionReason] = useState("");
  const [isSubmittingVerification, setIsSubmittingVerification] = useState(false);

  const refreshVerificationStatus = () => {
    axiosInstance
      .get("/api/vendors/verification-status")
      .then((res) => {
        if (res?.data?.status) {
          setVerificationStatus(res.data.status);
          setRejectionReason(res.data.rejectionReason || "");
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    let active = true;
    axiosInstance
      .get("/api/vendors/verification-status")
      .then((res) => {
        if (active && res?.data?.status) {
          setVerificationStatus(res.data.status);
          setRejectionReason(res.data.rejectionReason || "");
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [userId]);

  const handleSubmitForVerification = async () => {
    try {
      setIsSubmittingVerification(true);
      const res = await axiosInstance.post("/api/vendors/submit-verification");
      if (res?.data?.status) {
        setVerificationStatus(res.data.status);
      } else {
        setVerificationStatus("UnderVerification");
      }
      setRejectionReason("");
      toast.success("Profile submitted for verification!");
    } catch (error) {
      toast.error(
        error?.response?.data?.error || "Failed to submit for verification.",
      );
    } finally {
      setIsSubmittingVerification(false);
    }
  };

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
        return "Principle Authorization";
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

  const { mutateAsync: deleteLicenseSectionApi } =
    useVendorLicenseSectionDeleteMutation();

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

  console.log(userId, "userID");
  //  console.log(licenseData.id,"id.....");

  // console.log(licenseData, "license data...");

  const { data: productsData, isLoading: productsLoading } =
    useVendorProductsQuery(userId);

  const { data: operationsData, isLoading: operationsLoading } =
    useVendorOperationsQuery(userId);

  const { data: financialData, isLoading: financialLoading } =
    useVendorFinancialQuery(userId);

  const { data: supportData, isLoading: supportLoading } =
    useVendorSupportQuery(userId);

  const { data: coverageResponse } = useQuery({
    queryKey: ["vendor-coverage-points", userId],
    queryFn: getVendorCoveragePoints,
    enabled: Boolean(userId),
  });

  const coverageList = Array.isArray(coverageResponse)
    ? coverageResponse
    : coverageResponse?.items;

  const hasCoverageArea =
    Array.isArray(coverageList) && coverageList.length > 0;

  const hasNonEmptyText = (val) =>
    typeof val === "string" ? val.trim().length > 0 : Boolean(val);

  const isBusinessComplete = Boolean(
    profileData &&
      hasNonEmptyText(profileData.shopName) &&
      hasNonEmptyText(profileData.ownerName) &&
      hasNonEmptyText(profileData.village) &&
      hasNonEmptyText(profileData.tehsil) &&
      hasNonEmptyText(profileData.district) &&
      hasNonEmptyText(profileData.state) &&
      hasNonEmptyText(profileData.pincode),
  );

  const isLicenceComplete = Boolean(
    licenseData &&
      (hasNonEmptyText(licenseData.gstNumber) ||
        hasNonEmptyText(licenseData.panNumber) ||
        (Array.isArray(licenseData.licenses) &&
          licenseData.licenses.some(
            (l) =>
              hasNonEmptyText(l?.licenseType) &&
              hasNonEmptyText(l?.licenseNumber),
          ))),
  );

  const isOperationsComplete = Boolean(
    operationsData && Number(operationsData.yearsInBusiness) > 0,
  );

  const isFinancialComplete = Boolean(
    financialData &&
      (financialData.upiAvailable ||
        financialData.creditFacility ||
        financialData.sellingViaZiraat ||
        (Array.isArray(financialData.bankDetails) &&
          financialData.bankDetails.length > 0) ||
        financialData.id > 0),
  );

  const isSupportComplete = Boolean(
    supportData &&
      // Number(supportData.deliveryRange) > 0 &&
      hasNonEmptyText(supportData.afterSalesService),
  );

  const { progress, missingSections } = useProfileProgress({
    business: isBusinessComplete,
    licence: isLicenceComplete,
    products: productsData,
    operations: isOperationsComplete,
    financial: isFinancialComplete,
    support: isSupportComplete,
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

  // const handleDelete = async (section) => {
  //   const config = vendorDeleteConfig[section];
  //   const api = deleteActions[section];

  //   queryClient.setQueryData([config.apiKey, userId], null);
  //   await api(userId);

  //   toast.success(config.success);
  // };

  const handleOtherSectionDelete = async (sectionType) => {
    try {
      setDeleting(true);

      const config = vendorDeleteConfig[sectionType];
      const api = deleteActions[sectionType];

      if (!api) {
        console.error("No delete API found for:", sectionType);
        return;
      }

      // Call delete API with userId
      await api(userId);

      // Refetch data
      queryClient.invalidateQueries([config.apiKey, userId]);

      toast.success(config.success);

      setDeleteSection(null);
      refreshVerificationStatus();
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete item");
    } finally {
      setDeleting(false);
    }
  };

  //   const handleDelete = async ({ type, id }) => {
  //   try {
  //     const config = vendorDeleteConfig[type];
  //     const api = deleteActions[type];

  //     if (!api) {
  //       console.error("No delete API found for:", type);
  //       return;
  //     }

  //     // Call delete API with correct ID
  //     await api(id);

  //     // console.log("✅ Deleted:", type, id);

  //     // Refetch data
  //     queryClient.invalidateQueries([
  //       config.apiKey,
  //       userId,
  //     ]);

  //     toast.success(config.success);

  //   } catch (error) {
  //     console.error("Delete failed:", error);
  //     toast.error("Failed to delete item");
  //   }
  // };

  //  const confirmDelete = async () => {
  //   if (!deleteSection) return;

  //   try {
  //     setDeleting(true);

  //     /* ✅ NEW: DELETE ENTIRE LICENSE SECTION */
  //     if (deleteSection.type === "license-section") {

  //       await deleteVendorLicenseSection(
  //         deleteSection.id
  //       );

  //       queryClient.invalidateQueries([
  //         "vendor-license",
  //         userId,
  //       ]);

  //       toast.success(
  //         "License section deleted successfully"
  //       );

  //     } else {

  //       /* EXISTING LOGIC */
  //       await handleDelete(deleteSection);

  //     }

  //     setDeleteSection(null);

  //   } finally {
  //     setDeleting(false);
  //   }
  // };

  // --- API MUTATIONS ---

  /* ✅ SINGLE LICENSE DELETE FUNCTION */
  const handleSingleLicenseDelete = async (licenseId) => {
    if (!licenseId) return;

    try {
      setDeleting(true);

      // Call delete API
      await deleteLicenseApi(licenseId);

      // Refetch license list
      queryClient.invalidateQueries(["vendorLicense", userId]);

      toast.success("Licence deleted successfully");
    } catch (error) {
      // console.error(
      //   "License delete failed:",
      //   error
      // );

      toast.error("Failed to delete license");
    } finally {
      setDeleting(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteSection) return;

    try {
      setDeleting(true);

      /* ✅ LICENSE SECTION DELETE */
      if (deleteSection.type === "license-section") {
        await deleteLicenseSectionApi(deleteSection.id);

        queryClient.invalidateQueries(["vendorLicense", userId]);
      } else if (deleteSection.type === "license") {
        /* ✅ SINGLE LICENSE DELETE */
        await handleSingleLicenseDelete(deleteSection.id);
      } else {
        /* ✅ OTHER SECTIONS DELETE */
        await handleOtherSectionDelete(deleteSection);
      }

      setDeleteSection(null);
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete item");
    } finally {
      setDeleting(false);
    }
  };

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
            onProfilePicUploaded={refreshVerificationStatus}
            isVerified={verificationStatus === "Active"}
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
            verificationStatus={verificationStatus}
            rejectionReason={rejectionReason}
            onSubmitForVerification={handleSubmitForVerification}
            isSubmittingVerification={isSubmittingVerification}
            onSetCoverageArea={() => navigate("/supplier-coverage-area")}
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
          // Inside VendorProfileScreen return:
          onAdd={() => {
            const existingTypes =
              licenseData?.licenses?.map((l) => l.licenseType.toLowerCase()) ||
              [];
            if (existingTypes.length >= 3) {
              toast.error("Maximum 3 licences allowed");
              return;
            }
            navigate("/license-screen", {
              state: {
                existingLicenseTypes: existingTypes,
                isSubsequentAdd: existingTypes.length > 0, // If we have licenses, it's a subsequent add
              },
            });
          }}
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

      {/* license section */}

      <div className="my-10 overflow-hidden border rounded-2xl shadow-sm border-[var(--color-border)] bg-[var(--color-white)]">
        {/* 1. SECTION HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)] bg-[var(--color-muted)]/30">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-bold tracking-tight uppercase text-[var(--color-black)]">
              Licence & Compliance
            </h3>
            {licenseData?.licenses?.length > 0 && (
              <span className="border rounded-md px-2 py-0.5 text-[10px] font-bold border-[var(--color-primary)] bg-[var(--color-muted)] text-[var(--color-primary)]">
                {licenseData.licenses.length} / 3
              </span>
            )}
          </div>

          {licenseData?.id && (
            <button
              onClick={() =>
                setDeleteSection({
                  type: "license-section",
                  id: licenseData.id,
                })
              }
              className="p-1 transition-colors text-[var(--color-error)]"
              title="Delete Section"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>

        {/* 2. IDENTITY ROW (GST & PAN) */}
        {(licenseData?.gstNumber || licenseData?.panNumber) && (
          <div className="px-6 py-6 border-b border-[var(--color-border)]">
            <div className="flex flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-8 md:gap-16">
                {/* GST Block */}
                {licenseData.gstNumber && (
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-[var(--color-secondary)]">
                      <ShieldCheck size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted-text)]">
                        GST Number
                      </span>
                      <span className="font-mono text-sm font-bold text-[var(--color-black)]">
                        {maskValue(licenseData.gstNumber, 2, 3)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="hidden h-8 w-px sm:block bg-[var(--color-border)]"></div>

                {/* PAN Block */}
                {licenseData.panNumber && (
                  <div className="flex items-start gap-3">
                    <div className="mt-1 text-[var(--color-secondary)]">
                      <CreditCard size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted-text)]">
                        PAN Number
                      </span>
                      <span className="font-mono text-sm font-bold text-[var(--color-black)]">
                        {maskValue(licenseData.panNumber, 2, 2)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() =>
                  navigate("/license-screen", {
                    state: {
                      editType: "identity",
                      gst: licenseData.gstNumber,
                      pan: licenseData.panNumber,
                    },
                  })
                }
                className="flex shrink-0 items-center gap-2 rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs font-bold transition-all text-[var(--color-primary)] hover:bg-[var(--color-muted)]"
              >
                <Edit3 size={14} />
                <span className="hidden sm:inline">Edit IDs</span>
              </button>
            </div>
          </div>
        )}

        {/* 3. LICENSES TABLE SECTION */}
        <TableDetailsCard
          heading=""
          hasData={licenseData?.licenses?.length > 0}
          onAdd={() => {
            const existingTypes =
              licenseData?.licenses?.map((l) => l.licenseType.toLowerCase()) ||
              [];
            if (existingTypes.length >= 3) {
              toast.error("Limit reached: 3 licences maximum.");
              return;
            }
            navigate("/license-screen", {
              state: {
                existingLicenseTypes: existingTypes,
                isSubsequentAdd: existingTypes.length > 0,
              },
            });
          }}
          itemName="Licence"
          emptySubtitle="Get started by adding your first Licence"
          emptyTitle="No Regulatory Licences"
          emptyIcon={FileText}
          emptyActionLabel={
            licenseData?.licenses?.length >= 3
              ? "All licences added"
              : "Add Licence"
          }
        >
          <div className="transition-all overflow-x-hidden hover:overflow-x-auto">
            <table className="w-full min-w-[800px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted-text)]">
                    Licence Type
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted-text)]">
                    Number
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted-text)]">
                    Validity
                  </th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted-text)]">
                    Document
                  </th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-widest text-[var(--color-muted-text)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {licenseData?.licenses?.map((license) => (
                  <tr
                    key={license.id}
                    className="transition-colors hover:bg-[var(--color-muted)]"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        {/* <div 
                    className={`h-2 w-2 rounded-full ${isExpired(license.expiryDate) ? 'bg-[var(--color-error)]' : 'bg-[var(--color-primary)]'}`}
                  >

                  </div> */}
                        <span className="text-sm font-semibold text-[var(--color-black)]">
                          {formatLicenseType(license.licenseType)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="rounded px-2 py-1 font-mono text-xs font-medium bg-[var(--color-muted)] text-[var(--color-muted-text)]">
                        {maskValue(license.licenseNumber, 4, 2)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs text-[var(--color-muted-text)]">
                        {formatDate(license.startDate)} —{" "}
                        {formatDate(license.expiryDate)}
                      </span>
                    </td>

                    {/* <td className="px-6 py-4 whitespace-nowrap">
                {license.licenseDocument?.fileUrl ? (
                  <a 
                    href={license.licenseDocument.fileUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold transition-colors text-[var(--color-primary)]"
                  >
                    <Download size={14} />
                    Download
                  </a>
                ) : (
                  <span className="text-[10px] italic text-[var(--color-muted-text)]">No file</span>
                )}
              </td> */}

                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        {license?.licenseDocument?.fileUrl && (
                          <a
                            href={resolveFileUrl(license.licenseDocument.fileUrl)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                          >
                            <Download size={14} />
                            Licence
                          </a>
                        )}

                        {license?.additionalDocuments?.length > 0 && (
                          <div className="flex flex-col gap-1">
                            {license.additionalDocuments.map((doc, index) => (
                              <a
                                key={index}
                                href={resolveFileUrl(doc.fileUrl)}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-[11px] text-[var(--color-secondary)] hover:underline"
                              >
                                <Download size={13} />

                                {formatDocType(doc.documentType)}
                              </a>
                            ))}
                          </div>
                        )}

                        {!license?.licenseDocument?.fileUrl &&
                          (!license?.additionalDocuments ||
                            license.additionalDocuments.length === 0) && (
                            <span className="text-[10px] italic text-[var(--color-muted-text)]">
                              No file
                            </span>
                          )}
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() =>
                            navigate("/license-screen", {
                              state: {
                                editType: "particular-license",
                                licenseData: license,
                                isSubsequentAdd: true,

                                /* ✅ PASS THIS */
                                existingLicenses: licenseData?.licenses,
                              },
                            })
                          }
                          // onClick={() => navigate("/license-screen", { state: { editType: "particular-license", licenseData: license, isSubsequentAdd: true } })}
                          className="rounded-lg p-2 transition-all text-[var(--color-muted-text)] hover:bg-[var(--color-muted)] hover:text-[var(--color-secondary)]"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() =>
                            setDeleteSection({
                              type: "license",
                              id: license.id,
                            })
                          }
                          className="rounded-lg p-2 transition-all text-[var(--color-muted-text)] hover:bg-[var(--color-muted)] hover:text-[var(--color-error)]"
                        >
                          <Trash2Icon size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
                  // {
                  //   title: "Average Monthly Sales",
                  //   value: operationsData?.avgMonthlySalesVolume || "N/A",
                  //   icon: <TrendingUp size={16} color="var(--color-white)" />,
                  // },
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
                  // {
                  //   title: "Service Areas",
                  //   value: operationsData?.serviceAreas?.length
                  //     ? operationsData?.serviceAreas
                  //         .map((b) => b.placeName)
                  //         .join(", ")
                  //     : "N/A",
                  //   icon: <MapPinIcon size={16} color="var(--color-white)" />,
                  // },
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
        <div className="my-10">
          <TableDetailsCard
            heading="Account Information"
            hasData={financialData?.bankDetails?.length > 0}
            count={financialData?.bankDetails?.length || 0}
            onAdd={() => {
              setSelectedBankToEdit(null);
              setIsBankModalOpen(true);
            }}
            itemName="Account"
            itemNamePlural="Accounts"
            emptyTitle="No bank accounts added"
            emptySubtitle="Add your first bank account to start transactions"
            emptyActionLabel="Add Account"
            // ✅ ADD THIS
            emptyIcon={Landmark}
          >
            <table className="w-full text-left">
              {/* HEADER */}
              <thead>
                <tr className="text-xs text-gray-500 uppercase border-b">
                  <th className="px-6 py-3">Account Holder</th>
                  <th className="px-6 py-3">Account Number</th>
                  <th className="px-6 py-3">Bank</th>
                  <th className="px-6 py-3">IFSC</th>
                  <th className="px-6 py-3 text-center">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>

              {/* BODY */}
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
                  // {
                  //   title: "Delivery Coverage",
                  //   value: supportData?.deliveryRange
                  //     ? `Available within ${supportData.deliveryRange} kms`
                  //     : "N/A",
                  //   icon: <Truck size={22} color="var(--color-white)" />,
                  // },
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
        description={
          deleteSection?.type === "license-section"
            ? "Are you sure you want to delete this section? This will erase your entire licence data including GST and PAN."
            : deleteSection?.type === "license"
              ? "Are you sure you want to delete this licence?"
              : "Are you sure you want to delete this information?"
        }
        onCancel={() => setDeleteSection(null)}
        onConfirm={confirmDelete}
        loading={deleting}
      />
    </ContentWrapper>
  );
}
