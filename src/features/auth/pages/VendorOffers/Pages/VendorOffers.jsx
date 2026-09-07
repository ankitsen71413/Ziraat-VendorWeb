import { useEffect, useMemo, useState } from "react";
import { Plus, ArrowLeft, Search, Tag } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import VendorOffersForm from "../components/VendorOffersForm";
import VendorOffersTable from "../components/VendorOffersTable";
import { useDebounce } from "@/hooks/useDebounce";
import { useAuth } from "@/providers/AuthContext";
import {
  useAddCartRule,
  useDeleteCartRule,
  useGetCartRulesGrid,
  useGetCartRuleById,
  useGetProductsGrid,
  useUpdateCartRule,
} from "../hooks/userOffers";
import { toast } from "react-toastify";
import ConfirmDeleteModal from "@/features/supplier-registration/vendorProfileCompletion/components/ConfirmDeleteModal";

const VendorOffers = () => {
  const [view, setView] = useState("list"); // "list" | "form"
  const [editingOfferId, setEditingOfferId] = useState(null);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // ── Delete confirmation state ──
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { vendorId } = useAuth();
  const debouncedSearch = useDebounce(search);

  /* ---------------- OFFERS GRID ---------------- */
  const gridPayload = useMemo(
    () => ({
      pagination: { start: 0, totalItemCount: 0, number: 50 },
      search: {
        predicateObject: {
          Name: debouncedSearch || null,
          VendorId: vendorId || null,
        },
      },
      sort: {
        predicate: sortConfig.key || "",
        reverse: sortConfig.direction === "desc",
      },
    }),
    [debouncedSearch, sortConfig, vendorId],
  );

  const {
    data: offersData,
    isFetching: isOffersFetching,
    isError: isOffersError,
  } = useGetCartRulesGrid(gridPayload);

  const offers = offersData?.items || [];

  /* ---------------- FULL OFFER DETAIL FOR EDIT ---------------- */
  const { data: editingOffer, isFetching: isEditingOfferFetching } =
    useGetCartRuleById(editingOfferId, {
      enabled: !!editingOfferId,
    });

  /* ---------------- PRODUCTS FOR THE FORM ---------------- */
  const productsPayload = useMemo(
    () => ({
      pagination: { start: 0, totalItemCount: 0, number: 1000 },
      search: {},
      sort: {},
    }),
    [],
  );

  const { data: productsData } = useGetProductsGrid(
    vendorId,
    productsPayload,
    { enabled: view === "form" && !!vendorId }, // only fetch when the form is open AND we have a vendorId
  );

  // Normalize API shape (productId/productName) → what the form/modal expect (id/name)
  const availableProducts = useMemo(
    () =>
      (productsData?.items || []).map((p) => ({
        id: p.productId,
        name: p.productName,
        sku: p.sku,
      })),
    [productsData],
  );

  /* ---------------- MUTATIONS ---------------- */
  const { mutateAsync: addCartRule, isPending: isAdding } = useAddCartRule();
  const { mutateAsync: updateCartRule, isPending: isUpdating } =
    useUpdateCartRule();
  const { mutateAsync: deleteCartRule, isPending: isDeleting } =
    useDeleteCartRule();

  const isSubmitting = isAdding || isUpdating;

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const openCreateForm = () => {
    setEditingOfferId(null);
    setView("form");
  };

  const openEditForm = (offer) => {
    setEditingOfferId(offer.id);
    setView("form");
  };

  const backToList = () => {
    setView("list");
    setEditingOfferId(null);
  };

  const handleSubmitOffer = async (payload) => {
    try {
      const payloadWithVendor = { ...payload, vendorId };

      if (editingOfferId) {
        await updateCartRule({
          cartRuleId: editingOfferId,
          payload: payloadWithVendor,
        });
        toast.success("Offer updated successfully.");
      } else {
        await addCartRule(payloadWithVendor);
        toast.success("Offer created successfully.");
      }
      backToList();
    } catch {
      toast.error(
        editingOfferId
          ? "Failed to update offer. Please try again."
          : "Failed to create offer. Please try again.",
      );
    }
  };

  // ── Open confirmation modal instead of deleting directly ──
  const requestDeleteOffer = (id) => {
    setDeleteTargetId(id);
    setIsDeleteModalOpen(true);
  };

  const cancelDeleteOffer = () => {
    setIsDeleteModalOpen(false);
    setDeleteTargetId(null);
  };

  const confirmDeleteOffer = async () => {
    if (!deleteTargetId) return;
    try {
      await deleteCartRule(deleteTargetId);
      toast.success("Offer deleted successfully.");
      setIsDeleteModalOpen(false);
      setDeleteTargetId(null);
    } catch {
      toast.error("Failed to delete offer. Please try again.");
    }
  };

  return (
    <ContentWrapper>
      <div className="space-y-6 pt-4 pb-8">
        {view === "list" ? (
          <>
            {/* Header row: title + search + add button */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "var(--color-primary)",
                    opacity: 0.95,
                  }}
                >
                  <Tag size={20} className="text-white" />
                </div>
                <div>
                  <h1
                    className="text-xl sm:text-2xl font-bold leading-tight"
                    style={{ color: "var(--color-black)" }}
                  >
                    Offer Price Rule
                  </h1>
                  <p className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                    Manage discount rules & offers
                  </p>
                </div>
              </div>

              <div className="flex flex-row items-center gap-3">
                {/* Search — same UI as Customers.jsx */}
                <div className="relative flex-1 min-w-0">
                  <Search
                    size={20}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-text)]"
                  />
                  <input
                    type="text"
                    placeholder="Search offers..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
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

                <button
                  type="button"
                  onClick={openCreateForm}
                  className="
                    h-11 px-4 sm:px-5 rounded-xl shrink-0
                    bg-[var(--color-primary)] hover:opacity-90
                    text-white text-sm font-semibold
                    flex items-center justify-center gap-2
                    shadow-sm hover:shadow-md transition-all duration-300
                  "
                >
                  <Plus size={18} strokeWidth={2.2} />
                  <span className="whitespace-nowrap">Create Offer</span>
                </button>
              </div>
            </div>

            {isOffersError ? (
              <div className="py-16 text-center text-sm text-[var(--color-muted-text)]">
                Failed to load offers. Please try again.
              </div>
            ) : (
              <VendorOffersTable
                offers={offers}
                isLoading={isOffersFetching}
                onEdit={openEditForm}
                onDelete={requestDeleteOffer}
                onSort={handleSort}
                sortConfig={sortConfig}
              />
            )}
          </>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={backToList}
                className="p-2.5 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-muted)] transition"
              >
                <ArrowLeft size={18} className="text-[var(--color-black)]" />
              </button>
              <div>
                <h1
                  className="text-xl sm:text-2xl font-bold leading-tight"
                  style={{ color: "var(--color-black)" }}
                >
                  {editingOfferId ? "Edit Offer" : "Create Offers"}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                  Configure an offer-based discount rule for your customers.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-4 sm:p-6 shadow-sm">
              {editingOfferId && isEditingOfferFetching ? (
                <div className="py-16 text-center text-sm text-[var(--color-muted-text)]">
                  Loading offer…
                </div>
              ) : (
                <VendorOffersForm
                  mode={editingOfferId ? "edit" : "add"}
                  initialData={editingOfferId ? editingOffer : null}
                  isLoading={isSubmitting}
                  availableProducts={availableProducts}
                  onSubmit={handleSubmitOffer}
                  onClose={backToList}
                />
              )}
            </div>
          </>
        )}
      </div>

      <ConfirmDeleteModal
        visible={isDeleteModalOpen}
        title=" Do you want to delete this offer?"
        description="This will permanently delete the offer. This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDeleteOffer}
        onCancel={cancelDeleteOffer}
        loading={isDeleting}
      />
    </ContentWrapper>
  );
};

export default VendorOffers;
