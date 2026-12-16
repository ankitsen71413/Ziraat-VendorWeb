import {
  Camera,
  Feather,
  CheckCircle2,
  Trash2,
  Pencil,
  X,
  Loader2,
  Phone,
  Mail,
  CheckCircle2Icon,
  Cake,
  Calendar,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useFileUploadMutation } from "../../hooks/useFileUpload";
import { useUpdateProfileMutation } from "../../hooks/vendorQueryHooks";
import ConfirmDeleteModal from "./ConfirmDeleteModal";
import useIsMobile from "@/hooks/useInMobile";

export default function VendorProfileHeader({ data, onEdit, onProfilePicUploaded, isVerified = false }) {
  const fileInputRef = useRef(null);

  const isMobile = useIsMobile(1024);

  const [showMenu, setShowMenu] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showImagePreview, setShowImagePreview] = useState(false);

  const { mutateAsync: uploadFileAsync } = useFileUploadMutation();
  const { mutateAsync: updateProfile, isPending: isUpdating } =
    useUpdateProfileMutation();

  const isLoading = isUploading || isUpdating;

  const name = data?.fullName || "NA";
  const phone = data?.phone || "NA";

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const hasImage = !!data?.profilePic;

  useEffect(() => {
    const closeMenu = () => setShowMenu(false);
    if (showMenu) window.addEventListener("click", closeMenu);
    return () => window.removeEventListener("click", closeMenu);
  }, [showMenu]);

  // ---------- HANDLERS ----------

  const handleMainButtonClick = (e) => {
    e.stopPropagation();
    if (isLoading) return;

    if (!hasImage) {
      fileInputRef.current?.click();
    } else {
      setShowMenu((prev) => !prev);
    }
  };

  const handleChangePhotoClick = (e) => {
    e.stopPropagation();
    setShowMenu(false);
    fileInputRef.current?.click();
  };

  const handleRemoveClick = (e) => {
    e.stopPropagation();
    setShowMenu(false);
    setIsDeleteModalOpen(true);
  };

  const confirmRemoveProfilePic = async () => {
    try {
      await updateProfile({
        id: data.id,
        ...data,
        profilePic: "",
      });
      toast.success("Profile picture removed");
      setIsDeleteModalOpen(false);
      if (onProfilePicUploaded) onProfilePicUploaded();
    } catch (err) {
      toast.error("Failed to remove picture");
    }
  };

  const handleProfilePicChange = async (e) => {
    console.log("handleProfilePicChange fired", e.target.files);
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const uploadRes = await uploadFileAsync({
        file,
        UserType: "supplier",
        UserId: data?.coreUserId,
        FileCategory: "profile",
      });

      // uploadRes is now the raw Cloudinary URL string itself
      const fileUrl =
        typeof uploadRes === "string"
          ? uploadRes
          : uploadRes?.data && typeof uploadRes.data === "string"
            ? uploadRes.data
            : uploadRes?.fileUrl || uploadRes?.url || uploadRes?.data?.fileUrl;

      if (!fileUrl) throw new Error("Upload failed");

      await updateProfile({
        id: data.id,
        ...data,
        profilePic: fileUrl,
      });

      toast.success("Profile picture updated");
      if (onProfilePicUploaded) onProfilePicUploaded();
    } catch (err) {
      toast.error("Failed to update picture");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div
      style={
        !isMobile
          ? {
              boxShadow:
                "0px 0px 0px 1px rgba(0, 0, 0, 0.02), 0px 8px 24px 0px rgba(0, 0, 0, 0.1)",
            }
          : {}
      }
      className="flex flex-col items-center justify-start py-6 lg:py-8 border border-gray-100 rounded-2xl bg-white transition-shadow duration-300 w-full"
    >
      <div className="relative mb-4 md:mb-6 group">
        {/* Profile Circle */}
        <div className="h-28 w-28 md:h-36 md:w-36 rounded-full overflow-hidden bg-gray-100 relative z-20 transition-all duration-500">
          {isLoading && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px]">
              <Loader2 className="h-8 w-8 md:h-10 md:w-10 text-white animate-spin" />
            </div>
          )}

          {hasImage ? (
            <img
              src={data.profilePic}
              alt="Profile"
              onClick={() => setShowImagePreview(true)}
              className="h-full w-full object-cover lg:group-hover:scale-105 transition-transform duration-500 cursor-pointer"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-black/80">
              <span className="text-3xl md:text-5xl lg:text-6xl font-black text-white">
                {initials}
              </span>
            </div>
          )}
        </div>

        <div className="absolute bottom-1 right-1 md:bottom-0 md:right-0 z-30 flex items-center">
          {/* Main Icon Button */}
          <button
            type="button"
            onClick={handleMainButtonClick}
            disabled={isLoading}
            className={`
              relative z-20 
              h-9 w-9 md:h-11 md:w-11 lg:h-12 lg:w-12
              rounded-full bg-[var(--color-secondary)] text-white 
              flex items-center justify-center border-[3px] md:border-4 border-white shadow-lg 
              transition-all duration-300 hover:scale-105 active:scale-95
              disabled:opacity-70 disabled:cursor-not-allowed
              ${showMenu ? "rotate-90" : "rotate-0"} 
            `}
          >
            {hasImage ? (
              showMenu ? (
                <X className="h-3.5 w-3.5 md:h-5 md:w-5" />
              ) : (
                <Pencil className="h-3.5 w-3.5 md:h-5 md:w-5" />
              )
            ) : (
              <Camera className="h-3.5 w-3.5 md:h-5 md:w-5" />
            )}
          </button>

          {/* Sliding Side Menu (CLICK ONLY – hover removed) */}
          {hasImage && !isLoading && (
            <div
              onClick={(e) => e.stopPropagation()}
              className={`
                absolute right-1/2 top-1/2 -translate-y-1/2 h-9 md:h-11
                flex items-center gap-1 md:gap-2 bg-white pl-6 pr-2 md:pl-8 md:pr-3 rounded-full shadow-md border border-gray-100
                transition-all duration-300 ease-out origin-right z-10
                ${
                  showMenu
                    ? "opacity-100 w-max translate-x-[100%] pointer-events-auto"
                    : "opacity-0 w-0 translate-x-0 pointer-events-none"
                }
              `}
            >
              <button
                type="button"
                onClick={handleChangePhotoClick}
                className="p-1.5 md:p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                title="Change Photo"
              >
                <Camera className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2.5} />
              </button>

              <div className="w-[1px] h-3 md:h-5 bg-gray-300"></div>

              <button
                type="button"
                onClick={handleRemoveClick}
                className="p-1.5 md:p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                title="Remove Photo"
              >
                <Trash2 className="w-4 h-4 md:w-5 md:h-5" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>

        {/* Hidden Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          disabled={isLoading}
          onChange={handleProfilePicChange}
        />
      </div>

      {/* Name & Details */}
      <div className="w-full py-0 md:py-6">
        <div className="flex items-center justify-center gap-2 min-w-0 w-full">
          <h2 className="text-md md:text-xl lg:text-2xl font-semibold text-gray-900 capitalize break-words text-center min-w-0">
            {name || "N/A"}
          </h2>

          {isVerified && (
            <CheckCircle2Icon className="h-5 w-5 md:h-6 md:w-6 text-blue-500 flex-shrink-0" />
          )}
        </div>

        {/* Divider */}
        <div className="my-3 h-px w-full" />

        {/* Details */}
        <div className="space-y-2 text-center">
          {/* Phone */}
          <p className="text-sm md:text-base font-medium text-gray-700 flex items-center justify-center gap-1 mb-2">
            <Phone className="h-4 w-4 text-gray-400" />
            +91 {phone || "N/A"}
          </p>

          {/* Email + Age (same line) */}
          <div className="flex items-center justify-center gap-4 ">
            <p className="text-xs md:text-sm text-gray-600 flex items-center gap-1 break-all">
              <Mail className="h-4 w-4 text-gray-400" />
              {data?.email && !/(?:@|\.)cod(?:e?s?)trix\.com$/i.test(data.email)
                ? data.email
                : "-"}
            </p>

            <p className="text-xs md:text-sm text-gray-600 flex items-center gap-1 whitespace-nowrap">
              <Calendar className="h-4 w-4 text-gray-400" />
              Age: {data?.age || "N/A"}
            </p>
          </div>
        </div>
      </div>

      {/* Edit Details Button */}
      {onEdit && (
        <div className="mt-6 md:mt-2">
          <button
            onClick={onEdit}
            disabled={isLoading}
            className="flex items-center gap-2 px-5 py-2 md:px-8 md:py-2.5 rounded-full border border-gray-300 text-sm md:text-base text-gray-700 hover:bg-black/5 hover:border-gray-400 transition-all active:scale-95 disabled:opacity-50"
          >
            <Pencil className="h-4 w-4 md:h-5 md:w-5 text-[var(--color-secondary)]" />
            Edit Details
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        visible={isDeleteModalOpen}
        title="Remove Profile Picture"
        description="Are you sure you want to remove your profile picture? This will reset it to your initials."
        confirmText="Remove"
        cancelText="Keep"
        onConfirm={confirmRemoveProfilePic}
        onCancel={() => setIsDeleteModalOpen(false)}
        loading={isLoading}
      />
      {showImagePreview && (
        <div className="fixed inset-0 z-[999] bg-black flex items-center justify-center">
          {/* Close button — WhatsApp style */}
          <button
            onClick={() => setShowImagePreview(false)}
            className="absolute top-4 right-4 text-white hover:bg-white/10 rounded-full p-2 transition"
          >
            <X size={22} />
          </button>

          {/* Image */}
          <img
            src={data.profilePic}
            alt="Preview"
            className="max-h-full max-w-full object-contain select-none"
          />
        </div>
      )}
    </div>
  );
}
