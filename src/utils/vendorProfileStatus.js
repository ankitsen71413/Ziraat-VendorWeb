// // utils/vendorProfileStatus.ts
// export const getVendorProductAccessStatus = ({
//   profileData,
//   licenseData,
//   productsData,
//   operationsData,
//   financialData,
//   supportData,
// }) => {
//   const sections = [
//     profileData,
//     licenseData,
//     productsData,
//     operationsData,
//     financialData,
//     supportData,
//   ];
//   // console.log(productsData);
//   // console.log(licenseData);
//   // console.log(productsData);
//   // console.log(operationsData);
//   // console.log(financialData);
//   // console.log(supportData);

//   const completedCount = sections.filter(Boolean).length;
//   // console.log(completedCount, "completed count");

//   if (!licenseData) {
//     return {
//       allowed: false,
//       reason: "LICENSE_REQUIRED",
//       completedCount,
//     };
//   }

//   if (completedCount < 5) {
//     return {
//       allowed: false,
//       reason: "PROFILE_INCOMPLETE",
//       completedCount,
//     };
//   }

//   return {
//     allowed: true,
//     reason: "ALLOWED",
//     completedCount,
//   };
// };
export const getVendorProductAccessStatus = ({
  profileData,
  licenseData,
  productsData,
  operationsData,
  financialData,
  supportData,
}) => {
  const isLicenseValid = !!licenseData?.licenses?.length;

  const sections = [
    profileData,
    isLicenseValid,
    productsData,
    operationsData,
    financialData,
    supportData,
  ];

  const completedCount = sections.filter(Boolean).length;

  if (!isLicenseValid) {
    return {
      allowed: false,
      reason: "LICENSE_REQUIRED",
      completedCount,
      licenseCompleted: false,
    };
  }

  if (completedCount < 5) {
    return {
      allowed: false,
      reason: "PROFILE_INCOMPLETE",
      completedCount,
      licenseCompleted: true,
    };
  }

  return {
    allowed: true,
    reason: "ALLOWED",
    completedCount,
    licenseCompleted: true,
  };
};
