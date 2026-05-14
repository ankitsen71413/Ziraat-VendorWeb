import React, { useMemo, useState } from "react";
import {
  Pencil,
  Trash2,
  X,
  Eye,
  CheckCircle2,
  Truck,
  Package,
  Clock,
} from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SearchBar from "@/components/shared/SearchBar";
import Pagination from "../../products/components/Pagination";
import ContentWrapper from "@/components/shared/ContentWrapper";
import OrdersTable from "../components/OrdersTable";
import { PackageSearch } from "lucide-react";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Buprofezin",
    category: "Insecticide",
    stock: 12,
    price: 500,
    status: "in",
    image: "/assets/images/product-images/Buprofezin/frontimg.png",
  },
  {
    id: 2,
    name: "Acetamiprid",
    category: "Pesticide",
    stock: 3,
    price: 350,
    status: "limited",
    image: "/assets/images/product-images/Acetamiprid/front.png",
  },
  {
    id: 3,
    name: "Carbendazim",
    category: "Fungicide",
    stock: 0,
    price: 400,
    status: "out",
    image: "/assets/images/product-images/Carbendazim/frontimg.png",
  },
  {
    id: 4,
    name: "Chlorantraniliprole",
    category: "Insecticide",
    stock: 45,
    price: 1200,
    status: "in",
    image: "/assets/images/product-images/Chlorantraniliprole/frontimg.png",
  },
  {
    id: 5,
    name: "Chlorpyrifos",
    category: "Pesticide",
    stock: 18,
    price: 600,
    status: "in",
    image: "/assets/images/product-images/Chlorpyrifos/frontimg.png",
  },
  {
    id: 6,
    name: "Cypermethrin",
    category: "Insecticide",
    stock: 7,
    price: 650,
    status: "in",
    image: "/assets/images/product-images/Cypermethrin/frontimg.png",
  },
  {
    id: 7,
    name: "Deltamethrin",
    category: "Insecticide",
    stock: 2,
    price: 350,
    status: "limited",
    image: "/assets/images/product-images/Deltamethrin/frontimg.png",
  },
  {
    id: 8,
    name: "Diafenthiuron",
    category: "Pesticide",
    stock: 9,
    price: 400,
    status: "in",
    image: "/assets/images/product-images/Diafenthiuron/frontimg.png",
  },
  {
    id: 9,
    name: "Difenoconazole",
    category: "Fungicide",
    stock: 0,
    price: 550,
    status: "out",
    image: "/assets/images/product-images/Difenoconazole/frontimg.png",
  },
  {
    id: 10,
    name: "Dimethoate",
    category: "Pesticide",
    stock: 14,
    price: 450,
    status: "in",
    image: "/assets/images/product-images/Dimethoate/frontimg.png",
  },
  {
    id: 11,
    name: "Deltamethrin",
    category: "Insecticide",
    stock: 2,
    price: 350,
    status: "limited",
    image: "/assets/images/product-images/Deltamethrin/frontimg.png",
  },
  {
    id: 12,
    name: "Diafenthiuron",
    category: "Pesticide",
    stock: 9,
    price: 400,
    status: "in",
    image: "/assets/images/product-images/Diafenthiuron/frontimg.png",
  },
  {
    id: 13,
    name: "Difenoconazole",
    category: "Fungicide",
    stock: 0,
    price: 550,
    status: "out",
    image: "/assets/images/product-images/Difenoconazole/frontimg.png",
  },
  {
    id: 14,
    name: "Dimethoate",
    category: "Pesticide",
    stock: 14,
    price: 450,
    status: "in",
    image: "/assets/images/product-images/Dimethoate/frontimg.png",
  },
];

const ORDER_STEPS = [
  { label: "Order Placed", date: "Mon, 10 Mar", icon: Clock },
  { label: "Packed", date: "Tue, 11 Mar", icon: Package },
  { label: "Shipped", date: "Wed, 12 Mar", icon: Truck },
  { label: "Delivered", date: "Thu, 13 Mar", icon: CheckCircle2 },
];

const PER_PAGE = 5;

const STATUS_CFG = {
  in: {
    label: "In Stock",
    text: "text-[var(--color-primary)]",
    dot: "bg-[var(--color-primary)]",
  },
  limited: {
    label: "Limited",
    text: "text-[var(--color-secondary)]",
    dot: "bg-[var(--color-secondary)]",
  },
  out: {
    label: "Out of Stock",
    text: "text-[var(--color-error)]",
    dot: "bg-[var(--color-error)]",
  },
};

const CATEGORY_TABS = [
  { key: "all", label: "All Products" },
  { key: "Insecticide", label: "Insecticide" },
  { key: "Pesticide", label: "Pesticide" },
  { key: "Fungicide", label: "Fungicide" },
];

function StatusBadge({ status }) {
  const m = STATUS_CFG[status] ?? STATUS_CFG.out;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${m.bg} ${m.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${m.dot}`} /> {m.label}
    </span>
  );
}

function StatCard({ label, value, sub, subColor, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-left p-4 rounded-2xl border transition-all duration-150 ${active ? "border-[var(--color-gray)]  " : "border-[var(--color-gray)] bg-[var(--color-white)] "} w-full`}
    >
      <p className="text-xs font-medium text-[var(--color-black)] mb-1">
        {label}
      </p>
      <p
        className={`text-2xl font-bold ${active ? "text-[var(--color-black)]" : "text-[var(--color-black)]"}`}
      >
        {value}
      </p>
      <p className={`text-xs mt-1 font-medium ${subColor}`}>{sub}</p>
    </button>
  );
}//this is orders page

function DetailPanel({ product, onClose }) {
  if (!product) return null;
  const currentStep =
    product.status === "out" ? 0 : product.status === "limited" ? 1 : 3;

  return (
    <>
      <div
        className="fixed inset-0 bg-[var(--color-overlay)] backdrop-blur-sm z-40"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-[var(--color-white)] shadow-2xl z-50 overflow-y-auto flex flex-col">
        <div className="flex items-start justify-between p-5 border-b border-[var(--color-gray)] sticky top-0 bg-[var(--color-white)] z-10">
          <div>
            <p className="text-lg font-bold text-[var(--color-black)]">
              {product.name}
            </p>
            <p className="text-xs text-[var(--color-black)] mt-0.5">
              {product.category} · ID #{product.id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-error)] hover:bg-[var(--color-error-hover)] transition text-lg"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 p-5 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[var(--color-black)] uppercase tracking-wider mb-2">
              Product
            </p>
            <div className="flex items-center gap-3 p-3 bg-[var(--color-muted)] rounded-xl border border-[var(--color-muted)]">
              <img
                src={product.image}
                alt={product.name}
                className="h-14 w-14 rounded-lg object-cover border border-[var(--color-muted)]"
              />
              <div>
                <p className="text-sm font-semibold text-[var(--color-black)]">
                  {product.name}
                </p>
                <p className="text-xs text-[var(--color-black)]">
                  {product.category}
                </p>
                <p className="text-sm font-bold text-[var(--color-black)] mt-1">
                  ₹{product.price}
                </p>
              </div>
              <div className="ml-auto">
                <StatusBadge status={product.status} />
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-[var(--color-black)] uppercase tracking-wider mb-2">
              Summary
            </p>
            <div className="rounded-xl border border-[var(--color-gray)] overflow-hidden">
              {[
                ["Stock", product.stock],
                ["Price", `₹${product.price}`],
                ["Category", product.category],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between items-center px-4 py-2.5 border-b border-[var(--color-gray)] last:border-0"
                >
                  <span className="text-sm text-[var(--color-black)]">{k}</span>
                  <span className="text-sm font-semibold text-[var(--color-black)]">
                    {v}
                  </span>
                </div>
              ))}
              <div className="flex justify-between items-center px-4 py-2.5">
                <span className="text-sm text-[var(--color-black)]">
                  Status
                </span>
                <StatusBadge status={product.status} />
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[var(--color-black)] uppercase tracking-wider mb-3">
              Order Timeline
            </p>
            <div className="pl-3">
              {ORDER_STEPS.map((step, i) => {
                const isDone = i <= currentStep;
                const isCurrent = i === currentStep;
                const Icon = step.icon;
                return (
                  <div key={i} className="flex gap-3 relative">
                    {i < ORDER_STEPS.length - 1 && (
                      <div
                        className={`absolute left-[9px] top-5 w-px h-full ${isDone ? "bg-[var(--color-primary)]" : "bg-[var(--color-gray)]"}`}
                      />
                    )}
                    <div
                      className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center z-10 ${isDone ? "bg-[var(--color-primary)]" : "bg-[var(--color-gray)]"} ${isCurrent ? "ring-2 ring-[var(--color-primary)] animate-pulse" : ""}`}
                    >
                      <Icon size={10} className="text-[var(--color-white)]" />
                    </div>
                    <div className="pb-5">
                      <p
                        className={`text-sm font-semibold ${isDone ? "text-[var(--color-black)]" : "text-[var(--color-black)]"}`}
                      >
                        {step.label}
                      </p>
                      <p
                        className={`text-xs mt-0.5 ${isDone ? "text-[var(--color-black)]" : "text-[var(--color-black)]"}`}
                      >
                        {step.date}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button className="flex-1 py-2.5 px-4 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-white)] text-sm font-semibold rounded-xl transition-colors">
              Edit Product
            </button>
            <button className="flex-1 py-2.5 px-4 bg-[var(--color-gray)] hover:bg-[var(--color-gray-hover)] text-[var(--color-black)] text-sm font-semibold rounded-xl transition-colors">
              Download Info
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function EditModal({ product, onClose, onSave }) {
  const [form, setForm] = useState({
    name: product.name,
    category: product.category,
    stock: product.stock,
    price: product.price,
    status: product.status,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({
      ...p,
      [name]: name === "stock" || name === "price" ? Number(value) : value,
    }));
  };
  const inp =
    "w-full rounded-xl border border-[var(--color-gray)] bg-[var(--color-white)] px-3 py-2 text-sm text-[var(--color-black)] outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-overlay)] backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[var(--color-black)]">
            Edit Product
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[var(--color-gray-hover)] text-[var(--color-gray-text)] transition"
          >
            <X size={16} />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--color-black)]">
              Product Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className={inp}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--color-black)]">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={inp}
            >
              {["Insecticide", "Pesticide", "Fungicide"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-3">
            {[
              { label: "Stock", name: "stock" },
              { label: "Price (₹)", name: "price" },
            ].map(({ label, name }) => (
              <div key={name} className="flex-1">
                <label className="mb-1 block text-xs font-medium text-[var(--color-black)]">
                  {label}
                </label>
                <input
                  type="number"
                  name={name}
                  min={0}
                  value={form[name]}
                  onChange={handleChange}
                  className={inp}
                />
              </div>
            ))}
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[var(--color-black)]">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className={inp}
            >
              <option value="in">In Stock</option>
              <option value="limited">Limited</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-[var(--color-gray)] px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-gray-hover)] transition"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onSave({ ...product, ...form });
              onClose();
              toast.success("Product updated successfully!");
            }}
            className="rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-[var(--color-white)] transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

function DeleteModal({ product, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-overlay)] backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--color-gray)] bg-[var(--color-white)] p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-[var(--color-black)]">
            Delete Product
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[var(--color-gray)] text-[var(--color-error)] transition"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-sm text-[var(--color-muted-text)]">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-[var(--color-black)]">
            {product.name}
          </span>
          ?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-[var(--color-gray)] px-4 py-2 text-sm text-[var(--color-black)] hover:bg-[var(--color-muted)] transition"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm(product.id);
              onClose();
              toast.error(`"${product.name}" has been deleted.`);
            }}
            className="rounded-xl bg-[var(--color-error)] px-4 py-2 text-sm font-semibold text-[var(--color-white)] hover:bg-[var(--color-error)] transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MyOrders() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteProduct, setDeleteProduct] = useState(null);
  const [viewProduct, setViewProduct] = useState(null);

  const countCat = (k) =>
    products.filter((p) => k === "all" || p.category === k).length;
  const countSt = (s) =>
    products.filter((p) => s === "all" || p.status === s).length;

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const s = search.toLowerCase();
        return (
          (!s ||
            p.name.toLowerCase().includes(s) ||
            p.category.toLowerCase().includes(s)) &&
          (tab === "all" || p.category === tab) &&
          (status === "all" || p.status === status)
        );
      }),
    [products, search, tab, status],
  );

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changeTab = (t) => {
    setTab(t);
    setPage(1);
  };

  const handleConfirmDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    const newTotal = Math.ceil((filtered.length - 1) / PER_PAGE);
    if (page > newTotal && newTotal > 0) setPage(newTotal);
  };

  return (
    <ContentWrapper compactScreen>
      <div className="min-h-screen ">
        <div className="bg-[var(--color-white)] border-b border-[var(--color-gray)] px-6 py-4">
          <h1 className="text-2xl font-bold text-[var(--color-black)] tracking-tight">
            My Orders
          </h1>
          <p className="text-sm text-[var(--color-muted-text)] mt-0.5">
            Manage and track vendor product orders
          </p>
        </div>

        <div className="py-6 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard
              label="Total Products"
              value={countSt("all")}
              sub="All inventory"
              subColor="text-[var(--color-secondary)]"
              active={status === "all"}
              onClick={() => {
                setStatus("all");
                setPage(1);
              }}
            />
            <StatCard
              label="In Stock"
              value={countSt("in")}
              sub="Available now"
              subColor="text-[var(--color-primary)]"
              active={status === "in"}
              onClick={() => {
                setStatus("in");
                setPage(1);
              }}
            />
            <StatCard
              label="Limited"
              value={countSt("limited")}
              sub="Running low"
              subColor="text-[var(--color-error)]"
              active={status === "limited"}
              onClick={() => {
                setStatus("limited");
                setPage(1);
              }}
            />
            <StatCard
              label="Out of Stock"
              value={countSt("out")}
              sub="Needs restocking"
              subColor="text-[var(--color-error)]"
              active={status === "out"}
              onClick={() => {
                setStatus("out");
                setPage(1);
              }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <div className="flex min-w-48">
              <SearchBar
                placeholder="Search by name or category…"
                defaultValue={search}
                onSearch={(v) => {
                  setSearch(v);
                  setPage(1);
                }}
              />
            </div>
            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="text-sm px-4 py-2 border border-[var(--color-gray)] rounded-xl bg-[var(--color-white)] text-[var(--color-black)]"
            >
              <option value="all">All Status</option>
              <option value="in">In Stock</option>
              <option value="limited">Limited</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>

          <div className="bg-[var(--color-white)] border border-[var(--color-gray)] rounded-2xl overflow-hidden">
            <div className="flex border-b border-[var(--color-gray)] overflow-x-auto">
              {CATEGORY_TABS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => changeTab(t.key)}
                  className={`flex-shrink-0 px-5 py-3 text-sm font-medium border-b-2 transition-colors ${tab === t.key ? "text-[var(--color-secondary)] border-[var(--color-secondary)]" : "text-[var(--color-black)] border-transparent hover:text-[var(--color-black)]"}`}
                >
                  {t.label}
                  <span
                    className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-semibold ${tab === t.key ? "bg-[var(--color-primary)] text-[var(--color-white)]" : "bg-[var(--color-gray)] text-[var(--color-black)]"}`}
                  >
                    {countCat(t.key)}
                  </span>
                </button>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="bg-[var(--color-muted)] border-b border-[var(--color-gray)]">
                    {[
                      "Product",
                      "Category",
                      "Stock",
                      "Price",
                      "Status",
                      "Action",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left text-xs font-semibold text-[var(--color-black)] uppercase tracking-wider px-4 py-3 first:pl-5 last:pr-5"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-gray)]">
                  {paged.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="text-center py-16 text-[var(--color-black)] text-sm"
                      >
                        No products match your filters.
                      </td>
                    </tr>
                  ) : (
                    paged.map((product) => (
                      <tr
                        key={product.id}
                        onClick={() => setViewProduct(product)}
                        className="hover:bg-[var(--color-muted)] cursor-pointer transition-colors group"
                      >
                        <td className="px-4 py-3.5 pl-5">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-10 w-10 rounded-xl object-cover border border-[var(--color-gray)] flex-shrink-0"
                            />
                            <p className="text-sm font-semibold text-[var(--color-black)]">
                              {product.name}
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-sm text-[var(--color-black)]">
                          {product.category}
                        </td>
                        <td className="px-4 py-3.5 text-sm font-semibold text-[var(--color-black)]">
                          {product.stock}
                        </td>
                        <td className="px-4 py-3.5 text-sm font-semibold text-[var(--color-black)]">
                          ₹{product.price}
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge status={product.status} />
                        </td>
                        <td
                          className="px-4 py-3.5 pr-5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setViewProduct(product)}
                              className="text-xs font-semibold  py-1.5 text-[var(--color-secondary)]  group-hover:border-[var(--color-secondary)]  transition-colors"
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              onClick={() => setEditProduct(product)}
                              className="p-1.5  text-[var(--color-primary)] transition-colors"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              onClick={() => setDeleteProduct(product)}
                              className="p-1.5 text-[var(--color-error)] transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-2 text-xs text-[var(--color-muted-text)] flex items-center justify-between">
              {filtered.length === 0
                ? "No products"
                : `Showing ${(page - 1) * PER_PAGE + 1}–${Math.min(
                    page * PER_PAGE,
                    filtered.length,
                  )} of ${filtered.length} products`}
            </div>

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              show={filtered.length > 0}
            />
          </div>
        </div>

        <DetailPanel
          product={viewProduct}
          onClose={() => setViewProduct(null)}
        />
        {editProduct && (
          <EditModal
            product={editProduct}
            onClose={() => setEditProduct(null)}
            onSave={(u) =>
              setProducts((prev) => prev.map((p) => (p.id === u.id ? u : p)))
            }
          />
        )}
        {deleteProduct && (
          <DeleteModal
            product={deleteProduct}
            onClose={() => setDeleteProduct(null)}
            onConfirm={handleConfirmDelete}
          />
        )}
      </div>
    </ContentWrapper>
  );
}
