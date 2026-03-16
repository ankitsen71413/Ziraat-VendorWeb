import { Plus } from "lucide-react";

const AddCustomerButton = ({ setShowForm, setEditId, setForm }) => {
  return (
    <button
      onClick={() => {
        setEditId(null);
        setForm({
          name: "",
          email: "",
          mobile: "",
          credit: "",
          startDate: "",
          endDate: "",
        });
        setShowForm(true);
      }}
      className="fixed bottom-5 right-5 flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-primary)] text-white shadow-lg hover:scale-105 transition"
    >
      <Plus size={26} />
    </button>
  );
};

export default AddCustomerButton;