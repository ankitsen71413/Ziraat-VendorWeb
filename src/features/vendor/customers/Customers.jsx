// Customers.jsx

import React, { useState } from "react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { Search } from "lucide-react";
import { toast } from "react-toastify";
import CustomerTable from "./components/CustomerTable";
import CustomerModal from "./components/CustomerModal";
import EditCustomerModal from "./components/EditCustomerModal";
import { useForm, FormProvider } from "react-hook-form";
import ConfirmDeleteModal from "@/features/supplier-registration/vendorProfileCompletion/components/ConfirmDeleteModal";
import Pagination from "../products/components/Pagination";
import { useAddCustomer, useSearchCustomers } from "./hooks/usecustomerhooks";

const Customers = () => {
  const vendorId = localStorage.getItem("vendor_id");

  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Quarat Qadir",
      email: "quarat@gmail.com",
      mobile: "7051059559",
      credit: 5000,
      balance: 2000,
      startDate: "2026-03-01",
    },
    {
      id: 2,
      name: "Sumaira",
      email: "sumaira@gmail.com",
      mobile: "8491906971",
      credit: 10000,
      balance: 2000,
      startDate: "2026-04-01",
    },
    {
      id: 3,
      name: "Sehrish Bhat",
      email: "sehrish@gmail.com",
      mobile: "8899018126",
      credit: 8000,
      balance: 2000,
      startDate: "2026-06-01",
    },
    {
      id: 4,
      name: "Tansha",
      email: "tansha@gmail.com",
      mobile: "7006001234",
      credit: 6000,
      balance: 2000,
      startDate: "2026-01-10",
    },
  ]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const [showForm, setShowForm] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [showCustomerPopup, setShowCustomerPopup] = useState(false);
  const [giveCredit, setGiveCredit] = useState("no");
  const [customer, setCustomer] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    credit: "",
    balance: "",
    startDate: "",
    endDate: "",
  });

  const methods = useForm({
    defaultValues: {
      mobile: "",
    },
  });

  const { mutate: searchCustomer, isPending: isSearchingCustomer } =
    useSearchCustomers({
      onSuccess: (data) => {
        setCustomer({
          customerId: data?.customerId || 0,
          name: data?.name || "",
          email: data?.email || "",
          phoneNumber: data?.phoneNumber || "", // ✅ fixed: was data?.mobile
          credit: "",
          allowCredit: false,
          startDate: new Date(Date.now()).toISOString(),
        });

        setShowForm(false);
        setShowCustomerPopup(true);
      },

      onError: () => {
        toast.error("Customer not found");
      },
    });

  const { mutate: addCustomerMutation, isPending: isAddingCustomer } =
    useAddCustomer({
      onSuccess: (_, variables) => {
        toast.success("Customer added successfully");

        setCustomers((prev) => [
          ...prev,
          {
            id: variables.payload.customerId || Date.now(),
            name: variables.payload.name,
            email: variables.payload.email,
            mobile: variables.payload.mobile,
            credit: variables.payload.maxCreditAmount,
            balance: 0,
            startDate: variables.payload.startDate,
          },
        ]);

        setShowCustomerPopup(false);
        setCustomer(null);
        setGiveCredit("no");
      },

      onError: () => {
        toast.error("Failed to add customer");
      },
    });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearchCustomer = () => {
    const mobile = methods.getValues("mobile");

    if (!mobile) {
      toast.error("Please enter mobile number");
      return;
    }

    searchCustomer({
      vendorId,
      payload: {
        phoneNumber: mobile,
      },
    });
  };

  const handleSaveCustomer = () => {
    if (
      giveCredit === "yes" &&
      (!customer?.maxCreditAmount || Number(customer.maxCreditAmount) <= 0)
    ) {
      toast.error("Please enter valid credit amount");
      return;
    }

    const payload = {
      customerId: customer?.customerId || 0,
      name: customer?.name || "",
      email: customer?.email || "",
      mobile: customer?.phoneNumber || "", // ✅ fixed: was mobile, now matches API contract
      allowCredit: giveCredit === "yes",
      maxCreditAmount:
        giveCredit === "yes" ? Number(customer.maxCreditAmount) : 0,
      startDate: new Date(Date.now()).toISOString(),
    };

    addCustomerMutation({
      vendorId,
      payload,
    });
  };

  const handleEdit = (customer) => {
    setForm(customer);
    setEditId(customer.id);
    setShowEdit(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setCustomers((prev) => prev.filter((c) => c.id !== deleteId));
    setShowDeleteModal(false);
    setDeleteId(null);
    toast.success("Customer deleted successfully");
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteId(null);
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
      c.mobile.includes(search),
  );

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

  const paginatedCustomers = filteredCustomers.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage,
  );

  return (
    <ContentWrapper>
      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-[22px] font-bold text-[var(--color-black)]">
            My Customers
          </h2>
          <p className="text-[13px] text-[var(--color-muted-text)] mt-1">
            Manage and track your customer records
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-text)]"
            />
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="
                h-11 w-full
                rounded-xl
                border border-[var(--color-border)]
                bg-[var(--color-white)]
                pl-10 pr-3
                text-sm
                outline-none
                focus:ring-2
                focus:ring-[var(--color-secondary)]
                transition
              "
            />
          </div>

          {/* Add Customer */}
          <button
            onClick={() => {
              setEditId(null);
              setForm({
                name: "",
                email: "",
                mobile: "",
                credit: "",
                balance: "",
                startDate: "",
                endDate: "",
              });
              setShowForm(true);
            }}
            className="
              h-11 px-5
              rounded-xl
              bg-[var(--color-primary)]
              hover:opacity-90
              text-white
              text-sm font-semibold
              flex items-center justify-center gap-2
              shadow-sm hover:shadow-md
              transition-all duration-300
              whitespace-nowrap
            "
          >
            <span className="text-[18px] leading-none">+</span>
            Add Customer
          </button>
        </div>
      </div>

      {/* TABLE */}
      <CustomerTable
        customers={paginatedCustomers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onSort={handleSort}
        sortConfig={sortConfig}
      />

      {/* PAGINATION */}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      {/* ADD MODAL */}
      <FormProvider {...methods}>
        <CustomerModal
          showForm={showForm}
          setShowForm={setShowForm}
          errors={methods.formState.errors}
          handleSearch={handleSearchCustomer}
          isSearchingCustomer={isSearchingCustomer}
          showCustomerPopup={showCustomerPopup}
          setShowCustomerPopup={setShowCustomerPopup}
          customer={customer}
          setCustomer={setCustomer}
          giveCredit={giveCredit}
          setGiveCredit={setGiveCredit}
          handleSave={handleSaveCustomer}
          isAddingCustomer={isAddingCustomer}
        />
      </FormProvider>

      {/* EDIT MODAL */}
      <FormProvider {...methods}>
        <EditCustomerModal
          showEdit={showEdit}
          setShowEdit={setShowEdit}
          form={form}
          handleChange={handleChange}
          handleSave={() => {}}
        />
      </FormProvider>

      <ConfirmDeleteModal
        visible={showDeleteModal}
        title="Delete Customer?"
        description="Are you sure you want to delete this customer? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </ContentWrapper>
  );
};

export default Customers;
