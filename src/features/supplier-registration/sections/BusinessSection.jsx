import { useEffect } from "react";
import { Briefcase, MapPin } from "lucide-react";

import FormInput from "@/components/shared/custom-inputs/FormInput";
import { useCascadingLocation } from "../hooks/useCascadingLocation";
import ContentWrapper from "@/components/shared/ContentWrapper";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";

export default function BusinessSection({ control, errors, data, register }) {
  const {
    states,
    districts,
    tehsils,
    setSelectedState,
    setSelectedDistrict,
  } = useCascadingLocation();

  useEffect(() => {
    if (data?.state) setSelectedState(data.state);
    if (data?.district) setSelectedDistrict(data.district);
  }, [data, setSelectedState, setSelectedDistrict]);

  return (
    <ContentWrapper topSpacing>
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-10">
      {/* ---------------- Business Info ---------------- */}
      <section>
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="h-5 w-5 text-primary" />
          <h3 className="text-sm font-semibold text-gray-900">
            Business Information
          </h3>
        </div>

        <p className="text-xs text-gray-600 max-w-2xl mb-6">
          Provide basic details about your shop or business for identification
          and communication purposes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormInput
            register={register}
            name="shopName"
            label="Shop / Business Name"
            errors={errors?.shopName?.message}
          />

          <FormInput
            register={register}
            name="ownerName"
            label="Owner Name"
            errors={errors?.ownerName?.message}
          />

          <FormInput
            register={register}
            name="email"
            label="Email"
            type="email"
            required={false}
            errors={errors?.email?.message}
          />

          <FormInput
            register={register}
            name="contactNumberPrimary"
            label="Business Contact Number"
            type="phone"
            errors={errors?.contactNumberPrimary?.message}
          />

          <FormInput
            register={register}
            name="contactNumberAlternate"
            label="Alternate Contact"
            type="phone"
            required={false}
            errors={errors?.contactNumberAlternate?.message}
          />
        </div>
      </section>

      {/* ---------------- Divider ---------------- */}
      <div className="h-px bg-gray-200" />

      {/* ---------------- Business Address ---------------- */}
      <section>
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-5 w-5 text-primary" />
          <h3 className="text-sm font-semibold text-gray-900">
            Business Address
          </h3>
        </div>

        <p className="text-xs text-gray-600 max-w-2xl mb-6">
          Enter the complete address of your shop or business location to ensure
          accurate records and communication.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SingleSelectInput
            control={control}
            name="state"
            label="State"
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
            searchable
            options={tehsils.map((t) => ({ label: t, value: t }))}
            disabled={!tehsils.length}
            error={errors?.tehsil}
          />

          <FormInput
            control={control}
            name="village"
            label="Shop Address"
            errors={errors?.village?.message}
          />

          <FormInput
            control={control}
            name="pincode"
            label="Pincode"
            type="phone"
            errors={errors?.pincode?.message}
          />
        </div>
      </section>
    </div>
    </ContentWrapper>
  );
}
