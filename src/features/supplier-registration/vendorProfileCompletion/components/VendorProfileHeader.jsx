import { Feather } from "lucide-react";

export default function VendorProfileHeader({ data, onEdit }) {
  const name = data?.shopName || data?.ownerName || "NA";

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const showImage = !!data?.profilePic;

  return (
    <div className="flex flex-col items-center text-center mb-8">
      {/* Avatar */}
      <div className="relative mb-3">
        {showImage ? (
          <img
            src={data.profilePic}
            alt="Profile"
            className="
              h-28 w-28 rounded-full object-cover
              border-4 border-primary
              bg-primary/10
              shadow-md
            "
          />
        ) : (
          <div
            className="
              h-24 w-24 rounded-full
              flex items-center justify-center
              border-4 border-primary
              bg-primary/10
              shadow-md
            "
          >
            <span className="text-3xl font-semibold text-primary">
              {initials}
            </span>
          </div>
        )}

        {/* Edit / Camera button */}
        <button
          type="button"
          className="
            absolute bottom-0 right-0
            h-9 w-9 rounded-full
            bg-primary text-white
            flex items-center justify-center
            border-2 border-white
            shadow-md
            hover:bg-primary/90
            transition
          "
        >
          <Feather className="h-4 w-4" />
        </button>
      </div>

      {/* Name + Edit */}
      <div className="flex items-center gap-2">
        <p className="text-lg font-semibold text-primary capitalize tracking-wide">
          {name}
        </p>

        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="text-primary hover:text-primary/80 transition"
          >
            <Feather className="h-4.5 w-4.5" />
          </button>
        )}
      </div>
    </div>
  );
}
