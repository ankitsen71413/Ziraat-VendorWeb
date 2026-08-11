import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetCartRuleUsagesGrid } from "../hooks/userOffers";

const formatDateTime = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  return (
    d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }) +
    ` ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`
  );
};

export default function VendorOfferUsage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { offerId, offerName } = location.state || {};

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  /* ---------------- USAGES GRID ---------------- */
  const gridPayload = useMemo(() => {
    const predicateObject = {
      RuleName: offerName
        ? offerName
        : debouncedSearch
          ? debouncedSearch
          : null,
    };

    if (debouncedSearch) {
      predicateObject.FullName = [debouncedSearch];
    }

    return {
      pagination: { start: 0, totalItemCount: 0, number: 50 },
      search: { predicateObject },
      sort: {},
    };
  }, [offerId, offerName, debouncedSearch]);

  const {
    data: usagesData,
    isFetching: isUsagesFetching,
    isError: isUsagesError,
  } = useGetCartRuleUsagesGrid(gridPayload, { enabled: !!offerId });

  const usages = usagesData?.items || [];

  return (
    <ContentWrapper>
      <div className="space-y-6 pt-4 pb-8">
        {/* Header row: back + title on left, search on right */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="p-2.5 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-muted)] transition"
            >
              <ArrowLeft size={18} className="text-[var(--color-black)]" />
            </button>
            <div>
              <h1
                className="text-xl sm:text-2xl font-bold leading-tight"
                style={{ color: "var(--color-black)" }}
              >
                Offers Price Rule Usages
              </h1>
              {offerName && (
                <p className="text-xs sm:text-sm text-[var(--color-muted-text)]">
                  Showing usages for {offerName}
                </p>
              )}
            </div>
          </div>

          {/* Search — same UI as VendorOffers.jsx */}
          <div className="relative w-full lg:w-auto">
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted-text)]"
            />
            <input
              type="text"
              placeholder="Search usages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                h-11 w-full lg:w-80 rounded-xl
                border border-[var(--color-border)]
                bg-[var(--color-white)]
                pl-10 pr-3 text-sm outline-none
                focus:ring-2 focus:ring-[var(--color-secondary)]
                transition
              "
            />
          </div>
        </div>

        <div className="bg-[var(--color-white)] border border-[var(--color-border)] rounded-2xl shadow-sm overflow-hidden">
          <div className="w-full overflow-x-auto no-scrollbar">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="p-4 text-left text-sm font-semibold text-[var(--color-black)]">
                    Rule Name
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-[var(--color-black)]">
                    Coupon code
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-[var(--color-black)]">
                    Customer
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-[var(--color-black)]">
                    Order
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-[var(--color-black)]">
                    Created On
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td
                    colSpan={5}
                    className="p-3 font-semibold text-[var(--color-black)] bg-[var(--color-muted)]"
                  >
                    {usages.length} record{usages.length !== 1 ? "s" : ""} found
                  </td>
                </tr>

                {isUsagesError ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                    >
                      Failed to load usage records. Please try again.
                    </td>
                  </tr>
                ) : isUsagesFetching ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                    >
                      Loading…
                    </td>
                  </tr>
                ) : usages.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-16 text-center text-sm text-[var(--color-muted-text)]"
                    >
                      No usage records found.
                    </td>
                  </tr>
                ) : (
                  usages.map((u) => (
                    <tr
                      key={u.id}
                      className="border-b border-[var(--color-border)] last:border-b-0 hover:bg-[var(--color-muted)] transition-colors"
                    >
                      <td className="p-4 whitespace-nowrap">
                        <span
                          className="font-medium cursor-pointer"
                          style={{ color: "var(--color-secondary)" }}
                        >
                          {u.cartRuleName}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap text-[var(--color-black)]">
                        {u.couponCode}
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span
                          className="font-medium cursor-pointer"
                          style={{ color: "var(--color-secondary)" }}
                        >
                          {u.fullName}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap">
                        <span
                          className="font-medium cursor-pointer"
                          style={{ color: "var(--color-secondary)" }}
                        >
                          #{u.orderId}
                        </span>
                      </td>
                      <td className="p-4 whitespace-nowrap text-[var(--color-black)]">
                        {formatDateTime(u.createdOn)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
}
