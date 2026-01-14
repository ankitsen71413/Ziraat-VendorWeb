import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import ChipInput from "@/components/shared/form/inputs/ChipInput";
import ContentWrapper from "@/components/shared/ContentWrapper";
import SingleSelectInput from "@/components/shared/form/inputs/SingleSelectInput";
import FormInput from "@/components/shared/custom-inputs/FormInput";

export default function OperationalSection({ control, errors }) {
  const { setValue } = useFormContext();

  const deliveryServiceAvailable = useWatch({
    control,
    name: "deliveryServiceAvailable",
  });

  useEffect(() => {
    if (deliveryServiceAvailable === "no") {
      setValue("serviceArea", []);
    }
  }, [deliveryServiceAvailable, setValue]);

  return (
    <ContentWrapper topSpacing>
        <div style={container}>
      {/* Business Experience */}
      <Section title="Business Experience">
        <FormInput
          control={control}
          name="yearsInBusiness"
          label="Years in Business"
          type="phone"
          errors={errors?.yearsInBusiness?.message}
        />
      </Section>

      {/* Company Tie-ups */}
      <Section title="Company Associations">
        <ChipInput
          control={control}
          name="companyTieups"
          label="Company Tie-ups (if any)"
          placeholder="Add company name and press Enter"
          error={errors?.companyTieups}
        />
      </Section>

      {/* Delivery */}
      <Section title="Delivery & Operations">
        <SingleSelectInput
          control={control}
          name="deliveryServiceAvailable"
          label="Delivery Service Available"
          modalLabel="Delivery Service"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          error={errors?.deliveryServiceAvailable}
        />

        {deliveryServiceAvailable === "yes" && (
          <div style={{ marginTop: 16 }}>
            <ChipInput
              control={control}
              name="serviceArea"
              label="Service Areas"
              placeholder="Add area and press Enter"
              error={errors?.serviceArea}
              required
            />
          </div>
        )}
      </Section>

      {/* Sales */}
      <Section title="Sales Information">
        <FormInput
          control={control}
          name="avgMonthlySalesVolume"
          label="Average Monthly Sales Volume"
          type="phone"
          errors={errors?.avgMonthlySalesVolume?.message}
          optional
        />
      </Section>
    </div>
    </ContentWrapper>
  
  );
}

/* ---------------- Section Wrapper ---------------- */

function Section({ title, children }) {
  return (
    <div style={sectionCard}>
      <div style={sectionHeader}>
        <span style={sectionAccent} />
        <h4 style={sectionTitle}>{title}</h4>
      </div>
      {children}
    </div>
  );
}

/* ---------------- styles ---------------- */

const container = {
  display: "flex",
  flexDirection: "column",
  gap: 24,
};

const sectionCard = {
  background: "#fff",
  borderRadius: 12,
  padding: 20,
  border: "1px solid #eee",
};

const sectionHeader = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  marginBottom: 16,
};

const sectionAccent = {
  width: 4,
  height: 18,
  background: "#1976d2",
  borderRadius: 2,
};

const sectionTitle = {
  fontSize: 15,
  fontWeight: 600,
  margin: 0,
  color: "#222",
};
