import { Camera, Feather, CheckCircle2, Trash2, Pencil, X, Loader2 } from "lucide-react"; // 1. Import Loader2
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
  const { mutateAsync: updateProfile, isPending: isUpdating } = useUpdateProfileMutation();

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
    <div className="flex flex-col items-center justify-center p-2 w-full">
      
      {/* --- AVATAR GROUP --- */}
      <div className="relative mb-5 group">
        
        {/* Profile Circle */}
        <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-[var(--color-secondary)] bg-gray-100 relative z-20">
          
          {/* 6. LOADER OVERLAY */}
          {isLoading && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px]">
              <Loader2 className="h-8 w-8 text-white animate-spin" />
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
              <span className="text-4xl font-black text-white">
                {initials}
              </span>
            </div>
          )}
        </div>

        {/* --- ACTION AREA (Bottom Right) --- */}
        <div className="absolute bottom-1 right-1 z-30 flex items-center">
          
          {/* Main Icon Button */}
          <button
            type="button"
            onClick={handleMainButtonClick}
            disabled={isLoading}
            className={`
              relative z-20 h-10 w-10 rounded-full bg-[var(--color-secondary)] text-white 
              flex items-center justify-center border-4 border-white shadow-lg 
              transition-transform duration-300 lg:group-hover:scale-110 active:scale-95
              disabled:opacity-70 disabled:cursor-not-allowed
              ${showMenu ? "rotate-90" : "rotate-0"} 
            `}
          >
            {hasImage ? (
               showMenu ? <X className="h-4 w-4" /> : <Pencil className="h-4 w-4" />
            ) : (
               <Camera className="h-4 w-4" />
            )}
          </button>

          {/* Sliding Side Menu */}
          {hasImage && !isLoading && (
            <div 
              onClick={(e) => e.stopPropagation()}
              className={`
                absolute right-2 top-1/2 -translate-y-1/2 h-9 w-max
                flex items-center gap-2 bg-white pl-3 pr-3 rounded-full shadow-md border border-gray-100
                transition-all duration-300 ease-out origin-right z-10
                
                ${showMenu 
                  ? "opacity-100 scale-x-100 translate-x-[105%] pointer-events-auto" 
                  : "opacity-0 scale-x-0 translate-x-4 pointer-events-none lg:group-hover:opacity-100 lg:group-hover:scale-x-100 lg:group-hover:translate-x-[105%] lg:group-hover:pointer-events-auto"
                }
              `}
            >
              <button
                type="button"
                onClick={handleChangePhotoClick}
                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                title="Change Photo"
              >
                <Camera size={18} strokeWidth={2.5} />
              </button>

              <div className="w-[1px] h-4 bg-gray-300"></div>

              <button
                type="button"
                onClick={handleRemoveClick}
                className="p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                title="Remove Photo"
              >
                <Trash2 size={18} strokeWidth={2.5} />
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
      <div className="text-center space-y-1">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-2xl font-bold capitalize">{name}</h2>
          <CheckCircle2 className="h-5 w-5 text-blue-500 fill-blue-50" />
        </div>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
          Registered Vendor
        </p>
      </div>

      {/* Edit Details Button */}
      {onEdit && (
        <div className="mt-6">
          <button
            onClick={onEdit}
            disabled={isLoading}
            className="flex items-center gap-2 px-5 py-2 rounded-full border font-bold hover:bg-black/5 transition-colors disabled:opacity-50"
          >
            <Feather className="h-4 w-4 text-[var(--color-secondary)]" />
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
        loading={isUpdating}
      />

    </div>
  );
}