import { useMemo, useState } from "react";
import { AlertTriangle, Search } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import SectionHeader from "@/features/vendor/dashboard/components/SectionHeader";
import Spinner from "@/components/ui/Spinner";
import { useExpiredProducts } from "../hooks/useExpiredProducts";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 10;

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

export default function ExpiredProducts() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, refetch, isFetching } =
    useExpiredProducts();

  const products = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : [];

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) =>
      [product.productName, product.batchNumber]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    );
  }, [products, search]);

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  return (
    <ContentWrapper>
      <div className="min-h-screen flex flex-col bg-[var(--color-white)]">
        <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <SectionHeader
              title="Expired Products"
              description="Review products that have passed their expiry date"
            />
          </div>

          <div className="w-full lg:ml-auto lg:max-w-sm">
            <label className="flex w-full items-center gap-2 rounded-xl border border-[var(--color-gray)] px-4 py-3">
              <Search size={18} className="shrink-0 text-[var(--color-black)]/50" />
              <input
                type="search"
                value={search}
                onChange={handleSearch}
                placeholder="Search name or batch..."
                aria-label="Search expired products"
                className="w-full bg-transparent text-sm outline-none"
              />
            </label>
          </div>
        </div>

        {isLoading || (isFetching && products.length === 0) ? (
          <div className="relative min-h-64 flex-1">
            <Spinner />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-gray)] px-6 py-16 text-center">
            <AlertTriangle size={32} className="mb-3 text-[var(--color-error)]" />
            <h2 className="text-lg font-semibold">Could not load expired products</h2>
            <p className="mt-1 text-sm text-[var(--color-black)]/60">
              Please try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white"
            >
              Retry
            </button>
          </div>
        ) : paginatedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-gray)] px-6 py-16 text-center">
            <AlertTriangle size={32} className="mb-3 text-[var(--color-secondary)]" />
            <h2 className="text-lg font-semibold">
              {search ? "No matching products" : "No expired products"}
            </h2>
            <p className="mt-1 text-sm text-[var(--color-black)]/60">
              {search
                ? "Try searching with another product name or batch number."
                : "Expired products will appear here when available."}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-10 overflow-hidden rounded-sm border border-[var(--color-gray)] bg-[var(--color-white)]">
              <div className="overflow-x-auto">
                <table className="min-w-max w-full table-auto text-xs">
                  <thead className="sticky top-0 z-10 border-b bg-[var(--color-gray)]">
                    <tr>
                      <th className="px-6 py-4 text-left">Product</th>
                      <th className="px-6 py-4 text-left">Batch No.</th>
                      <th className="px-6 py-4 text-left">MFG Date</th>
                      <th className="px-6 py-4 text-left">Expiry Date</th>
                      <th className="px-6 py-4 text-left">Stock</th>
                      <th className="px-6 py-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="border-b transition hover:bg-[var(--color-gray)]/40"
                      >
                        <td className="px-6 py-4 text-sm font-medium">
                          {product.productName || "Unnamed product"}
                        </td>
                        <td className="px-6 py-4 text-sm">{product.batchNumber || "—"}</td>
                        <td className="px-6 py-4 text-sm">{formatDate(product.manufacturingDate)}</td>
                        <td className="px-6 py-4 text-sm font-medium text-[var(--color-error)]">
                          {formatDate(product.expiryDate)}
                        </td>
                        <td className="px-6 py-4 text-sm">{product.stockQuantity ?? "—"}</td>
                        <td className="px-6 py-4 text-center text-sm">
                          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-[var(--color-error)]">
                            Expired
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              show={paginatedProducts.length > 0}
            />
          </>
        )}
      </div>
    </ContentWrapper>
  );
}
