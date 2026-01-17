import { Camera, Edit2, MapPin, CheckCircle } from "lucide-react";

export default function VendorProfileHeader({ data, onEdit }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm h-full flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative top bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-green-400 to-emerald-600" />
      
      <div className="relative group">
        <div className="w-28 h-28 rounded-full bg-gray-50 flex items-center justify-center border-4 border-white shadow-md overflow-hidden ring-1 ring-gray-100">
          {data?.profileImage ? (
            <img src={data.profileImage} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl font-bold text-green-600">
              {data?.shopName?.charAt(0) || "N"}
            </span>
          )}
        </div>
        <button className="absolute bottom-1 right-1 p-2 bg-white rounded-full shadow-lg border border-gray-100 text-gray-500 hover:text-green-600 transition-all">
          <Camera size={16} />
        </button>
      </div>

      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-xl font-bold text-gray-800">
            {data?.shopName || "New Applicant"}
          </h2>
          {data?.id && <CheckCircle size={18} className="text-blue-500" />}
        </div>
        
        <div className="flex items-center justify-center gap-1 mt-2 text-gray-500">
          <MapPin size={14} />
          <span className="text-sm font-medium">
            {data?.district ? `${data.district}, ${data.state}` : "Location not set"}
          </span>
        </div>
      </div>

      <button 
        onClick={onEdit}
        className="mt-8 flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all active:scale-95"
      >
        <Edit2 size={14} />
        Edit Profile
      </button>
    </div>
  );
}