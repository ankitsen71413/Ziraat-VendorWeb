// src/hooks/vendorQueryHooks.js

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteVendorFinancial,
  deleteVendorLicense,
  deleteVendorOperations,
  deleteVendorProducts,
  deleteVendorProfile,
  deleteVendorSupport,
  getProfileSection,
  getVendorBrands,
  getVendorFinancial,
  getVendorInputs,
  getVendorLicense,
  getVendorOperations,
  getVendorProducts,
  getVendorProfile,
  getVendorSupport,
  getVendorVerification,
  login,
  saveBankDetails,
  saveProfileSection,
  saveVendorFinancial,
  saveVendorLicense,
  saveVendorOperations,
  saveVendorProducts,
  saveVendorProfile,
  saveVendorSupport,
  updateProfileSection,
  updateVendorFinancial,
  updateVendorLicense,
  updateVendorOperations,
  updateVendorProducts,
  updateVendorProfile,
  updateVendorSupport,
  userExists,
} from "../services/vendorService";



  export const useLoginMutation = () =>
  useMutation({
    mutationFn: login,
  });

  export const useProfileMutation = () =>
  useMutation({ mutationFn: saveProfileSection });

//user profile section
   export const useProfileQuery = (userId) =>
  useQuery({
    queryKey: ["profileSection", userId],
    queryFn: () => getProfileSection(userId),
    enabled: !!userId,
  });

   
  //update profile section
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { updateProfileSection } from "../services/profileService";

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfileSection,

    onSuccess: (_, variables) => {
      // variables = payload passed to mutate()

      queryClient.setQueryData(
        ["profileSection", variables.coreUserId],
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            profilePic: variables.profilePic, // 👈 instant UI update
          };
        }
      );
    },
  });
};


  //bussiness Section

export const useVendorProfileMutation = () =>
  useMutation({ mutationFn: saveVendorProfile });

export const useVendorProfileUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorProfile });

export const useVendorProfileDeleteMutation = () =>
  useMutation({ mutationFn: deleteVendorProfile });

export const useVendorProfileQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorProfile", vendorId],
    queryFn: () => getVendorProfile(vendorId),
    enabled: !!vendorId,
  });


 

// ----------------------------------------------------
// 📜 LICENSE & COMPLIANCE
// ----------------------------------------------------
export const useVendorLicenseQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorLicense", vendorId],
    queryFn: () => getVendorLicense(vendorId),
    enabled: !!vendorId,
  });

export const useVendorLicenseMutation = () =>
  useMutation({ mutationFn: saveVendorLicense });

export const useVendorLicenseUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorLicense });

export const useVendorLicenseDeleteMutation = () =>
  useMutation({ mutationFn: deleteVendorLicense });

// ----------------------------------------------------
// 🛒 PRODUCT PORTFOLIO
// ----------------------------------------------------
export const useVendorProductsQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorProducts", vendorId],
    queryFn: () => getVendorProducts(vendorId),
    enabled: !!vendorId,
  });

export const useVendorProductsMutation = () =>
  useMutation({ mutationFn: saveVendorProducts });

export const useVendorProductsUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorProducts });

export const useVendorProductsDeleteMutation = () =>
  useMutation({ mutationFn: deleteVendorProducts });

//////////////////////////////////////////////////

export const useVendorInputsQuery = () =>
  useQuery({
    queryKey: ["vendorInputs"],
    queryFn: getVendorInputs,
  });

export const useVendorBrandsQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorBrands", vendorId],
    queryFn: () => getVendorBrands(vendorId),
    enabled: !!vendorId, // only fetch when vendorId exists
  });

// ----------------------------------------------------
// ⚙️ OPERATIONAL DETAILS
// ----------------------------------------------------
export const useVendorOperationsQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorOperations", vendorId],
    queryFn: () => getVendorOperations(vendorId),
    enabled: !!vendorId,
  });

export const useVendorOperationsMutation = () =>
  useMutation({ mutationFn: saveVendorOperations });

export const useVendorOperationsUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorOperations });

export const useVendorOperationsDeleteMutation = () =>
  useMutation({ mutationFn: deleteVendorOperations });


//-------------------Bank Details Section---------------- 



export const useSaveBankDetailsMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveBankDetails,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries([
        "bankDetails",
        variables.vendorId,
      ]);
    },
  });
};

// export const updateBankDetailsMutation = () =>
//   useMutation({ mutationFn: updateBankDetails });

// export const useVendorFinancialUpdateMutation = () =>
//   useMutation({ mutationFn: updateVendorFinancial });

// export const useVendorFinancialDeleteMutation = () =>
//   useMutation({ mutationFn: deleteVendorFinancial });

// ----------------------------------------------------






// 💰 FINANCIAL SECTION

export const useVendorFinancialQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorFinancial", vendorId],
    queryFn: () => getVendorFinancial(vendorId),
    enabled: !!vendorId,
  });

export const useVendorFinancialMutation = () =>
  useMutation({ mutationFn: saveVendorFinancial });

export const useVendorFinancialUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorFinancial });

export const useVendorFinancialDeleteMutation = () =>
  useMutation({ mutationFn: deleteVendorFinancial });

// ----------------------------------------------------
// 🧑‍🌾 SUPPORT & SERVICES
// ----------------------------------------------------
export const useVendorSupportQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorSupport", vendorId],
    queryFn: () => getVendorSupport(vendorId),
    enabled: !!vendorId,
  });

export const useVendorSupportMutation = () =>
  useMutation({ mutationFn: saveVendorSupport });

export const useVendorSupportUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorSupport });

export const useVendorSupportDeleteMutation = () =>
  useMutation({ mutationFn: deleteVendorSupport });

// ----------------------------------------------------
// 🔍 VERIFICATION – READ ONLY
// ----------------------------------------------------
export const useVendorVerificationQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorVerification", vendorId],
    queryFn: () => getVendorVerification(vendorId),
    enabled: !!vendorId,
  });

  export const useCheckUserExists = () => useMutation({ mutationFn: userExists });
