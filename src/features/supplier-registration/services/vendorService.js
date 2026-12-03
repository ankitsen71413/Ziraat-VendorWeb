// ----------------------------------------------------
//  VENDOR PROFILE (Business Info)

import axiosInstance from "@/api/client/axiosInstance";
import { safeGet } from "@/helpers/safeGet";

// -----------------profile section-----------------------------------
export const getProfileSection = async (userId) =>
  safeGet(
    axiosInstance.get(
      `/api/core/userProfile/GetProfileByUserId?userId=${userId}`
    )
  );

 
  export const updateProfileSection = async ({  ...payload }) => {
    
  const res = await axiosInstance.put(
    `/api/core/userProfile/${payload.id}`,
    payload
  );
  return res.data;
};
//----------------------------
  
export const login = async (credentials) => {
  const { data } = await axiosInstance.post(
    "/api/core/account/login",
    { role: "vendor", ...credentials },
    { headers: { "Content-Type": "application/json" } }
  );
  return data;
};
// -----------------------User Profile-----------------------------

export const saveProfileSection = async (data) => {
  const response = await axiosInstance.post("/api/core/userProfile", {
    role: "vendor",
    ...data,
  });
  return response.data;
};


//  VENDOR PROFILE (Business Info)
// ----------------------------------------------------
export const saveVendorProfile = async (data) =>
  (await axiosInstance.post("/api/core/BusinessInformation", data)).data;

export const updateVendorProfile = async (data) =>
  (await axiosInstance.put(`/api/core/BusinessInformation/${data.id}`, data))
    .data;

export const deleteVendorProfile = async (vendorId) =>
  (await axiosInstance.delete(`/api/core/vendor/profile/${vendorId}`)).data;

export const getVendorProfile = async (vendorId) =>
  safeGet(
    axiosInstance.get(
      `/api/core/BusinessInformation/GetBusinessInformationByUserId?userId=${vendorId}`
    )
  );

// ----------------------------------------------------
//  LICENSE SECTION
// ----------------------------------------------------
export const saveVendorLicense = async (data) =>
  (await axiosInstance.post("/api/core/LicensingCompliance", data)).data;

export const updateVendorLicense = async (data) =>
  (
    await axiosInstance.patch(
      `/api/core/LicensingCompliance/${data.licensingId}`,
      data
    )
  ).data;

  //single license delete

export const deleteVendorLicense = async (licenseId) =>
  (await axiosInstance.delete(`/api/core/LicensingCompliance/license/${licenseId}`))
    .data;

    //entire license section delete

    export const deleteVendorLicenseSection = async (id) => {
  const response = await axiosInstance.delete(
    `/api/core/LicensingCompliance/${id}`
  );

  return response.data;
};

// ⬅️ SAFE GET
export const getVendorLicense = async (vendorId) =>
  safeGet(axiosInstance.get(`/api/core/LicensingCompliance/supplier/${vendorId}`));

// ----------------------------------------------------
//  PRODUCT PORTFOLIO
// ----------------------------------------------------
export const saveVendorProducts = async (data) =>
  (
    await axiosInstance.post(
      "/api/core/ProductPortfolio/save-productportfolio",
      data
    )
  ).data;

export const updateVendorProducts = async (data) =>
  (
    await axiosInstance.put(
      `/api/core/ProductPortfolio/${data.supplierProfileId}`,
      data
    )
  ).data;

export const deleteVendorProducts = async (vendorId) =>
  (await axiosInstance.delete(`/api/core/ProductPortfolio/${vendorId}`)).data;

// ⬅️ SAFE GET
export const getVendorProducts = async (vendorId) =>
  safeGet(
    axiosInstance.get(`/api/core/ProductPortfolio/by-supplier/${vendorId}`)
  );

// ----------------------------------------------------
//  INPUTS & BRANDS
// ----------------------------------------------------
export const getVendorInputs = async () =>
  safeGet(axiosInstance.get("/api/core/inputs"));

export const getVendorBrands = async (vendorId) =>
  safeGet(axiosInstance.get(`/api/core/vendor/brands/${vendorId}`));

// ----------------------------------------------------
//  OPERATIONS SECTION
// ----------------------------------------------------
export const saveVendorOperations = async (data) =>
  (
    await axiosInstance.post(
      "/api/core/OperationalDetails/save-operationalDetails",
      data
    )
  ).data;

export const updateVendorOperations = async (data) =>
  (
    await axiosInstance.put(
      `/api/core/OperationalDetails/${data.supplierProfileId}`,
      data
    )
  ).data;

export const deleteVendorOperations = async (vendorId) =>
  (await axiosInstance.delete(`/api/core/OperationalDetails/${vendorId}`)).data;

// ⬅️ SAFE GET
export const getVendorOperations = async (vendorId) =>
  safeGet(axiosInstance.get(`/api/core/OperationalDetails/${vendorId}`));

// ----------------------------------------------------



//--------------------Bank Details Section ----------------------

export const saveBankDetails = async ({ id, payload }) => {
  // ✅ 1. 'id' is used in the URL
  // ✅ 2. 'payload' is passed as the body (NOT the whole object)
  const { data } = await axiosInstance.post(
    `/api/core/FinancialPayment/${id}/bank-details`,
    payload 
  );
  return data;
};




export const updateBankDetails = async ({ id, bankDetailsId, payload }) => {
  const { data } = await axiosInstance.put(
    // ✅ Now using the destructured variables correctly
    `/api/core/FinancialPayment/${id}/bank-details/${bankDetailsId}`,
    payload
  );
  return data;
};


export const deleteBankAccount = async ({ id, bankDetailsId }) => {
  // id = Financial Profile ID (Parent)
  // bankDetailsId = Bank Row ID (Child)
  
  const { data } = await axiosInstance.delete(
    // ✅ Correct URL structure for deleting a specific nested item
    `/api/core/FinancialPayment/${id}/bank-details/${bankDetailsId}`
  );
  return data;
};

// // ⬅️ SAFE GET
// export const getVendorFinancial = async (vendorId) =>
//   safeGet(axiosInstance.get(`/api/core/FinancialPayment/${vendorId}`));



// ---------------------bank account toggle button-------------------------------


export const toggleBankStatus = async ({ id, bankDetailsId, isActive }) => {
  // id: Financial Profile ID (Parent)
  // bankDetailsId: The ID of the specific bank row
  // isActive: The boolean value to send
  
  // Note: I'm sending { isActive } as the body. 
  // If your backend expects just the boolean or a different key, adjust here.
  const { data } = await axiosInstance.patch(
    `/api/core/FinancialPayment/${id}/bank-details/${bankDetailsId}/toggle-status`,
    { isActive } 
  );
  return data;
};





//  ------------------------FINANCIAL SECTION------------------
export const saveVendorFinancial = async (data) =>
  (await axiosInstance.post("/api/core/FinancialPayment/save", data)).data;

// ⬅️ SAFE GET
export const getVendorFinancial = async (vendorId) =>
  safeGet(axiosInstance.get(`/api/core/FinancialPayment/${vendorId}`));


export const updateVendorFinancial = async (data) =>
  (
    await axiosInstance.post(
      `/api/core/FinancialPayment/save`, data)
  ).data;


export const deleteVendorFinancial = async (vendorId) =>
  (await axiosInstance.delete(`/api/core/FinancialPayment/${vendorId}`)).data;



// ----------------------------------------------------
//  SUPPORT SERVICES
// ----------------------------------------------------
export const saveVendorSupport = async (data) =>
  (await axiosInstance.post("/api/core/SupportServices/save-detailed", data))
    .data;

export const updateVendorSupport = async (data) =>
  (
    await axiosInstance.put(
      `/api/core/SupportServices/${data.supplierProfileId}`,
      data
    )
  ).data;

export const deleteVendorSupport = async (vendorId) =>
  (await axiosInstance.delete(`/api/core/SupportServices/${vendorId}`)).data;

// ⬅️ SAFE GET
export const getVendorSupport = async (vendorId) =>
  safeGet(axiosInstance.get(`/api/core/SupportServices/${vendorId}`));

// ----------------------------------------------------
//  VERIFICATION (READ-ONLY)
// ----------------------------------------------------
export const getVendorVerification = async (vendorId) =>
  safeGet(axiosInstance.get(`/api/core/vendor/verification/${vendorId}`));


export const userExists = async (user) => {
  const { data } = await axiosInstance.post(
    `/api/core/userProfile/CheckExistingEmailandPhoneNumber/`,
    { role: "vendor", ...user }
  );
  return data;
};