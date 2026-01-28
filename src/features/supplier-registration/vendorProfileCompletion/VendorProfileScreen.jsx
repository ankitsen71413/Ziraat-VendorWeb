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
  useProfileQuery,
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
  CreditCard,
  Hash,
  Headphones,
  HeartHandshake,
  Landmark,
  Layers,
  LucidePaintBucket,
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
  User,
  UserCheck,
  Users,
  Workflow,
  XCircle,
} from "lucide-react";

import { maskValue } from "../maskValue";
import ToggleInput from "@/components/shared/form/inputs/ToggleInput";
import { useZodForm } from "../hooks/useZodForm";
import { useWatch } from "react-hook-form";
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

  const navigate = useNavigate();
  const queryClient = new QueryClient();

  const { userId, setVendorProfileId, vendorProfileId } = useAuth();

  console.log(userId, "userID");

  const [deleteSection, setDeleteSection] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: userProfileData } = useProfileQuery(userId);

  // console.log(userProfileData,"profile data in vendor screen");

    const { mutateAsync: updateUserProfile, isPending } =
      useUpdateProfileMutation();

const handleProfilePicUploaded = async (fileUrl) => {
  if (!userProfileData) {
    throw new Error("User profile data not loaded");
  }

//  const payload = {
//     profileId: userId,
//     fullname: userProfileData.fullname,
//     email: userProfileData.email,
//     phone: userProfileData.phone,
//     age: userProfileData.age,
//     gender: userProfileData.gender,
//     profilepic: fileUrl,               // 🔥 updated value
//     password: userProfileData.password || "",
//     confirmpassword: userProfileData.confirmpassword || "",
//   };

//   return updateUserProfile(payload);
};

  const { data: profileData } = useVendorProfileQuery(userId);

  const { data: licenseData } = useVendorLicenseQuery(userId);

  // console.log(licenseData, "license Data  in vendor screen");

  const { data: productsData } = useVendorProductsQuery(userId);

  // console.log(productsData,"productData");

  const { data: operationsData } = useVendorOperationsQuery(userId);

  const { data: financialData } = useVendorFinancialQuery(userId);
  
    // console.log(financialData, "financialData in vendor profile screen");
    


  const { data: supportData } = useVendorSupportQuery(userId);

  const { mutateAsync: deleteLicenseApi } = useVendorLicenseDeleteMutation();

  const { mutateAsync: deleteProductsApi } = useVendorProductsDeleteMutation();

  const { mutateAsync: deleteOperationsApi } = useVendorOperationsDeleteMutation();

  const { mutateAsync: deleteFinancialApi } = useVendorFinancialDeleteMutation();

  const { mutateAsync: deleteSupportApi } = useVendorSupportDeleteMutation();

  const { progress, missingSections } = useProfileProgress({
    business: profileData,
    license: licenseData,
    products: productsData,
    operations: operationsData,
    // financial: financialData,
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
    
  

     const { mutateAsync: save, isPending: isSaving } =
    useVendorFinancialMutation();


// --- API MUTATIONS ---
  const { mutateAsync: saveFinancial } = useVendorFinancialMutation();

  const handleSaveBank = async (formData) => {
    console.log("🟦 Saving Bank Data:", formData);
    
    // Construct payload (Example)
    const payload = {
       id: financialData?.id,
       // If your backend expects a specific structure to ADD a bank, put it here
       // or if it expects the full array + new item:
       // bankDetails: [...(financialData?.bankDetails || []), formData]
       ...formData 
    };

    try {
        // await saveFinancial(payload); // UNCOMMENT TO ACTUALLY SAVE
        toast.success("Bank details saved successfully");
        setIsBankModalOpen(false);
    } catch(err) {
        console.error(err);
        toast.error("Failed to save bank details");
    }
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

const sellingViaZiraat = useWatch({
  control,
  name: "sellingViaZiraat",
  defaultValue: false,
});

// useEffect(() => {
//   // Guard: If data isn't loaded yet, do nothing
//   if (!financialData) return;

//   // Guard: If the form value matches the database value, do nothing.
//   // This prevents the API from firing automatically on page load.
//   if (sellingViaZiraat === financialData.sellingViaZiraat) return;

//   const updateStatus = async () => {
//     try {
//       // Prepare the payload
//       const payload = {
//         id: financialData.id,
//         sellingViaZiraat: sellingViaZiraat, 
        
//         // NOTE: If your API is a "PUT" (Replace) request instead of "PATCH", 
//         // you might need to spread the existing data to avoid losing it:
//         // ...financialData, 
//         // sellingViaZiraat: sellingViaZiraat 
//       };

//       console.log("Sending Payload:", payload); // Debugging
      
//       await save(payload);
//       toast.success("Marketplace status updated successfully");
      
//     } catch (error) {
//       console.error("Error updating status:", error);
//       toast.error("Failed to update status");
      
//       // Optional: Revert the toggle visually if the API fails
//       setValue("sellingViaZiraat", !sellingViaZiraat);
//     }
//   };

//   updateStatus();

// }, [sellingViaZiraat, financialData, userId, save, setValue]);
 
// const financialData = {
//   upiAvailable: true,
//   creditFacility: false,
//   bankDetails: [
//     {
//       accountHolderName: "John Doe",
//       accountNumber: "123456789012",
//       bankName: "State Bank of India",
//       branchName: "Srinagar Main",
//       ifscCode: "SBIN0001234",
//       isActive: true,
//     },
//     {
//       accountHolderName: "Jane Smith",
//       accountNumber: "0123040100005678",
//       bankName: "J&K Bank",
//       branchName: "Residency Road",
//       ifscCode: "JAKA0RESIRO",
//       isActive: false,
//     },
//     {
//       accountHolderName: "Abdul Rashid",
//       accountNumber: "50100123456789",
//       bankName: "HDFC Bank",
//       branchName: "Karan Nagar",
//       ifscCode: "HDFC0001234",
//       isActive: false,
//     },
//   ],
// };


  // if (!userProfileData) {

  //   return (
  //     <div className="flex justify-center py-20">
  //       <Spinner />
  //     </div>
  //   );
  // }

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

            onEdit={licenseData? () => navigate("/bussiness-screen"): undefined}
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
                      "Not Available"
                    ),
                    icon: <Smartphone size={22} color="var(--color-white)" />,
                  },
                  {
                    title: "Credit Facility to Farmers",
                    value: statusValue(
                      financialData?.creditFacility,
                      "Available",
                      "Not Available"
                    ),
                    icon: <Coins size={22} color="var(--color-white)" />,
                  },
                  // 🔥 NEW: Selling via Ziraat Flag Logic
                  {
                    title: "Selling at Ziraat",
                    icon: <Store size={22} color="var(--color-white)" />,
                    value: financialData?.sellingViaZiraat ? (
                      // IF TRUE: Show Add Account Button
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setIsBankModalOpen(true);
                        }}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 transition-all flex items-center gap-1"
                      >
                        <Building2 size={14} />
                        Add Account
                      </button>
                    ) : (
                      // IF FALSE: Show Not Active Label
                      statusValue(false, "Active", "Not Active")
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



    
  
       {/* 2. BANK ACCOUNTS TABLE */}
        {/* This card handles the "Add Account" (if empty) 
            and "Add More" (if populated) via the onAdd prop.
        */}
        <TableDetailsCard
          heading="Account Information"
          hasData={financialData?.bankDetails?.length > 0}
          count={financialData?.bankDetails?.length || 0}
          onAdd={() => setIsBankModalOpen(true)} // <--- Triggers the Modal
        >
          {/* Only render table if we actually have details */}
          {financialData?.bankDetails?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 px-4 text-xs font-bold text-gray-400 uppercase">Account Name</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-400 uppercase">Account Number</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-400 uppercase">Bank</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-400 uppercase">Branch & IFSC</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-400 uppercase text-center">Active Status</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-400 uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {financialData.bankDetails.map((bank, i) => (
                    <BankTableRow
                      key={i}
                      index={i}
                      bank={bank}
                      control={control}
                      handleToggleChange={() => {}} 
                    />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            // Optional: Custom Empty State Message inside the card body
            <div className="p-8 text-center text-gray-500">
              <p>No bank accounts added yet.</p>
              <p className="text-sm">Click "Add" to link a bank account.</p>
            </div>
          )}
        </TableDetailsCard>

{/* BANK FORM MODAL */}
        {isBankModalOpen && (
          <TableModal
            title="Add Bank Account"
            onClose={() => setIsBankModalOpen(false)}
          >
            <BankAccountScreen
              onClose={() => setIsBankModalOpen(false)}
              onSave={handleSaveBank} 
            />
          </TableModal>
        )}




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
