// // src/hooks/vendorQueryHooks.js

// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import {
//   deleteBankAccount,
//   deleteVendorFinancial,
//   deleteVendorLicense,
//   deleteVendorOperations,
//   deleteVendorProducts,
//   deleteVendorProfile,
//   deleteVendorSupport,
//   getProfileSection,
//   getVendorBrands,
//   getVendorFinancial,
//   getVendorInputs,
//   getVendorLicense,
//   getVendorOperations,
//   getVendorProducts,
//   getVendorProfile,
//   getVendorSupport,
//   getVendorVerification,
//   login,
//   saveBankDetails,
//   saveProfileSection,
//   saveVendorFinancial,
//   saveVendorLicense,
//   saveVendorOperations,
//   saveVendorProducts,
//   saveVendorProfile,
//   saveVendorSupport,
//   toggleBankStatus,
//   updateBankDetails,
//   updateProfileSection,
//   updateVendorFinancial,
//   updateVendorLicense,
//   updateVendorOperations,
//   updateVendorProducts,
//   updateVendorProfile,
//   updateVendorSupport,
//   userExists,
// } from "../services/vendorService";
// import { 
//  } from "react-toastify";

// export const useLoginMutation = () =>
//   useMutation({
//     mutationFn: login,
//   });

// export const useProfileMutation = () =>
//   useMutation({ mutationFn: saveProfileSection });

// export const useProfileQuery = (userId) =>
//   useQuery({
//     queryKey: ["profileSection", userId],
//     queryFn: () => getProfileSection(userId),
//     enabled: !!userId,
//   });

// export const useUpdateProfileMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: updateProfileSection,

//     onSuccess: (_, variables) => {
//       queryClient.setQueryData(
//         ["profileSection", variables.coreUserId],
//         (oldData) => {
//           if (!oldData) return oldData;

//           return {
//             ...oldData,
//             profilePic: variables.profilePic,
//           };
//         },
//       );
//     },
//   });
// };

// //bussiness Section

// export const useVendorProfileMutation = () =>
//   useMutation({ mutationFn: saveVendorProfile });

// export const useVendorProfileUpdateMutation = () =>
//   useMutation({ mutationFn: updateVendorProfile });

// export const useVendorProfileDeleteMutation = () =>
//   useMutation({ mutationFn: deleteVendorProfile });

// export const useVendorProfileQuery = (userId) =>
//   useQuery({
//     queryKey: ["vendorBusinessProfile", userId],
//     queryFn: () => getVendorProfile(userId),
//     enabled: !!userId,
//   });

// // ----------------------------------------------------
// // 📜 LICENSE & COMPLIANCE
// // ----------------------------------------------------
// export const useVendorLicenseQuery = (vendorId) =>
//   useQuery({
//     queryKey: ["vendorLicense", vendorId],
//     queryFn: () => getVendorLicense(vendorId),
//     enabled: !!vendorId,
//   });

// export const useVendorLicenseMutation = () =>
//   useMutation({ mutationFn: saveVendorLicense });

// export const useVendorLicenseUpdateMutation = () =>
//   useMutation({ mutationFn: updateVendorLicense });

// export const useVendorLicenseDeleteMutation = () =>
//   useMutation({ mutationFn: deleteVendorLicense });

// // ----------------------------------------------------
// // 🛒 PRODUCT PORTFOLIO
// // ----------------------------------------------------
// export const useVendorProductsQuery = (vendorId) =>
//   useQuery({
//     queryKey: ["vendorProducts", vendorId],
//     queryFn: () => getVendorProducts(vendorId),
//     enabled: !!vendorId,
//   });

// export const useVendorProductsMutation = () =>
//   useMutation({ mutationFn: saveVendorProducts });

// export const useVendorProductsUpdateMutation = () =>
//   useMutation({ mutationFn: updateVendorProducts });

// export const useVendorProductsDeleteMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: deleteVendorProducts,
//     onSuccess: () => {
//       queryClient.invalidateQueries({
//         queryKey: ["vendorProductDelete"],
//       });
//     },
//   });
// };

// //////////////////////////////////////////////////

// export const useVendorInputsQuery = () =>
//   useQuery({
//     queryKey: ["vendorInputs"],
//     queryFn: getVendorInputs,
//   });

// export const useVendorBrandsQuery = (vendorId) =>
//   useQuery({
//     queryKey: ["vendorBrands", vendorId],
//     queryFn: () => getVendorBrands(vendorId),
//     enabled: !!vendorId, // only fetch when vendorId exists
//   });

// // ----------------------------------------------------
// // ⚙️ OPERATIONAL DETAILS
// // ----------------------------------------------------
// export const useVendorOperationsQuery = (vendorId) =>
//   useQuery({
//     queryKey: ["vendorOperations", vendorId],
//     queryFn: () => getVendorOperations(vendorId),
//     enabled: !!vendorId,
//   });

// export const useVendorOperationsMutation = () =>
//   useMutation({ mutationFn: saveVendorOperations });

// export const useVendorOperationsUpdateMutation = () =>
//   useMutation({ mutationFn: updateVendorOperations });

// export const useVendorOperationsDeleteMutation = () =>
//   useMutation({ mutationFn: deleteVendorOperations });

// //-------------------Bank Details Section----------------

// export const useSaveBankDetailsMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: saveBankDetails,
//     onSuccess: (_, variables) => {
//       queryClient.invalidateQueries(["bankDetails", variables.vendorId]);
//     },
//   });
// };

// export const useUpdateBankDetailsMutation = () =>
//   useMutation({ mutationFn: updateBankDetails });

// export const useBankAccountDeleteMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: deleteBankAccount,
//     onSuccess: () => {
//       // Refresh the financial data to remove the deleted row from UI
//       queryClient.invalidateQueries(["vendorFinancial"]);
//       toast.success("Bank account deleted successfully");
//     },
//     onError: (error) => {
//       console.error(error);
//       toast.error(error?.response?.data?.message || "Failed to delete account");
//     },
//   });
// };

// // -----------------------bank account toggle buttton-----------------------------

// export const useToggleBankStatusMutation = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: toggleBankStatus,
//     onSuccess: () => {
//       // Refresh the list immediately after success
//       queryClient.invalidateQueries(["vendorFinancial"]);
//     },
//   });
// };

// // 💰 FINANCIAL SECTION

// export const useVendorFinancialQuery = (vendorId) =>
//   useQuery({
//     queryKey: ["vendorFinancial", vendorId],
//     queryFn: () => getVendorFinancial(vendorId),
//     enabled: !!vendorId,
//   });

// export const useVendorFinancialMutation = () =>
//   useMutation({ mutationFn: saveVendorFinancial });

// export const useVendorFinancialUpdateMutation = () =>
//   useMutation({ mutationFn: updateVendorFinancial });

// export const useVendorFinancialDeleteMutation = () =>
//   useMutation({ mutationFn: deleteVendorFinancial });

// // ----------------------------------------------------
// // 🧑‍🌾 SUPPORT & SERVICES
// // ----------------------------------------------------
// export const useVendorSupportQuery = (vendorId) =>
//   useQuery({
//     queryKey: ["vendorSupport", vendorId],
//     queryFn: () => getVendorSupport(vendorId),
//     enabled: !!vendorId,
//   });

// export const useVendorSupportMutation = () =>
//   useMutation({ mutationFn: saveVendorSupport });

// export const useVendorSupportUpdateMutation = () =>
//   useMutation({ mutationFn: updateVendorSupport });

// export const useVendorSupportDeleteMutation = () =>
//   useMutation({ mutationFn: deleteVendorSupport });

// // ----------------------------------------------------
// // 🔍 VERIFICATION – READ ONLY
// // ----------------------------------------------------
// export const useVendorVerificationQuery = (vendorId) =>
//   useQuery({
//     queryKey: ["vendorVerification", vendorId],
//     queryFn: () => getVendorVerification(vendorId),
//     enabled: !!vendorId,
//   });

// export const useCheckUserExists = () => useMutation({ mutationFn: userExists });
// src/hooks/vendorQueryHooks.js

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteBankAccount,
  deleteVendorFinancial,
  deleteVendorLicense,
  deleteVendorLicenseSection,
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
  toggleBankStatus,
  updateBankDetails,
  updateProfileSection,
  updateVendorFinancial,
  updateVendorLicense,
  updateVendorOperations,
  updateVendorProducts,
  updateVendorProfile,
  updateVendorSupport,
  userExists,
} from "../services/vendorService";
import { toast } from "react-toastify";

/* ----------------------------------------------------
   🔁 SHARED INVALIDATION HELPER
---------------------------------------------------- */
const invalidateVendorQueries = (queryClient, vendorId) => {
  queryClient.invalidateQueries({
    queryKey: ["vendorBusinessProfile", vendorId],
  });
  queryClient.invalidateQueries({ queryKey: ["vendorLicense", vendorId] });
  queryClient.invalidateQueries({ queryKey: ["vendorProducts", vendorId] });
  queryClient.invalidateQueries({ queryKey: ["vendorOperations", vendorId] });
  queryClient.invalidateQueries({ queryKey: ["vendorFinancial", vendorId] });
  queryClient.invalidateQueries({ queryKey: ["vendorSupport", vendorId] });
};

/* ----------------------------------------------------
   🔐 AUTH
---------------------------------------------------- */
export const useLoginMutation = () =>
  useMutation({
    mutationFn: login,
  });

/* ----------------------------------------------------
   👤 PROFILE SECTION
---------------------------------------------------- */
export const useProfileMutation = () =>
  useMutation({ mutationFn: saveProfileSection });

export const useProfileQuery = (userId) =>
  useQuery({
    queryKey: ["profileSection", userId],
    queryFn: () => getProfileSection(userId),
    enabled: !!userId,
  });

export const useUpdateProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfileSection,
    onSuccess: (_, variables) => {
      queryClient.setQueryData(
        ["profileSection", variables.coreUserId],
        (oldData) =>
          oldData ? { ...oldData, profilePic: variables.profilePic } : oldData,
      );
    },
  });
};

/* ----------------------------------------------------
   🏢 VENDOR BUSINESS PROFILE
---------------------------------------------------- */
export const useVendorProfileMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveVendorProfile,
    onSuccess: (_, variables) => {
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useVendorProfileUpdateMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateVendorProfile,
    onSuccess: (_, variables) => {
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useVendorProfileDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVendorProfile,
    onSuccess: (_, variables) => {
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useVendorProfileQuery = (userId) =>
  useQuery({
    queryKey: ["vendorBusinessProfile", userId],
    queryFn: () => getVendorProfile(userId),
    enabled: !!userId,
  });

/* ----------------------------------------------------
   📜 LICENSE & COMPLIANCE
---------------------------------------------------- */
export const useVendorLicenseQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorLicense", vendorId],
    queryFn: () => getVendorLicense(vendorId),
    enabled: !!vendorId,
  });

export const useVendorLicenseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveVendorLicense,
    onSuccess: (_, variables) => {
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useVendorLicenseUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorLicense });

//single license section deletion 

export const useVendorLicenseDeleteMutation = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: deleteVendorLicense,

    onSuccess: (_, licenseId) => {

      // console.log(
      //   "✅ Licence Deleted:",
      //   licenseId
      // );

      queryClient.invalidateQueries([
        "VendorLicense"
      ]);

    },

  });

};


//entire license section delete

export const useVendorLicenseSectionDeleteMutation = () => {

  const queryClient = useQueryClient();

  return useMutation({

    mutationFn: deleteVendorLicenseSection,

    onSuccess: (_, variables) => {

      // console.log(
      //   "✅ License Section Deleted:",
      //   variables
      // );

      /* SAME LOGIC AS SUPPORT */

      queryClient.invalidateQueries([
        "vendor-license",
        variables.vendorId,
      ]);

      /* GLOBAL INVALIDATION */

      invalidateVendorQueries(
        queryClient,
        variables.vendorId
      );

      toast.success(
        "Licence section deleted successfully"
      );

    },

    onError: (error) => {

      console.error(
        "❌ Licence Section Delete Failed:",
        error
      );

      toast.error(
        "Failed to delete licence section"
      );

    },

  });

};

/* ----------------------------------------------------
   🛒 PRODUCTS
---------------------------------------------------- */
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

export const useVendorProductsDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVendorProducts,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["VendorProducts", variables.vendorId]);
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

/* ----------------------------------------------------
   📦 INPUTS & BRANDS
---------------------------------------------------- */
export const useVendorInputsQuery = () =>
  useQuery({
    queryKey: ["vendorInputs"],
    queryFn: getVendorInputs,
  });

export const useVendorBrandsQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorBrands", vendorId],
    queryFn: () => getVendorBrands(vendorId),
    enabled: !!vendorId,
  });

/* ----------------------------------------------------
   ⚙️ OPERATIONS
---------------------------------------------------- */
export const useVendorOperationsQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorOperations", vendorId],
    queryFn: () => getVendorOperations(vendorId),
    enabled: !!vendorId,
  });

export const useVendorOperationsMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveVendorOperations,
    onSuccess: (_, variables) => {
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useVendorOperationsUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorOperations });

export const useVendorOperationsDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVendorOperations,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["VendorOperations", variables.vendorId]);
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

/* ----------------------------------------------------
   💰 FINANCIAL & BANK
---------------------------------------------------- */
export const useVendorFinancialQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorFinancial", vendorId],
    queryFn: () => getVendorFinancial(vendorId),
    enabled: !!vendorId,
  });

export const useVendorFinancialMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveVendorFinancial,
    onSuccess: (_, variables) => {
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useVendorFinancialUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorFinancial });

export const useVendorFinancialDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVendorFinancial,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["VendorFinancial", variables.vendorId]);
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useSaveBankDetailsMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveBankDetails,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["bankDetails", variables.vendorId]);
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useUpdateBankDetailsMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBankDetails,

    onSuccess: (_, variables) => {
      // invalidate financial data
      queryClient.invalidateQueries(["vendorFinancial"]);

      // invalidate vendor related queries
      invalidateVendorQueries(queryClient, variables.vendorId);

      // toast.success("Bank details updated successfully");
    },

    // onError: (error) => {
    //   toast.error(
    //     error?.response?.data?.message || "Failed to update bank details",
    //   );
    // },
  });
};

export const useBankAccountDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBankAccount,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["vendorFinancial"]);
      invalidateVendorQueries(queryClient, variables.vendorId);
      toast.success("Bank account deleted successfully");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to delete account");
    },
  });
};

export const useToggleBankStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleBankStatus,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["vendorFinancial"]);
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

/* ----------------------------------------------------
   🧑‍🌾 SUPPORT
---------------------------------------------------- */
export const useVendorSupportQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorSupport", vendorId],
    queryFn: () => getVendorSupport(vendorId),
    enabled: !!vendorId,
  });

export const useVendorSupportMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveVendorSupport,
    onSuccess: (_, variables) => {
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

export const useVendorSupportUpdateMutation = () =>
  useMutation({ mutationFn: updateVendorSupport });

export const useVendorSupportDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVendorSupport,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["VendorSupport", variables.vendorId]);
      invalidateVendorQueries(queryClient, variables.vendorId);
    },
  });
};

/* ----------------------------------------------------
   🔍 VERIFICATION
---------------------------------------------------- */
export const useVendorVerificationQuery = (vendorId) =>
  useQuery({
    queryKey: ["vendorVerification", vendorId],
    queryFn: () => getVendorVerification(vendorId),
    enabled: !!vendorId,
  });

export const useCheckUserExists = () => useMutation({ mutationFn: userExists });
