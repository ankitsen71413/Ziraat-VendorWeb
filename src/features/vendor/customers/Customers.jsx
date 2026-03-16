
import React, { useState } from "react";
import ContentWrapper from "@/components/shared/ContentWrapper";

import { Search } from "lucide-react";


import { toast } from "react-toastify";
import CustomerTable from "./components/CustomerTable";
import AddCustomerButton from "./components/AddCustomerButton";
import CustomerModal from "./components/CustomerModal";
import EditCustomerModal from "./components/EditCustomerModal";

const Customers = () => {

  const [customers, setCustomers] = useState([
    { id: 1, name: "Quarat Qadir", email: "quarat@gmail.com", mobile: "7051059559", credit: 5000, startDate: "2026-03-01", endDate: "2026-12-31" },
    { id: 2, name: "Sumaira Khan", email: "sumaira@gmail.com", mobile: "8491906971", credit: 10000, startDate: "2026-04-01", endDate: "2028-12-31" },
    { id: 3, name: "Sehrish Bhat", email: "sehrish@gmail.com", mobile: "8899018126", credit: 8000, startDate: "2026-06-01", endDate: "2027-12-31" },
    { id: 4, name: "Tansha", email: "tansha@gmail.com", mobile: "7006001234", credit: 6000, startDate: "2026-01-10", endDate: "2027-10-10" },
  ]);

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false); // ADD MODAL
  const [showEdit, setShowEdit] = useState(false); // EDIT MODAL

  const [editId, setEditId] = useState(null);

  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    credit: "",
    startDate: "",
    endDate: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {

    if (!form.credit || Number(form.credit) <= 0) {
      toast.error("Customer will be added only when credit is given.");
      return;
    }

    if (editId) {
      setCustomers((prev) =>
        prev.map((c) => (c.id === editId ? { ...form, id: editId } : c))
      );
    } else {
      setCustomers([...customers, { ...form, id: Date.now() }]);
    }

    setShowEdit(false);
    setEditId(null);

  };

  const handleEdit = (customer) => {
    setForm(customer);
    setEditId(customer.id);
    setShowEdit(true); // OPEN EDIT MODAL
  };

  const handleDelete = (id) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  const handleSort = (key) => {

    let direction = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    setSortConfig({ key, direction });

  };

  const sortedCustomers = [...customers].sort((a, b) => {

    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;

    return 0;

  });

  const filteredCustomers = sortedCustomers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.mobile.includes(search)
  );

  const register = () => ({});
  const errors = {};

  return (

    <ContentWrapper className="p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-semibold">My Customers</h2>

        <div className="relative w-72">

          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border pl-9 pr-3 py-2 rounded-lg w-full"
          />

        </div>

      </div>

      <CustomerTable
        customers={filteredCustomers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onSort={handleSort}
        sortConfig={sortConfig}
      />

      {/* ADD BUTTON */}
      <AddCustomerButton
        setShowForm={setShowForm}
        setEditId={setEditId}
        setForm={setForm}
      />

      {/* ADD / SEARCH MODAL */}
      <CustomerModal
        showForm={showForm}
        setShowForm={setShowForm}
        form={form}
        handleChange={handleChange}
        handleSave={handleSave}
        editId={editId}
        register={register}
        errors={errors}
      />

      {/* EDIT MODAL */}
      <EditCustomerModal
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        form={form}
        handleChange={handleChange}
        handleSave={handleSave}
      />

    </ContentWrapper>

  );
};

export default Customers;

