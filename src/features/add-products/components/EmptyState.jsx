import { PackagePlus } from "lucide-react";

export default function EmptyState({ onAdd }) {
  return (
    <div className="relative overflow-hidden  rounded-3xl p-10 sm:p-12 text-center lg:mt-16 ">
     
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--color-primary)]/10 via-transparent to-transparent" />

     
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center ">
        <PackagePlus
          size={50}
          className="text-[var(--color-primary)]"
        />
      </div>

     
      <h3 className="text-2xl font-semibold text-[var(--color-black)]">
        No products added yet
      </h3>

      
      <p className="mt-3 max-w-md mx-auto text-sm sm:text-base text-[var(--color-black)] ">
        Your product list is empty. Start building your catalog by
        adding your first product — pricing, perks, and all.
      </p>

      
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onAdd}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-7 py-3 font-semibold text-[var(--color-white)] shadow-md transition hover:scale-[1.02] hover:shadow-lg active:scale-100"
        >
          <PackagePlus size={18} />
          Add Product
        </button>

       
      </div>
    </div>
  );
}
