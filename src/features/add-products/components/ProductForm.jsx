import { useEffect, useState, useRef } from "react";
import { PackagePlus } from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";

export default function ProductForm({
  onSubmit,
  initialData,
  existingProductIds = [],
}) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    productId: "",
    title: "",
    description: "",
    image: "",
    perks: [],
    extraInfo: "",
    price: "",
    discountPrice: "",
    quantity: "",
  });

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  useEffect(() => {
    const handler = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  const handleSelect = (e) => {
    const selected = products.find(
      (p) => p._id === e.target.value
    );
    if (!selected) return;

    setForm({
      productId: selected._id,
      title: selected.title,
      description: selected.description,
      image: selected.photos?.[0] || "",
      perks: selected.perks || [],
      extraInfo: selected.extraInfo || "",
      price: "",
      discountPrice: "",
      quantity: "",
    });

    setQuery(selected.title);
    setOpen(false);
    setError("");
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.productId)
      return setError("Please select a product");

    if (!form.price)
      return setError("Price is required");

    if (!form.quantity)
      return setError("Quantity is required");

    if (
      form.discountPrice &&
      Number(form.discountPrice) > Number(form.price)
    ) {
      return setError("Discount cannot exceed price");
    }

    onSubmit(form);
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ContentWrapper>
      <form
        onSubmit={handleSubmit}
        className="
          bg-[var(--color-white)]
          rounded-2xl sm:rounded-3xl
          p-4 sm:p-8
          shadow-xl
          w-full
          max-w-xl
          mx-auto
          space-y-5
        "
      >
        
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--color-primary)]">
            Add Products Here
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-overlay)]">
            Search and select a product, then set price and quantity.
          </p>
        </div>

        
        {!initialData && (
          <div className="relative" ref={dropdownRef}>
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              placeholder="Search product..."
              className="
                w-full
                px-4 py-3
                rounded-xl
                border
                text-sm
                focus:outline-none
                focus:ring-2
                focus:ring-[var(--color-primary)]/40
              "
            />

            {open && (
              <div
                className="
                  absolute z-40 mt-2
                  w-full
                  max-h-56
                  overflow-y-auto
                  rounded-xl
                  border
                  bg-[var(--color-white)]
                  shadow-lg
                "
              >
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => {
                    const disabled =
                      existingProductIds.includes(p._id);

                    return (
                      <button
                        key={p._id}
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          handleSelect({
                            target: { value: p._id },
                          })
                        }
                        className={`
                          w-full px-4 py-3 text-left text-sm
                         
                          ${
                            disabled
                              ? "text-[var(--color-overlay)] cursor-not-allowed"
                              : "text-[var(--color-black)]"
                          }
                        `}
                      >
                        {p.title}
                        {disabled && (
                          <span className="ml-2 text-xs">
                            (Already added)
                          </span>
                        )}
                      </button>
                    );
                  })
                ) : (
                  <p className="px-4 py-3 text-sm text-[var(--color-black)]">
                    No products found
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* PRODUCT PREVIEW */}
        {form.productId && (
          <div className="rounded-xl border p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {form.image && (
                <img
                  src={form.image}
                  alt={form.title}
                  className="
                    w-full sm:w-28
                    h-40 sm:h-28
                    object-cover
                    rounded-xl
                  "
                />
              )}

              <div className="flex-1 space-y-2">
                <p className="text-base sm:text-lg font-semibold">
                  {form.title}
                </p>

                <p className="text-sm text-[var(--color-overlay)] leading-relaxed">
                  {form.description}
                </p>

                {form.perks.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {form.perks.map((perk, i) => (
                      <span
                        key={i}
                        className="text-xs bg-green-100 text-[var(--color-primary)] px-3 py-1 rounded-full"
                      >
                        {perk}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

        {/* PRICE */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 ">
          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            placeholder="Original Price"
            className="px-4 py-3 rounded-xl border text-sm"
          />
          <input
            name="discountPrice"
            type="number"
            value={form.discountPrice}
            onChange={handleChange}
            placeholder="Discounted Price"
            className="px-4 py-3 rounded-xl border text-sm"
          />
        </div>

        {/* QUANTITY */}
        <input
          name="quantity"
          type="number"
          value={form.quantity}
          onChange={handleChange}
          placeholder="Quantity"
          className="w-full px-4 py-3 rounded-xl border text-sm"
        />

        {/* ERROR */}
        {error && (
          <p className="text-xs text-[var(--color-error)]">
            {error}
          </p>
        )}

        {/* SUBMIT */}
        <button 
          type="submit"
          className="
            w-full
            flex items-center justify-center gap-2
            bg-[var(--color-primary)]
            text-[var(--color-white)]
            py-3
            rounded-xl
            font-semibold
            shadow-md
            active:scale-[0.98]
            transition
          "
        >
          <PackagePlus size={18} />
          Save Product
        </button>
      </form>
    </ContentWrapper>
  );
}
