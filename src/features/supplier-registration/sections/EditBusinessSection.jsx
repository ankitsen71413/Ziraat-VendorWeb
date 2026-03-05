import { useEffect } from "react";
import { Briefcase, Building2, MapPin, UserCircle } from "lucide-react";

import FormInput from "@/components/shared/custom-inputs/FormInput";
import { useCascadingLocation } from "../hooks/useCascadingLocation";
import ContentWrapper from "@/components/shared/ContentWrapper";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";

export default function EditBusinessSection({
  control,
  errors,
  data,
  register,
}) {
  const { states, districts, tehsils, setSelectedState, setSelectedDistrict } =
    useCascadingLocation();

  useEffect(() => {
    if (data?.state) setSelectedState(data.state);
    if (data?.district) setSelectedDistrict(data.district);
  }, [data, setSelectedState, setSelectedDistrict]);

  return (
    <div className="bg-[var(--color-white)] rounded-2xl border border-[var(--color-gray)] shadow-sm overflow-hidden">
      {/* ---------------- Business Info Section ---------------- */}
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
          <div className="p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <Briefcase className="h-6 w-6 text-[var(--color-white)]" />
          </div>
          <div>
            <h3 className="text-lg  text-[var(--color-black)]">
              Business Information
            </h3>
            <p className="text-sm text-[var(--color-black)] opacity-60 mt-1 max-w-xl">
              Provide the official details of your establishment. This
              information will be visible on your profile.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          <FormInput
            name="shopName"
            label="Shop / Business Name"
            placeholder="e.g. Green Valley Agro"
            errors={errors?.shopName?.message}
          />

          <FormInput
            name="ownerName"
            label="Owner Name"
            placeholder="e.g. John Doe"
            errors={errors?.ownerName?.message}
          />

          <FormInput
            name="email"
            label="Email Address"
            placeholder="contact@example.com"
            type="email"
            required={false}
            errors={errors?.email?.message}
          />

          {/* Show Primary Contact only if creating new (per your logic) or always if needed */}
          {!data && (
            <FormInput
              name="contactNumberPrimary"
              label="Primary Contact Number"
              placeholder="e.g. 9876543210"
              type="phone"
              errors={errors?.contactNumberPrimary?.message}
            />
          )}

          <FormInput
            name="contactNumberAlternate"
            label="Alternate Contact (Optional)"
            placeholder="e.g. 9876543210"
            type="phone"
            required={false}
            errors={errors?.contactNumberAlternate?.message}
          />
        </div>
      </div>

      {/* ---------------- Divider with Label ---------------- */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-[var(--color-gray)]"></div>
        </div>
      </div>

      {/* ---------------- Address Section ---------------- */}
      <div className="p-6 sm:p-8 lg:p-10  bg-opacity-20">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-6">
          <div className="p-3 bg-[var(--color-secondary)] bg-opacity-10 rounded-xl w-fit">
            <MapPin className="h-6 w-6 text-[var(--color-white)]" />
          </div>
          <div>
            <h3 className="text-lg  text-[var(--color-black)]">
              Location Details
            </h3>
            <p className="text-sm text-[var(--color-black)] opacity-60 mt-1 max-w-xl">
              Select your region to help us connect you with nearby customers
              and logistics partners.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SingleSelectInput
            control={control}
            name="state"
            label="State"
            placeholder="Select State"
            options={states.map((s) => ({ label: s, value: s }))}
            onValueChange={(value) => {
              setSelectedState(value);
              setSelectedDistrict(null);
            }}
            error={errors?.state}
          />

          <SingleSelectInput
            control={control}
            name="district"
            label="District"
            placeholder="Select District"
            searchable
            options={districts.map((d) => ({ label: d, value: d }))}
            onValueChange={(value) => setSelectedDistrict(value)}
            disabled={!districts.length && !data?.district}
            error={errors?.district}
          />

          <SingleSelectInput
            control={control}
            name="tehsil"
            label="Tehsil"
            placeholder="Select Tehsil"
            searchable
            options={tehsils.map((t) => ({ label: t, value: t }))}
            disabled={!tehsils.length}
            error={errors?.tehsil}
          />

          {/* Full Width for Address lines */}
          <div className="md:col-span-2">
            <FormInput
              name="village"
              label="Street Address / Village"
              placeholder="e.g. Main Market, Near Bus Stand"
              errors={errors?.village?.message}
            />
          </div>

          <div className="md:col-span-1">
            <FormInput
              name="pincode"
              label="Pincode"
              placeholder="e.g. 190001"
              type="number"
              errors={errors?.pincode?.message}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
