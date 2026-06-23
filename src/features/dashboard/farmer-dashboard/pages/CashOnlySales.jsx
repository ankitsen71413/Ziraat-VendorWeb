import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Banknote,
  ArrowUpDown,
} from "lucide-react";

import Modal from "@/components/shared/Modal";
import ConfirmDeleteModal from "@/features/supplier-registration/vendorProfileCompletion/components/ConfirmDeleteModal";

const initialOffers = [
  {
    id: 1,
    name: "Cash Purchase Bonus",
    discount: "5",
    startDate: "2026-06-01",
    endDate: "2026-06-30",
    status: "Active",
  },
  {
    id: 2,
    name: "Instant Cash Discount",
    discount: "10",
    startDate: "2026-07-01",
    endDate: "2026-07-15",
    status: "Active",
  },
];

export default function CashOnlySalesOffers() {
  const [offers, setOffers] = useState(initialOffers);

  const [showOfferModal, setShowOfferModal] =
    useState(false);
  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedOffer, setSelectedOffer] =
    useState(null);

  const [sortBy, setSortBy] = useState("name");
  const [reverse, setReverse] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    discount: "",
    startDate: "",
    endDate: "",
  });

  const handleSort = (key) => {
    if (sortBy === key) {
      setReverse(!reverse);
    } else {
      setSortBy(key);
      setReverse(false);
    }
  };

  const SortHeader = ({ label, sortKey }) => {
    const active = sortBy === sortKey;

    return (
      <button
        onClick={() => handleSort(sortKey)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-black)]"
      >
        {label}

        <ArrowUpDown
          size={14}
          className={`transition duration-200 ${
            active ? "opacity-100" : "opacity-40"
          } ${active && reverse ? "rotate-180" : ""}`}
        />
      </button>
    );
  };

  const sortedOffers = [...offers].sort(
    (a, b) => {
      const valueA = a[sortBy];
      const valueB = b[sortBy];

      if (sortBy === "discount") {
        return reverse
          ? Number(valueB) - Number(valueA)
          : Number(valueA) - Number(valueB);
      }

      return reverse
        ? String(valueB).localeCompare(
            String(valueA)
          )
        : String(valueA).localeCompare(
            String(valueB)
          );
    }
  );

  const handleAddOffer = () => {
    setSelectedOffer(null);

    setFormData({
      name: "",
      discount: "",
      startDate: "",
      endDate: "",
    });

    setShowOfferModal(true);
  };

  const handleEditOffer = (offer) => {
    setSelectedOffer(offer);

    setFormData({
      name: offer.name,
      discount: offer.discount,
      startDate: offer.startDate,
      endDate: offer.endDate,
    });

    setShowOfferModal(true);
  };

  const handleSaveOffer = () => {
    if (
      !formData.name ||
      !formData.discount ||
      !formData.startDate ||
      !formData.endDate
    ) {
      return;
    }

    if (selectedOffer) {
      setOffers((prev) =>
        prev.map((offer) =>
          offer.id === selectedOffer.id
            ? {
                ...offer,
                ...formData,
              }
            : offer
        )
      );
    } else {
      setOffers((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...formData,
          status: "Active",
        },
      ]);
    }

    setShowOfferModal(false);
  };

  const handleDeleteOffer = () => {
    setOffers((prev) =>
      prev.filter(
        (offer) =>
          offer.id !== selectedOffer.id
      )
    );

    setShowDeleteModal(false);
    setSelectedOffer(null);
  };

  return (
    <>
      <div className="">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl md:text-xl font-bold">
              Cash-Only Sales Offers
            </h1>

            <p className="text-gray-500 text-sm md:text-base">
              Special discounts for customers
              paying in cash.
            </p>
          </div>

          <button
            onClick={handleAddOffer}
            className="fixed bottom-24 right-4 md:right-8 lg:right-12 w-14 h-14 flex items-center justify-center bg-[var(--color-primary)] text-white rounded-full shadow-xl z-50 active:scale-95 transition"
          >
            <Plus size={22} />
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left">
                    <SortHeader
                      label="Offer Name"
                      sortKey="name"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="Discount"
                      sortKey="discount"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="Start Date"
                      sortKey="startDate"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="End Date"
                      sortKey="endDate"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="Status"
                      sortKey="status"
                    />
                  </th>

                  <th className="p-4 text-left">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {sortedOffers.map((offer) => (
                  <tr
                    key={offer.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-4">
                      {offer.name}
                    </td>

                    <td className="p-4">
                      {offer.discount}%
                    </td>

                    <td className="p-4">
                      {offer.startDate}
                    </td>

                    <td className="p-4">
                      {offer.endDate}
                    </td>

                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                        {offer.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() =>
                            handleEditOffer(
                              offer
                            )
                          }
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => {
                            setSelectedOffer(
                              offer
                            );
                            setShowDeleteModal(
                              true
                            );
                          }}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {sortedOffers.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-8 text-center text-gray-500"
                    >
                      No cash offers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Offer Modal */}
      <Modal
        open={showOfferModal}
        onClose={() =>
          setShowOfferModal(false)
        }
        title=""
      >
        <div className="flex items-center gap-3 border-b pb-5">
          <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center">
            <Banknote size={22} />
          </div>

          <div>
            <h3 className="text-xl font-bold">
              {selectedOffer
                ? "Edit Cash Offer"
                : "Add Cash Offer"}
            </h3>

            <p className="text-sm text-gray-500">
              Configure cash-only discount
              offers.
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-6">
          <input
            type="text"
            placeholder="Offer Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="number"
            placeholder="Discount Percentage"
            value={formData.discount}
            onChange={(e) =>
              setFormData({
                ...formData,
                discount: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="date"
            value={formData.startDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                startDate: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="date"
            value={formData.endDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                endDate: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div className="flex justify-end gap-3 pt-6">
          <button
            onClick={() =>
              setShowOfferModal(false)
            }
            className="px-5 py-2 border rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={handleSaveOffer}
            className="px-5 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600"
          >
            Save Offer
          </button>
        </div>
      </Modal>

      {/* Delete Modal */}
      <ConfirmDeleteModal
        visible={showDeleteModal}
        title="Delete Cash Offer"
        description={`Are you sure you want to delete "${
          selectedOffer?.name || ""
        }"? This action cannot be undone.`}
        confirmText="Delete Offer"
        cancelText="Cancel"
        onConfirm={handleDeleteOffer}
        onCancel={() => {
          setShowDeleteModal(false);
          setSelectedOffer(null);
        }}
      />
    </>
  );
}