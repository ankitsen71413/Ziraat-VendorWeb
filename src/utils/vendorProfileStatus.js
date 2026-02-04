// utils/vendorProfileStatus.ts
export const getVendorProductAccessStatus = ({
  profileData,
  licenseData,
  productsData,
  operationsData,
  financialData,
  supportData,
}) => {
  const sections = [
    profileData,
    licenseData,
    productsData,
    operationsData,
    financialData,
    supportData,
  ];
  console.log(productsData);
  console.log(licenseData);
  console.log(productsData);
  console.log(operationsData);
  console.log(financialData);
  console.log(supportData);

  const completedCount = sections.filter(Boolean).length;

  if (!licenseData) {
    return {
      allowed: false,
      reason: "LICENSE_REQUIRED",
      completedCount,
    };
  }

  if (completedCount < 4) {
    return {
      allowed: false,
      reason: "PROFILE_INCOMPLETE",
      completedCount,
    };
  }

  return {
    allowed: true,
    reason: "ALLOWED",
    completedCount,
  };
};
