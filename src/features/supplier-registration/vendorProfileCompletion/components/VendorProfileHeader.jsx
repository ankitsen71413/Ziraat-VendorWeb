import {
  Camera,
  Feather,
  CheckCircle2,
  Trash2,
  Pencil,
  X,
  Loader2,
} from "lucide-react"; // 1. Import Loader2
import { useRef, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useFileUploadMutation } from "../../hooks/useFileUpload";
import { useUpdateProfileMutation } from "../../hooks/vendorQueryHooks";
import ConfirmDeleteModal from "./ConfirmDeleteModal";

export default function VendorProfileHeader({ data, onEdit }) {
  const fileInputRef = useRef(null);

  const [showMenu, setShowMenu] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // 2. Local state for file upload process
  const [isUploading, setIsUploading] = useState(false);

  const { mutateAsync: uploadFileAsync } = useFileUploadMutation();
  const { mutateAsync: updateProfile, isPending: isUpdating } =
    useUpdateProfileMutation();

  // 3. Combined loading state (Upload + API Update)
  const isLoading = isUploading || isUpdating;

  const name = data?.fullName || "NA";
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

  // --- HANDLERS ---

  const handleMainButtonClick = (e) => {
    e.stopPropagation();
    if (isLoading) return; // Prevent clicks while loading

    if (!hasImage) {
      fileInputRef.current?.click();
    } else {
      setShowMenu((prev) => !prev);
    }
  };

  const handleChangePhotoClick = (e) => {
    e.stopPropagation();
    fileInputRef.current?.click();
    setShowMenu(false);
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
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove picture");
    }
  };

  const handleProfilePicChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 4. Set uploading state to true
    setIsUploading(true);

    try {
      const uploadRes = await uploadFileAsync({
        file,
        UserType: "supplier",
        UserId: data?.coreUserId,
        FileCategory: "profile",
      });

      const fileUrl = uploadRes?.data?.fileUrl;
      if (!fileUrl) throw new Error("Upload failed");

      await updateProfile({
        id: data.id,
        ...data,
        profilePic: fileUrl,
      });
      toast.success("Profile picture updated");
    } catch (err) {
      toast.error("Failed to update picture");
    } finally {
      // 5. Reset uploading state and input
      setIsUploading(false);
      e.target.value = "";
    }
  };

  return (
    // UPDATED: Added 'border-0' (default) and 'lg:border' (large screens only)
    <div className="cs-card flex flex-col items-center justify-center p-4 md:p-6 transition-all duration-300 border-0 shadow-none lg:border lg:border-gray-100 lg:shadow-sm h-full rounded-2xl">
      {/* --- AVATAR GROUP --- */}
      <div className="relative mb-4 md:mb-6 group">
        {/* Profile Circle */}
        {/* RESTORED: ring-[var(--color-secondary)] */}
        <div className="h-28 w-28 md:h-36 md:w-36 lg:h-44 lg:w-44 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-[var(--color-secondary)] bg-gray-100 relative z-20 transition-all duration-500">
          {isLoading && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px]">
              <Loader2 className="h-8 w-8 md:h-10 md:w-10 text-white animate-spin" />
            </div>
          )}

          {hasImage ? (
            <img
              src={data.profilePic}
              alt="Profile"
              className="h-full w-full object-cover lg:group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-black/80">
              <span className="text-3xl md:text-5xl lg:text-6xl font-black text-white">
                {initials}
              </span>
            </div>
          )}
        </div>

        {/* --- ACTION AREA --- */}
        <div className="absolute bottom-1 right-1 md:bottom-2 md:right-2 z-30 flex items-center">
          {/* Main Icon Button */}
          {/* RESTORED: bg-[var(--color-secondary)] */}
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

          {/* Sliding Side Menu */}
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
                    : "opacity-0 w-0 translate-x-0 pointer-events-none lg:group-hover:opacity-100 lg:group-hover:w-max lg:group-hover:translate-x-[100%] lg:group-hover:pointer-events-auto"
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
      <div className="text-center space-y-1 md:space-y-2">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-xl md:text-3xl lg:text-4xl font-bold capitalize text-gray-900">
            {name}
          </h2>
          <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-blue-500 fill-blue-50" />
        </div>
        <p className="text-xs md:text-sm font-semibold text-gray-500 uppercase tracking-widest">
          Registered Vendor
        </p>
      </div>

      {/* Edit Details Button */}
      {onEdit && (
        <div className="mt-6 md:mt-8">
          <button
            onClick={onEdit}
            disabled={isLoading}
            className="flex items-center gap-2 px-5 py-2 md:px-8 md:py-2.5 rounded-full border border-gray-300 font-bold text-sm md:text-base text-gray-700 hover:bg-black/5 hover:border-gray-400 transition-all active:scale-95 disabled:opacity-50"
          >
            {/* RESTORED: text-[var(--color-secondary)] */}
            <Feather className="h-4 w-4 md:h-5 md:w-5 text-[var(--color-secondary)]" />
            Edit Details
          </button>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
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
    </div>
  );
}
