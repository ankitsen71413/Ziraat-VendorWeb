import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { TextField } from "@mui/material";

export default function AddProductForm({ onSubmit, initialData }) {
  const [loading, setLoading] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [showQtyModal, setShowQtyModal] = useState(false);
  const [showDiscountModal, setShowDiscountModal] = useState(false);

  const roundedInputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "10px",
      backgroundColor: "var(--color-white)",

      "& fieldset": {
        borderColor: "var(--color-gray)",
      },

      "&:hover fieldset": {
        borderColor: "var(--color-black)",
      },

      "&.Mui-focused fieldset": {
        borderColor: "var(--color-black)",
        borderWidth: "1px",
      },
    },

    "& .MuiInputLabel-root": {
      color: "var(--color-black)",
      opacity: 0.6,

      "&.Mui-focused": {
        color: "var(--color-black)",
        opacity: 1,
      },
    },
  };

  const [form, setForm] = useState({
    productId: "",
    name: "",
    hasOptions: false,
    isVisibleIndividually: true,
    isPublished: true,
    isFeatured: false,
    isCallForPricing: false,
    isAllowToOrder: true,
    stockQuantity: "",
    assignedPrice: "",
    discountPrice: "",
    isActive: true,
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        productId: initialData.id || "",
        name: initialData.name || "",
        hasOptions: initialData.hasOptions || false,
        isVisibleIndividually: initialData.isVisibleIndividually || true,
        isPublished: initialData.isPublished || true,
        isFeatured: initialData.isFeatured || false,
        isCallForPricing: initialData.isCallForPricing || false,
        isAllowToOrder: initialData.isAllowToOrder || true,
        stockQuantity: "",
        assignedPrice: "",
        discountPrice: "",
        isActive: true,
      });
    }
  }, [initialData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleToggle = () => setForm({ ...form, isActive: !form.isActive });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!form.assignedPrice || !form.stockQuantity || !form.discountPrice) {
      toast.error("Please fill all fields");
      return;
    }

    if (Number(form.discountPrice) > Number(form.assignedPrice)) {
      toast.error("Discount price cannot be greater than original price");
      return;
    }

    setLoading(true);

    try {
      await onSubmit({
        productId: Number(form.productId),
        assignedPrice: Number(form.assignedPrice),
        discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
        stockQuantity: Number(form.stockQuantity),
        isActive: form.isActive,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* <h2 className="text-lg  text-[var(--color-black)]">Assign Product</h2> */}
        <p className="text-sm text-[var(--color-black)]">
          <span className="opacity-60">Product Name:</span>{" "}
          <span className="font-medium">{form.name}</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextField
            name="assignedPrice"
            label="Original Price"
            type="number"
            value={form.assignedPrice}
            onChange={handleChange}
            disabled={loading}
            fullWidth
            size="small"
            variant="outlined"
            sx={roundedInputSx}
          />

          <TextField
            name="discountPrice"
            label="Discount Price"
            type="number"
            value={form.discountPrice}
            onChange={handleChange}
            disabled={loading}
            size="small"
            fullWidth
            variant="outlined"
            sx={roundedInputSx}
          />
        </div>
        <TextField
          name="stockQuantity"
          label="Stock Quantity"
          type="number"
          value={form.stockQuantity}
          onChange={handleChange}
          disabled={loading}
          size="small"
          fullWidth
          variant="outlined"
          sx={roundedInputSx}
        />
        {/* Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-[var(--color-black)]">
            Product Status
          </span>

          <button
            type="button"
            onClick={handleToggle}
            disabled={loading}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition
            ${form.isActive ? "bg-[var(--color-primary)]" : "bg-[var(--color-gray)]"}
            disabled:opacity-50`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-[var(--color-white)] transition
              ${form.isActive ? "translate-x-6" : "translate-x-1"}`}
            />
          </button>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--color-primary)] text-[var(--color-white)] py-2 rounded-lg font-semibold
                     transition flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={18} />
              Assigning...
            </>
          ) : (
            "Assign Product"
          )}
        </button>
      </form>

      {/* Price Modal */}
      {showPriceModal && (
        <Modal
          title="Price Required"
          message="Please enter product price before assigning."
          onClose={() => setShowPriceModal(false)}
        />
      )}

      {/* Quantity Modal */}
      {showQtyModal && (
        <Modal
          title="Quantity Required"
          message="Please enter stock quantity before assigning this product."
          onClose={() => setShowQtyModal(false)}
        />
      )}

      {/* Discount Modal */}
      {showDiscountModal && (
        <Modal
          title="Invalid Discount"
          message="Discount price cannot be greater than original price."
          onClose={() => setShowDiscountModal(false)}
        />
      )}
    </>
  );
}

/* Reusable Modal */
function Modal({ title, message, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-[var(--color-white)] rounded-xl p-6 w-[90%] max-w-sm shadow-lg">
        <h3 className="text-lg font-semibold text-[var(--color-black)]">
          {title}
        </h3>

        <p className="text-sm text-[var(--color-black)] mt-2">{message}</p>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[var(--color-primary)] text-[var(--color-white)] rounded-lg"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
