import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWatch } from "react-hook-form";
import {
  CheckCircle,
  XCircle,
  Smartphone,
  Coins,
  Workflow,
  UserCheck,
  Phone,
  PhoneCall,
  Mail,
  MapPin,
  Building,
  Navigation,
  Building2,
  Container,
  Layers,
  BadgeCheck,
  Boxes,
  TrendingUp,
  CalendarClock,
  HeartHandshake,
  MapPinIcon,
  Headphones,
  Truck,
  Users,
  MessageCircle,
  Car,
  Monitor,
  PencilLineIcon,
  Trash2Icon,
} from "lucide-react";

import VendorProfileHeader from "./components/VendorProfileHeader";
import DetailsCard from "./components/DetailsCard";
import ProfileProgressBar from "../vendorProfileCompletion/components/ProfileProgressBar";
import TableDetailsCard from "./table/TableDetailsCard";
import TableModal from "./table/TableModal";
import BankAccountModalForm from "./components/BankDetailsModalForm";
import ToggleInput from "@/components/shared/form/inputs/ToggleInput";
import { useZodForm } from "../hooks/useZodForm";
import { maskValue } from "../maskValue";
import BankTableRow from "./table/TableRow";

/* ---------------- DUMMY DATA ---------------- */
const userProfileData = {
  fullname: "John Doe",
  email: "john@example.com",
  phone: "9876543210",
};

const profileData = {
  shopName: "Green Agro Store",
  ownerName: "John Doe",
  contactNumberPrimary: "9876543210",
  contactNumberAlternate: "9123456789",
  email: "greenagro@example.com",
  state: "Jammu & Kashmir",
  district: "Srinagar",
  tehsil: "Hazratbal",
  village: "Rainawari",
  pincode: "190003",
};

const licenseData = {
  panNumber: "ABCDE1234F",
  licenseStartDate: "2023-01-01T00:00:00",
  licenseExpiryDate: "2028-01-01T00:00:00",
  licenseCopyUrl: "https://example.com/license.pdf",
};

const productsData = {
  storageCapacityValue: 500,
  inputTypes: [{ inputType: "Seeds" }, { inputType: "Fertilizers" }],
  majorBrands: [{ brandName: "IFFCO" }, { brandName: "UPL" }],
  customInputs: [{ productName: "Organic Compost" }],
};

const operationsData = {
  avgMonthlySalesVolume: "₹5,00,000",
  yearsInBusiness: 7,
  companyTieups: [{ name: "IFFCO" }, { name: "Bayer" }],
  serviceAreas: [{ placeName: "Srinagar" }, { placeName: "Ganderbal" }],
};

const financialData = {
  upiAvailable: true,
  creditFacility: false,
  bankDetails: [
    {
      accountHolderName: "John Doe",
      accountNumber: "123456789012",
      bankName: "State Bank of India",
      branchName: "Srinagar Main",
      ifscCode: "SBIN0001234",
      isActive: true,
    },
    {
      accountHolderName: "Jane Smith",
      accountNumber: "0123040100005678",
      bankName: "J&K Bank",
      branchName: "Residency Road",
      ifscCode: "JAKA0RESIRO",
      isActive: false,
    },
    {
      accountHolderName: "Abdul Rashid",
      accountNumber: "50100123456789",
      bankName: "HDFC Bank",
      branchName: "Karan Nagar",
      ifscCode: "HDFC0001234",
      isActive: false,
    },
  ],
};

const supportData = {
  afterSalesService: "Available",
  deliveryRange: "50 km",
  fieldStaffCount: 5,
  advisorySupport: true,
  vehicleAvailable: true,
  computerAvailable: true,
};

/* ---------------- SUB-COMPONENT: BANK TABLE ROW ---------------- */
/**
 * We separate the row into a component so it can use `useWatch` independently.
 * This allows the row to style itself (Active vs Inactive) instantly.
 */

/* ---------------- MAIN COMPONENT ---------------- */

export default function VendorProfileScreen() {
  const navigate = useNavigate();
  const [isBankModalOpen, setIsBankModalOpen] = useState(false);

  const form = useZodForm();
  const { control, setValue, getValues } = form;

  const sellingViaZiraat = useWatch({
    control,
    name: "sellingViaZiraat",
    defaultValue: false,
  });

  // Initialize Data
  useEffect(() => {
    if (financialData?.bankDetails) {
      financialData.bankDetails.forEach((bank, index) => {
        setValue(`bankDetails.${index}.isActive`, bank.isActive);
      });
    }
  }, [setValue]);

  // --- LOGIC FOR SINGLE ACTIVE ACCOUNT ---
  const handleToggleChange = (activeIndex, newValue) => {
    // If the user turned a toggle ON:
    if (newValue === true) {
      // Loop through all bank details
      // Note: In a real app, use `fields` from useFieldArray or `getValues("bankDetails")`
      // For this static data example, we use the financialData length.
      financialData.bankDetails.forEach((_, index) => {
        if (index !== activeIndex) {
          // Turn OFF all other accounts
          setValue(`bankDetails.${index}.isActive`, false);
        }
      });
    }
  };

  const statusValue = (value, enabledText, disabledText) => (
    <div className="flex items-center gap-2">
      <span className="text-sm">{value ? enabledText : disabledText}</span>
      {value ? (
        <CheckCircle size={18} className="text-green-600" />
      ) : (
        <XCircle size={18} className="text-red-500" />
      )}
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      {/* HEADER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <VendorProfileHeader data={userProfileData} />
        <div className="lg:col-span-2">
          <ProfileProgressBar
            progress={90}
            missingSections={[]}
            completedSections={[
              "Business",
              "License",
              "Products",
              "Operations",
              "Financial",
              "Support",
            ]}
          />
        </div>
      </div>

      {/* ... BUSINESS, LICENSE, PRODUCTS, OPERATIONS CARDS HIDDEN FOR BREVITY ... */}
      {/* (Keep your existing cards here) */}
      <DetailsCard
        heading="Business Details"
        items={[
          {
            title: "Shop Name",
            value: profileData.shopName,
            icon: <Workflow />,
          },
        ]}
      />

      {/* FINANCIAL */}
      <DetailsCard
        heading="Financial Information"
        items={[
          {
            title: "UPI / Digital Payments",
            value: statusValue(
              financialData.upiAvailable,
              "Available",
              "Not Available",
            ),
            icon: <Smartphone />,
          },
          {
            title: "Credit Facility",
            value: statusValue(
              financialData.creditFacility,
              "Available",
              "Not Available",
            ),
            icon: <Coins />,
          },
        ]}
      />

      {/* TOGGLE */}
      <ToggleInput
        control={control}
        name="sellingViaZiraat"
        label="Sell at ZIRAAT Marketplace"
        optional
      />

      {/* ACCOUNT INFO TABLE */}
      {sellingViaZiraat && (
        <TableDetailsCard
          heading="Account Information"
          hasData={financialData.bankDetails.length > 0}
          count={financialData.bankDetails.length}
          onAdd={() => setIsBankModalOpen(true)}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 px-4 text-xs  text-gray-400 uppercase tracking-wider">
                    Account Name
                  </th>
                  <th className="py-3 px-4 text-xs  text-gray-400 uppercase tracking-wider">
                    Account Number
                  </th>
                  <th className="py-3 px-4 text-xs  text-gray-400 uppercase tracking-wider">
                    Bank
                  </th>
                  <th className="py-3 px-4 text-xs  text-gray-400 uppercase tracking-wider">
                    Branch & IFSC
                  </th>
                  <th className="py-3 px-4 text-xs  text-gray-400 uppercase tracking-wider text-center">
                    Active Status
                  </th>
                  <th className="py-3 px-4 text-xs  text-gray-400 uppercase tracking-wider text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {financialData.bankDetails.map((bank, i) => (
                  <BankTableRow
                    key={i}
                    index={i}
                    bank={bank}
                    control={control}
                    handleToggleChange={handleToggleChange}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </TableDetailsCard>
      )}

      {/* SUPPORT */}
      <DetailsCard
        heading="Support Services"
        items={[
          {
            title: "After Sales",
            value: supportData.afterSalesService,
            icon: <Headphones />,
          },
        ]}
      />

      {isBankModalOpen && (
        <TableModal
          title="Add Bank Account"
          onClose={() => setIsBankModalOpen(false)}
        >
          <BankAccountModalForm onSubmit={() => setIsBankModalOpen(false)} />
        </TableModal>
      )}
    </div>
  );
}
