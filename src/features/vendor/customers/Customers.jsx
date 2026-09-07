// Customers.jsx

import React, { useState } from "react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { Search, UserPlus } from "lucide-react";
import { toast } from "react-toastify";
import CustomerTable from "./components/CustomerTable";
import CustomerModal from "./components/CustomerModal";
import EditCustomerModal from "./components/EditCustomerModal";
import { useForm, FormProvider } from "react-hook-form";
import ConfirmDeleteModal from "@/features/supplier-registration/vendorProfileCompletion/components/ConfirmDeleteModal";
import Pagination from "../products/components/Pagination";
import {
  useAddCustomer,
  useSearchCustomers,
  useGetAllCustomers,
  useDeleteCustomer,
  useUpdateCustomer,
  useLinkUnlinkCustomer,
  useUpdateCustomerBalance,
} from "./hooks/usecustomerhooks";
import { useProfileQuery } from "@/hooks/useFarmerProfileMutations";
import SectionHeader from "../dashboard/components/SectionHeader";
import Spinner from "@/components/ui/Spinner";

const Customers = () => {
  const vendorId = localStorage.getItem("vendor_id");
  const userId = localStorage.getItem("user_id");

  const { data: profileData } = useProfileQuery(userId);
  const vendorPhone = profileData?.phone || "";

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
      maxCreditAmount: "",
      editMaxCreditAmount: "",
    },
  });

  const {
    data: customersData,
    isLoading: isLoadingCustomers,
    refetch: refetchCustomers,
  } = useGetAllCustomers(vendorId);

  const customers = (customersData?.customers || []).map((c) => ({
    id: c.customerId,
    name: c.customerName,
    mobile: c.customerPhoneNumber,
    email: c.customerEmail,
    credit: c.credit,
    balance: c.balance,
    totalOrderAmount: c.totalOrderAmount,
    startDate: c.startDate,
    isLinked: c.activeInactive,
  }));

  const { mutate: searchCustomer, isPending: isSearchingCustomer } =
    useSearchCustomers({
      onSuccess: (data) => {
        setCustomer({
          customerId: data?.customerId || 0,
          name: data?.name || "",
          email: data?.email || "",
          phoneNumber: data?.phoneNumber || "",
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

  const { mutate: updateBalanceMutation } = useUpdateCustomerBalance({
    onSuccess: () => {
      refetchCustomers();
    },
    onError: () => {},
  });

  const { mutate: addCustomerMutation, isPending: isAddingCustomer } =
    useAddCustomer({
      onSuccess: (_, { payload }) => {
        toast.success("Customer added successfully");
        refetchCustomers();
        setShowCustomerPopup(false);

        updateBalanceMutation({
          vendorId,
          payload: {
            customerId: payload.customerId,
            currentBalance: 0,
          },
        });

        setCustomer(null);
        setGiveCredit("no");
        methods.reset({
          mobile: "",
          maxCreditAmount: "",
          editMaxCreditAmount: "",
        });
      },
      onError: (error) => {
        const message =
          error?.response?.data?.error ||
          error?.response?.data?.message ||
          "Failed to add customer";
        toast.error(message);
      },
    });

  const { mutate: deleteCustomerMutation, isPending: isDeletingCustomer } =
    useDeleteCustomer({
      onSuccess: () => {
        toast.success("Customer deleted successfully");
        refetchCustomers();
        setShowDeleteModal(false);
        setDeleteId(null);
      },
      onError: (error) => {
        const message =
          error?.response?.data?.error ||
          error?.response?.data?.message ||
          "Failed to delete customer";
        toast.error(message);
        setShowDeleteModal(false);
        setDeleteId(null);
      },
    });

  const { mutate: updateCustomerMutation, isPending: isUpdatingCustomer } =
    useUpdateCustomer({
      onSuccess: () => {
        toast.success("Customer updated successfully");
        refetchCustomers();
        setShowEdit(false);
        setEditId(null);
        methods.setValue("editMaxCreditAmount", "");
      },
      onError: () => {
        toast.error("Failed to update customer");
      },
    });

  const { mutate: linkUnlinkMutation } = useLinkUnlinkCustomer({
    onSuccess: (_, { payload }) => {
      toast.success(
        payload.linkUnlink
          ? "Customer linked successfully"
          : "Customer unlinked successfully",
      );
      refetchCustomers();
    },
    onError: () => {
      toast.error("Failed to update customer status");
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
    if (vendorPhone && mobile.trim() === vendorPhone.trim()) {
      toast.error("You can't add yourself as a customer");
      return;
    }
    searchCustomer({ vendorId, payload: { phoneNumber: mobile } });
  };

  const handleSaveCustomer = () => {
    const maxCreditAmount = methods.getValues("maxCreditAmount");
    if (
      giveCredit === "yes" &&
      (!maxCreditAmount || Number(maxCreditAmount) <= 0)
    ) {
      toast.error("Please enter valid credit amount");
      return;
    }
    const payload = {
      customerId: customer?.customerId || 0,
      name: customer?.name || "",
      email: customer?.email || "",
      mobile: customer?.phoneNumber || "",
      allowCredit: giveCredit === "yes",
      maxCreditAmount: giveCredit === "yes" ? Number(maxCreditAmount) : 0,
      startDate: new Date(Date.now()).toISOString(),
    };
    addCustomerMutation({ vendorId, payload });
  };

  const handleEdit = (customer) => {
    setForm(customer);
    setEditId(customer.id);
    setShowEdit(true);
  };

  const handleUpdateSave = ({ allowCredit, maxCreditAmount }) => {
    if (!editId) return;
    const payload = {
      customerId: editId,
      allowCredit,
      maxCreditAmount,
    };
    updateCustomerMutation({ vendorId, customerId: editId, payload });
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    deleteCustomerMutation({
      vendorId,
      payload: { customerId: deleteId },
    });
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteId(null);
  };

  const handleToggleLink = (customerId, currentIsLinked) => {
    linkUnlinkMutation({
      vendorId,
      payload: {
        customerId,
        vendorId: Number(vendorId),
        linkUnlink: !currentIsLinked,
      },
    });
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
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      c.mobile?.includes(search),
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
        {/* Title block */}
        <SectionHeader
          title="  Credit Customers"
          description="Manage and track your credit customer records"
        />

        {/* Search + Button row — side-by-side on ALL screen sizes */}
        <div className="flex flex-row items-center gap-3">
          {/* Search — grows to fill available space */}
          <div className="relative flex-1 min-w-0">
            <Search
              size={20}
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
                h-11 w-full rounded-xl
                border border-[var(--color-border)]
                bg-[var(--color-white)]
                pl-10 pr-3 text-sm outline-none
                focus:ring-2 focus:ring-[var(--color-secondary)]
                transition
              "
            />
          </div>

          {/* Add Customer button — fixed width, never shrinks */}
          <button
            onClick={() => {
              methods.reset({
                mobile: "",
                maxCreditAmount: "",
                editMaxCreditAmount: "",
              });
              setCustomer(null);
              setGiveCredit("no");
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
              h-11 px-4 sm:px-5 rounded-xl shrink-0
              bg-[var(--color-primary)] hover:opacity-90
              text-white text-sm font-semibold
              flex items-center justify-center gap-2
              shadow-sm hover:shadow-md transition-all duration-300
            "
          >
            <UserPlus size={18} strokeWidth={2.2} />
            <span className="hidden xs:inline sm:inline whitespace-nowrap">
              Add Customer
            </span>
          </button>
        </div>
      </div>

      {/* TABLE */}
      {isLoadingCustomers ? (
        <div className="flex items-center justify-center py-16 text-[var(--color-muted-text)] text-sm">
          <Spinner />
        </div>
      ) : (
        <CustomerTable
          customers={paginatedCustomers}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onSort={handleSort}
          sortConfig={sortConfig}
          onToggleLink={handleToggleLink}
        />
      )}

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
          onCancel={() => {
            setShowCustomerPopup(false);
            methods.reset({
              mobile: "",
              maxCreditAmount: "",
              editMaxCreditAmount: "",
            });
            setCustomer(null);
            setGiveCredit("no");
          }}
        />
      </FormProvider>

      {/* EDIT MODAL */}
      <FormProvider {...methods}>
        <EditCustomerModal
          showEdit={showEdit}
          setShowEdit={setShowEdit}
          form={form}
          handleSave={handleUpdateSave}
          isUpdatingCustomer={isUpdatingCustomer}
        />
      </FormProvider>

      <ConfirmDeleteModal
        visible={showDeleteModal}
        title="Delete Customer?"
        description="Are you sure you want to delete this customer? This action cannot be undone."
        confirmText={isDeletingCustomer ? "Deleting..." : "Delete"}
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </ContentWrapper>
  );
};

export default Customers;
