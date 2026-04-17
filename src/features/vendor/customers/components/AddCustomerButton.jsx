import { Plus } from "lucide-react";

const AddCustomerButton = ({ setShowForm, setEditId, setForm }) => {

  const handleClick = () => {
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
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-16 right-12 flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-primary)] text-white shadow-lg hover:scale-105 transition z-[2000]"
    >
      <Plus size={26} />
    </button>
  );
};

export default AddCustomerButton;