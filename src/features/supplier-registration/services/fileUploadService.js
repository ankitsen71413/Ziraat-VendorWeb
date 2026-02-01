import axiosInstance from "@/api/client/axiosInstance";

 
// export const uploadFile = async ({ file, UserType, UserId, FileCategory }) => {

  
//   console.log(file, "file...");
 
//   const formData = new FormData();
 
//   formData.append("File", {
//     uri: file.uri,
//     name: file.name,
//     type: file.mimeType || "application/octet-stream",
//   });
//   formData.append("UserType", UserType);
//   formData.append("UserId", UserId);
//   formData.append("FileCategory", FileCategory);
 
//   return axiosInstance.post("/api/FileUpload/upload", formData, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//     transformRequest: (data) => {
//       return data; // IMPORTANT: prevent Axios from transforming FormData
//     },
//   });
// };
 

// fileUploadService.js


export const uploadFile = async ({ file, UserType, UserId, FileCategory }) => {
  const formData = new FormData();

  // In Web, 'file' should be the actual File object from the input
  // If your 'file' variable is the object { uri, name, file }, 
  // make sure you are passing the actual File/Blob part.
  
  // If 'file' is the raw File object from <input type="file">:
  formData.append("File", file); 
  
  formData.append("UserType", UserType);
  formData.append("UserId", UserId);
  formData.append("FileCategory", FileCategory);

  return axiosInstance.post("/api/FileUpload/upload", formData, {
    headers: {
      // IMPORTANT: Let the browser set the Content-Type with the boundary automatically
      "Content-Type": undefined, 
    },
  });
};
export const deleteUploadedFile = async ({ blobName }) =>
  (
    await axiosInstance.post("/api/FileUpload/delete", {
      blobName,
    })
  ).data;