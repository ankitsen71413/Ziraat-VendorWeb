import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUpDown,
} from "lucide-react";

import Modal from "@/components/shared/Modal";
import ConfirmDeleteModal from "@/features/supplier-registration/vendorProfileCompletion/components/ConfirmDeleteModal";

const initialSchemes = [
  {
    id: 1,
    name: "Bulk Fertilizer Discount",
    product: "DAP Fertilizer",
    minQty: 10,
    benefitType: "Percentage Discount",
    benefitValue: "5%",
    status: "Active",
  },
  {
    id: 2,
    name: "Seed Dealer Offer",
    product: "Wheat Seeds",
    minQty: 50,
    benefitType: "Percentage Discount",
    benefitValue: "15%",
    status: "Active",
  },
  {
    id: 3,
    name: "Pesticide Bonus",
    product: "Pesticide X",
    minQty: 20,
    benefitType: "Free Product",
    benefitValue: "1 Free Bottle",
    status: "Active",
  },
];

export default function VolumeBasedSchemes() {
  const [schemes, setSchemes] = useState(initialSchemes);

  const [showSchemeModal, setShowSchemeModal] =
    useState(false);
  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [selectedScheme, setSelectedScheme] =
    useState(null);

  const [sortBy, setSortBy] = useState("name");
  const [reverse, setReverse] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    product: "",
    minQty: "",
    benefitType: "Percentage Discount",
    benefitValue: "",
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

  const sortedSchemes = [...schemes].sort(
    (a, b) => {
      const valueA = a[sortBy];
      const valueB = b[sortBy];

      if (sortBy === "minQty") {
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

  const handleAddScheme = () => {
    setSelectedScheme(null);

    setFormData({
      name: "",
      product: "",
      minQty: "",
      benefitType: "Percentage Discount",
      benefitValue: "",
    });

    setShowSchemeModal(true);
  };

  const handleEditScheme = (scheme) => {
    setSelectedScheme(scheme);

    setFormData({
      name: scheme.name,
      product: scheme.product,
      minQty: scheme.minQty,
      benefitType: scheme.benefitType,
      benefitValue: scheme.benefitValue,
    });

    setShowSchemeModal(true);
  };

  const handleSaveScheme = () => {
    if (
      !formData.name ||
      !formData.product ||
      !formData.minQty ||
      !formData.benefitValue
    ) {
      return;
    }

    if (selectedScheme) {
      setSchemes((prev) =>
        prev.map((scheme) =>
          scheme.id === selectedScheme.id
            ? {
                ...scheme,
                ...formData,
              }
            : scheme
        )
      );
    } else {
      setSchemes((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...formData,
          status: "Active",
        },
      ]);
    }

    setShowSchemeModal(false);
  };

  const handleDeleteScheme = () => {
    setSchemes((prev) =>
      prev.filter(
        (scheme) =>
          scheme.id !== selectedScheme.id
      )
    );

    setShowDeleteModal(false);
    setSelectedScheme(null);
  };

  return (
    <>
      <div className="">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl md:text-xl font-bold">
              Volume-Based Schemes
            </h1>

            <p className="text-gray-500 text-sm md:text-base">
              Create quantity-based promotional
              schemes.
            </p>
          </div>

          <button
            onClick={handleAddScheme}
            className="fixed bottom-24 right-4 md:right-8 lg:right-12 w-14 h-14 flex items-center justify-center bg-[var(--color-primary)] text-white rounded-full shadow-xl z-50 active:scale-95 transition"
          >
            <Plus size={22} />
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left">
                    <SortHeader
                      label="Scheme Name"
                      sortKey="name"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="Product"
                      sortKey="product"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="Min Qty"
                      sortKey="minQty"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="Benefit Type"
                      sortKey="benefitType"
                    />
                  </th>

                  <th className="p-4 text-left">
                    <SortHeader
                      label="Benefit Value"
                      sortKey="benefitValue"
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
                {sortedSchemes.map((scheme) => (
                  <tr
                    key={scheme.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-4">
                      {scheme.name}
                    </td>

                    <td className="p-4">
                      {scheme.product}
                    </td>

                    <td className="p-4">
                      {scheme.minQty}
                    </td>

                    <td className="p-4">
                      {scheme.benefitType}
                    </td>

                    <td className="p-4">
                      {scheme.benefitValue}
                    </td>

                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                        {scheme.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() =>
                            handleEditScheme(
                              scheme
                            )
                          }
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => {
                            setSelectedScheme(
                              scheme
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

                {sortedSchemes.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="p-8 text-center text-gray-500"
                    >
                      No volume schemes found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Scheme Modal */}
      <Modal
        open={showSchemeModal}
        onClose={() =>
          setShowSchemeModal(false)
        }
        title=""
      >
        <div className="flex items-center gap-3 border-b pb-5">
          <div>
            <h3 className="text-xl font-bold">
              {selectedScheme
                ? "Edit Volume Scheme"
                : "Add Volume Scheme"}
            </h3>

            <p className="text-sm text-gray-500">
              Configure quantity-based rewards.
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-6">
          <input
            type="text"
            placeholder="Scheme Name"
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
            type="text"
            placeholder="Product Name"
            value={formData.product}
            onChange={(e) =>
              setFormData({
                ...formData,
                product: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          />

          <input
            type="number"
            placeholder="Minimum Quantity"
            value={formData.minQty}
            onChange={(e) =>
              setFormData({
                ...formData,
                minQty: e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          />

          <select
            value={formData.benefitType}
            onChange={(e) =>
              setFormData({
                ...formData,
                benefitType:
                  e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          >
            <option>
              Percentage Discount
            </option>
            <option>
              Fixed Amount Discount
            </option>
            <option>Free Product</option>
          </select>

          <input
            type="text"
            placeholder="Benefit Value"
            value={formData.benefitValue}
            onChange={(e) =>
              setFormData({
                ...formData,
                benefitValue:
                  e.target.value,
              })
            }
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div className="flex justify-end gap-3 pt-6">
          <button
            onClick={() =>
              setShowSchemeModal(false)
            }
            className="px-5 py-2 border rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={handleSaveScheme}
            className="px-5 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600"
          >
            Save Scheme
          </button>
        </div>
      </Modal>

      {/* Delete Modal */}
      <ConfirmDeleteModal
        visible={showDeleteModal}
        title="Delete Volume Scheme"
        description={`Are you sure you want to delete "${
          selectedScheme?.name || ""
        }"? This action cannot be undone.`}
        confirmText="Delete Scheme"
        cancelText="Cancel"
        onConfirm={handleDeleteScheme}
        onCancel={() => {
          setShowDeleteModal(false);
          setSelectedScheme(null);
        }}
      />
    </>
  );
}