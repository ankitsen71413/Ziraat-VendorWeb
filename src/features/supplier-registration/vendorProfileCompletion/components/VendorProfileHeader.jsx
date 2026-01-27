import { Camera, Feather, CheckCircle2 } from "lucide-react";
import { useRef } from "react";
import { toast } from "react-toastify";
import { useFileUploadMutation } from "../../hooks/useFileUpload";
import { useUpdateProfileMutation } from "../../hooks/vendorQueryHooks";

export default function VendorProfileHeader({ data, onEdit }) {
  const fileInputRef = useRef(null);

  const { mutateAsync: uploadFileAsync } = useFileUploadMutation();
  
  const { mutateAsync: updateProfile, isPending } =
    useUpdateProfileMutation();

  const name = data?.fullName || "NA";

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleProfilePicChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    try {
      // 1️⃣ Upload image
      const uploadRes = await uploadFileAsync({
        file,
        UserType: "supplier",
        UserId: data?.coreUserId,
        FileCategory: "profile",
      });

      const fileUrl = uploadRes?.data?.fileUrl;

      if (!fileUrl) {
        throw new Error("No file URL returned from upload");
      }

      console.log("UPLOADED FILE URL:", fileUrl);

      // 2️⃣ Update profilePic in USER PROFILE API
      await updateProfile({
        id: data.id,                    // 🔑 used in URL
        coreUserId: data.coreUserId,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        age: data.age,
        gender: data.gender,
        password: data.password,
        confirmPassword: data.confirmPassword,
        profilePic: fileUrl,            // ✅ UPDATED HERE
      });

      toast.success("Profile picture updated successfully");
    } catch (err) {
      console.error("Profile picture update failed:", err);
      toast.error("Failed to update profile picture");
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-2 w-full">
      {/* Avatar */}
      <div className="relative mb-5">
        <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-[var(--color-secondary)]">
          {data?.profilePic ? (
            <img
              src={data.profilePic}
              alt="Profile"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-black/80">
              <span className="text-4xl font-black text-">
                {initials}
              </span>
            </div>
          )}
        </div>

        {/* Camera Button */}
        <button
          type="button"
          onClick={handleCameraClick}
          disabled={isPending}
          className="absolute bottom-1 right-1 h-10 w-10 rounded-full bg-[var(--color-secondary)] text-white flex items-center justify-center border-4 border-white shadow-lg hover:bg-primary/90 disabled:opacity-50"
        >
          <Camera className="h-4 w-4" />
        </button>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleProfilePicChange}
        />
      </div>

      {/* Name */}
      <div className="text-center space-y-1">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-2xl font-bold capitalize">{name}</h2>
          <CheckCircle2 className="h-5 w-5 text-blue-500 fill-blue-50" />
        </div>

        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
          Registered Vendor
        </p>
      </div>

      {/* Edit button */}
      {onEdit && (
        <div className="mt-6">
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-5 py-2 rounded-full border font-bold hover:bg-black/5"
          >
            <Feather className="h-4 w-4 text-[var(--color-secondary)]" />
            Edit Details
          </button>
        </div>
      )}
    </div>
  );
}
