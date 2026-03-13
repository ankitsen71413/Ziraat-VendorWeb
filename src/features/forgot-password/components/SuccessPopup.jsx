import { CheckCircle } from "lucide-react";

const SuccessPopup = ({ open, onClose, onConfirm }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-xl p-6 text-center">
        <CheckCircle size={60} className="mx-auto mb-4 text-green-500" />

        <h2 className="text-xl font-semibold mb-2">Password Updated</h2>

        <p className="text-sm text-gray-500 mb-6">
          Your password has been changed successfully.
        </p>

        <button
          onClick={onConfirm}
          className="w-full bg-[var(--color-primary)] text-white py-2 rounded-lg hover:opacity-90 transition"
        >
          Go to Login
        </button>
      </div>
    </div>
  );
};

export default SuccessPopup;
