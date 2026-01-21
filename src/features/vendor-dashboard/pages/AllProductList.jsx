
// import { useMemo, useState } from "react";
// import TopHeader from "../components/DashboardHeader";
// import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
// import Modal from "@/components/shared/Modal";
// import ProductForm from "@/features/add-products/components/ProductForm";
// import { useAddVendorProductMutation, useAllProductsQuery } from "@/hooks/useProductsQuery";

// export default function AllProductList() {
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);

//   const rowsPerPage = 10;

//   const [openModal, setOpenModal] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);

 
//   const { data, isLoading, isError } = useAllProductsQuery();

 
//   const products = useMemo(() => {
//     if (Array.isArray(data)) return data;
//     if (Array.isArray(data?.products)) return data.products;
//     return [];
//   }, [data]);

//   // Search Filter
//   const filteredProducts = useMemo(() => {
//     return products.filter((p) =>
//       p.title?.toLowerCase().includes(search.toLowerCase())
//     );
//   }, [products, search]);

//   // Pagination
//   const totalPages = Math.ceil(filteredProducts.length / rowsPerPage);

//   const paginatedProducts = useMemo(() => {
//     const start = (page - 1) * rowsPerPage;
//     const end = start + rowsPerPage;
//     return filteredProducts.slice(start, end);
//   }, [filteredProducts, page]);

//   const handleSearch = (value) => {
//     setSearch(value);
//     setPage(1);
//   };


// const { mutate: addProductApi, isPending: adding } =
//   useAddVendorProductMutation();


//   // Open popup
//   const handleOpenPopup = (product) => {
//     setSelectedProduct({
//       productId: product._id,
//       title: product.title,
//       description: product.description,
//       image: product?.photos?.[0] || "",
//       perks: product.perks || [],
//       extraInfo: product.extraInfo || "",
//       price: "",
//       discountPrice: "",
//       quantity: "",
//     });

//     setOpenModal(true);
//   };

 
//  const handleSaveProduct = (formData) => {
//   const payload = {
//     productId: formData.productId,
//     price: formData.price,
//     discountPrice: formData.discountPrice,
//     quantity: formData.quantity,
//   };

//   addProductApi(payload, {
//     onSuccess: () => {
//       alert("Product added successfully ");
//       setOpenModal(false);
//       setSelectedProduct(null);
//     },
//     onError: (err) => {
//       console.log("Add product error:", err);
//       alert("Failed to add product ");
//     },
//   });
// };


//   return (
//     <div className="min-h-screen bg-[var(--color-black-hover)]/20">
//       <div className="flex flex-col min-h-screen">
//         {/* Header */}
//         <TopHeader />

//         {/* Page Content */}
//         <main className="flex-1 w-full py-6 sm:py-8">
//           <div className="max-w-7xl mx-auto space-y-6">
//             {/* ================== TOP HEADER CARD ================== */}
//             <div className="relative overflow-hidden bg-[var(--color-white)]">
//               <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--color-primary)]/10 via-transparent to-transparent" />

//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                 {/* Title */}
//                 <div>
//                   <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-black)]">
//                     Product List
//                   </h1>
//                   <p className="text-sm sm:text-base text-[var(--color-black)]/60 mt-1">
//                     Browse products and add them with your own price & quantity.
//                   </p>
//                 </div>

//                 {/* Search */}
//                 <div className="w-full sm:w-[340px]">
//                   <div
//                     className="flex items-center gap-2
//                     px-4 py-3 rounded-2xl
//                     border border-[var(--color-gray)]
//                     bg-[var(--color-white)]
//                     focus-within:border-[var(--color-primary)]
//                     transition"
//                   >
//                     <Search
//                       size={18}
//                       className="text-[var(--color-black)]/50"
//                     />
//                     <input
//                       value={search}
//                       onChange={(e) => handleSearch(e.target.value)}
//                       placeholder="Search product..."
//                       className="w-full outline-none bg-transparent text-sm"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>

         
//             {isError && (
//               <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] p-10 text-center shadow-sm">
//                 <p className="text-lg font-semibold text-[var(--color-error)]">
//                   Failed to load products
//                 </p>
//                 <p className="text-sm text-[var(--color-gray-dark)] mt-1">
//                   Please check API or internet connection.
//                 </p>
//               </div>
//             )}

           
//             {isLoading && (
//               <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] p-10 text-center shadow-sm">
//                 <p className="text-lg font-semibold text-[var(--color-black)]">
//                   Loading products...
//                 </p>
//               </div>
//             )}

           
//             {!isLoading && !isError && filteredProducts.length === 0 && (
//               <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] p-10 text-center shadow-sm">
//                 <p className="text-lg font-semibold text-[var(--color-black)]">
//                   No products found
//                 </p>
//                 <p className="text-sm text-[var(--color-gray-dark)] mt-1">
//                   Try searching with a different keyword.
//                 </p>
//               </div>
//             )}

//             {/* ================== DESKTOP TABLE ================== */}
//             {!isLoading && !isError && filteredProducts.length > 0 && (
//               <div className="hidden lg:block rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm overflow-hidden">
//                 <div className="overflow-x-auto">
//                   <table className="w-full min-w-[1000px] table-fixed">
//                     <thead className="bg-[var(--color-light-gray)] sticky top-0 z-10">
//                       <tr className="text-left text-xs font-bold uppercase text-[var(--color-black)]/70">
//                         <th className="px-4 py-4 w-[90px]">Photo</th>
//                         <th className="px-4 py-4 w-[180px]">ID</th>
//                         <th className="px-4 py-4 w-[220px]">Title</th>
//                         <th className="px-4 py-4">Description</th>
//                         <th className="px-4 py-4 w-[140px]">Stock</th>
//                         <th className="px-4 py-4 w-[150px] text-right">
//                           Action
//                         </th>
//                       </tr>
//                     </thead>

//                     <tbody>
//                       {paginatedProducts.map((product, index) => {
//                         const img =
//                           product?.photos?.[0] || "/assets/images/no-image.png";

//                         return (
//                           <tr
//                             key={product._id}
//                             className={`
//                               border-t border-[var(--color-gray)]
//                               transition
//                               ${
//                                 index % 2 === 0
//                                   ? "bg-[var(--color-white)]"
//                                   : "bg-[var(--color-black-hover)]/20"
//                               }
//                               hover:bg-[var(--color-black-hover)]/50
//                             `}
//                           >
//                             <td className="px-4 py-4 align-middle">
//                               <div className="h-12 w-12 rounded-2xl bg-[var(--color-light-gray)] overflow-hidden flex items-center justify-center">
//                                 <img
//                                   src={img}
//                                   alt={product.title}
//                                   className="h-full w-full object-contain p-1"
//                                 />
//                               </div>
//                             </td>

//                             <td className="px-4 py-4 align-middle whitespace-nowrap text-sm font-semibold text-[var(--color-black)]">
//                               {product._id}
//                             </td>

//                             <td className="px-4 py-4 align-middle text-sm font-semibold text-[var(--color-black)]">
//                               {product.title}
//                             </td>

//                             <td className="px-4 py-4 align-middle text-sm text-[var(--color-gray-dark)]">
//                               <p className="line-clamp-2 leading-relaxed">
//                                 {product.description}
//                               </p>
//                             </td>

//                             <td className="px-4 py-4 align-middle">
//                               <span
//                                 className={`text-xs font-semibold px-3 py-1 rounded-full ${
//                                   product.inStock
//                                     ? "text-[var(--color-primary)]"
//                                     : "text-[var(--color-error)]"
//                                 }`}
//                               >
//                                 {product.inStock ? "In Stock" : "Out of Stock"}
//                               </span>
//                             </td>

//                             <td className="px-4 py-4 align-middle text-right">
//                               <button
//                                 onClick={() => handleOpenPopup(product)}
//                                 disabled={!product.inStock}
//                                 className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition ${
//                                   product.inStock
//                                     ? "bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-hover)]"
//                                     : "bg-[var(--color-gray)] text-[var(--color-black)] cursor-not-allowed"
//                                 }`}
//                               >
//                                 <Plus size={16} />
//                                 Add to my profile
//                               </button>
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

           
//             {!isLoading && !isError && filteredProducts.length > 0 && (
//               <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 {paginatedProducts.map((product) => {
//                   const img =
//                     product?.photos?.[0] || "/assets/images/no-image.png";

//                   return (
//                     <div
//                       key={product._id}
//                       className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-4 sm:p-5 space-y-4"
//                     >
//                       {/* Top */}
//                       <div className="flex items-start gap-3">
//                         <div className="h-16 w-16 rounded-2xl bg-[var(--color-light-gray)] overflow-hidden flex items-center justify-center shrink-0">
//                           <img
//                             src={img}
//                             alt={product.title}
//                             className="h-full w-full object-contain p-1"
//                           />
//                         </div>

//                         <div className="flex-1 min-w-0">
//                           <p className="text-base font-bold text-[var(--color-black)] truncate">
//                             {product.title}
//                           </p>

//                           <p className="text-xs text-[var(--color-gray-dark)] mt-1 break-all">
//                             <span className="font-semibold text-[var(--color-black)]">
//                               ID:
//                             </span>{" "}
//                             {product._id}
//                           </p>

//                           <div className="mt-2">
//                             <span
//                               className={`text-xs font-semibold px-3 py-1 rounded-full ${
//                                 product.inStock
//                                   ? "text-[var(--color-primary)]"
//                                   : "text-[var(--color-error)]"
//                               }`}
//                             >
//                               {product.inStock ? "In Stock" : "Out of Stock"}
//                             </span>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Description */}
//                       <div>
//                         <p className="text-xs font-semibold text-[var(--color-black)]/70 uppercase">
//                           Description
//                         </p>
//                         <p className="text-sm text-[var(--color-gray-dark)] mt-1 leading-relaxed line-clamp-3">
//                           {product.description}
//                         </p>
//                       </div>

//                       {/* Action */}
//                       <div className="flex justify-end">
//                        <button
//   onClick={() => handleOpenPopup(product)}
//   disabled={!product.inStock || adding}
//   className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition ${
//     product.inStock && !adding
//       ? "bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-hover)]"
//       : "bg-[var(--color-gray)] text-[var(--color-black)] cursor-not-allowed"
//   }`}
// >
//   <Plus size={16} />
//   {adding ? "Adding..." : "Add"}
// </button>

//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}

//             {/* Pagination */}
//             {!isLoading && !isError && filteredProducts.length > 0 && totalPages > 1 && (
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[var(--color-white)]">
//                 <p className="text-sm text-[var(--color-gray-dark)]">
//                   Showing{" "}
//                   <span className="font-semibold text-[var(--color-black)]">
//                     {(page - 1) * rowsPerPage + 1}
//                   </span>{" "}
//                   -{" "}
//                   <span className="font-semibold text-[var(--color-black)]">
//                     {Math.min(page * rowsPerPage, filteredProducts.length)}
//                   </span>{" "}
//                   of{" "}
//                   <span className="font-semibold text-[var(--color-black)]">
//                     {filteredProducts.length}
//                   </span>
//                 </p>

//                 <div className="flex items-center justify-end gap-2">
//                   <button
//                     onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
//                     disabled={page === 1}
//                     className={`px-4 py-2 rounded-2xl border text-sm font-semibold transition ${
//                       page === 1
//                         ? "bg-[var(--color-white)] text-[var(--color-gray)] cursor-not-allowed"
//                         : "bg-[var(--color-white)] hover:bg-[var(--color-gray)] text-[var(--color-black)]"
//                     }`}
//                   >
//                     <span className="flex items-center gap-1">
//                       <ChevronLeft size={16} /> Prev
//                     </span>
//                   </button>

//                   <p className="text-sm font-semibold text-[var(--color-black)] px-2">
//                     {page}/{totalPages}
//                   </p>

//                   <button
//                     onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
//                     disabled={page === totalPages}
//                     className={`px-4 py-2 rounded-2xl border text-sm font-semibold transition ${
//                       page === totalPages
//                         ? "bg-[var(--color-white)] text-[var(--color-gray)] cursor-not-allowed"
//                         : "bg-[var(--color-white)] hover:bg-[var(--color-gray)] text-[var(--color-black)]"
//                     }`}
//                   >
//                     <span className="flex items-center gap-1">
//                       Next <ChevronRight size={16} />
//                     </span>
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Popup Modal */}
//           <Modal
//             open={openModal}
//             onClose={() => {
//               setOpenModal(false);
//               setSelectedProduct(null);
//             }}
//             title="Add Product"
//           >
//             {selectedProduct && (
//               <ProductForm
//                 initialData={selectedProduct}
//                 onSubmit={handleSaveProduct}
//               />
//             )}
//           </Modal>
//         </main>
//       </div>
//     </div>
//   );
// }



import { useMemo, useState } from "react";
import TopHeader from "../components/DashboardHeader";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import Modal from "@/components/shared/Modal";
import ProductForm from "@/features/add-products/components/ProductForm";
import {
  useAddVendorProductMutation,
  useAllProductsQuery,
} from "@/hooks/useProductsQuery";

export default function AllProductList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const rowsPerPage = 10;

  const [openModal, setOpenModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

 
  const payload = useMemo(() => {
    return {};
  }, []);

  //  API CALL (POST)
  const { data, isLoading, isError } = useAllProductsQuery(payload);

  //  normalize products
  const products = useMemo(() => {
    if (Array.isArray(data?.products)) return data.products;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data)) return data;
    return [];
  }, [data]);

  //  Add mutation
  const { mutate: addProductApi, isPending: adding } =
    useAddVendorProductMutation();

  //  Search (frontend only)
  const filteredProducts = useMemo(() => {
    if (!search) return products;
    return products.filter((p) =>
      p.title?.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  // Pagination (frontend only now)
  const totalPages = Math.ceil(filteredProducts.length / rowsPerPage);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return filteredProducts.slice(start, end);
  }, [filteredProducts, page]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  // Open popup
  const handleOpenPopup = (product) => {
    setSelectedProduct({
      productId: product._id,
      title: product.title,
      description: product.description,
      image: product?.photos?.[0] || "",
      perks: product.perks || [],
      extraInfo: product.extraInfo || "",
      price: "",
      discountPrice: "",
      quantity: "",
    });

    setOpenModal(true);
  };


  const handleSaveProduct = (formData) => {
    const payload = {
      productId: formData.productId,
      price: formData.price,
      discountPrice: formData.discountPrice,
      quantity: formData.quantity,
    };

    addProductApi(payload, {
      onSuccess: () => {
        alert("Product added successfully ");
        setOpenModal(false);
        setSelectedProduct(null);
      },
      onError: (err) => {
        console.log("Add product error:", err);
        alert("Failed to add product ");
      },
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-black-hover)]/20">
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        <TopHeader />

        {/* Page Content */}
        <main className="flex-1 w-full py-6 sm:py-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* ================== TOP HEADER CARD ================== */}
            <div className="relative overflow-hidden bg-[var(--color-white)]">
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--color-primary)]/10 via-transparent to-transparent" />

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Title */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[var(--color-black)]">
                    Product List
                  </h1>
                  <p className="text-sm sm:text-base text-[var(--color-black)]/60 mt-1">
                    Browse products and add them with your own price & quantity.
                  </p>
                </div>

                {/* Search */}
                <div className="w-full sm:w-[340px]">
                  <div
                    className="flex items-center gap-2
                    px-4 py-3 rounded-2xl
                    border border-[var(--color-gray)]
                    bg-[var(--color-white)]
                    focus-within:border-[var(--color-primary)]
                    transition"
                  >
                    <Search size={18} className="text-[var(--color-black)]/50" />
                    <input
                      value={search}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search product..."
                      className="w-full outline-none bg-transparent text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ERROR */}
            {isError && (
              <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] p-10 text-center shadow-sm">
                <p className="text-lg font-semibold text-[var(--color-error)]">
                  Failed to load products
                </p>
                <p className="text-sm text-[var(--color-gray-dark)] mt-1">
                  Please check API or internet connection.
                </p>
              </div>
            )}

            {/* LOADING */}
            {isLoading && (
              <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] p-10 text-center shadow-sm">
                <p className="text-lg font-semibold text-[var(--color-black)]">
                  Loading products...
                </p>
              </div>
            )}

            {/* EMPTY */}
            {!isLoading && !isError && paginatedProducts.length === 0 && (
              <div className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] p-10 text-center shadow-sm">
                <p className="text-lg font-semibold text-[var(--color-black)]">
                  No products found
                </p>
                <p className="text-sm text-[var(--color-gray-dark)] mt-1">
                  Try searching with a different keyword.
                </p>
              </div>
            )}

            {/* ================== DESKTOP TABLE ================== */}
            {!isLoading && !isError && paginatedProducts.length > 0 && (
              <div className="hidden lg:block rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[1000px] table-fixed">
                    <thead className="bg-[var(--color-light-gray)] sticky top-0 z-10">
                      <tr className="text-left text-xs font-bold uppercase text-[var(--color-black)]/70">
                        <th className="px-4 py-4 w-[90px]">Photo</th>
                        <th className="px-4 py-4 w-[180px]">ID</th>
                        <th className="px-4 py-4 w-[220px]">Title</th>
                        <th className="px-4 py-4">Description</th>
                        <th className="px-4 py-4 w-[140px]">Stock</th>
                        <th className="px-4 py-4 w-[150px] text-right">
                          Action
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {paginatedProducts.map((product, index) => {
                        const img =
                          product?.photos?.[0] || "/assets/images/no-image.png";

                        return (
                          <tr
                            key={product._id}
                            className={`
                              border-t border-[var(--color-gray)]
                              transition
                              ${
                                index % 2 === 0
                                  ? "bg-[var(--color-white)]"
                                  : "bg-[var(--color-black-hover)]/20"
                              }
                              hover:bg-[var(--color-black-hover)]/50
                            `}
                          >
                            <td className="px-4 py-4 align-middle">
                              <div className="h-12 w-12 rounded-2xl bg-[var(--color-light-gray)] overflow-hidden flex items-center justify-center">
                                <img
                                  src={img}
                                  alt={product.title}
                                  className="h-full w-full object-contain p-1"
                                />
                              </div>
                            </td>

                            <td className="px-4 py-4 align-middle whitespace-nowrap text-sm font-semibold text-[var(--color-black)]">
                              {product._id}
                            </td>

                            <td className="px-4 py-4 align-middle text-sm font-semibold text-[var(--color-black)]">
                              {product.title}
                            </td>

                            <td className="px-4 py-4 align-middle text-sm text-[var(--color-gray-dark)]">
                              <p className="line-clamp-2 leading-relaxed">
                                {product.description}
                              </p>
                            </td>

                            <td className="px-4 py-4 align-middle">
                              <span
                                className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                  product.inStock
                                    ? "text-[var(--color-primary)]"
                                    : "text-[var(--color-error)]"
                                }`}
                              >
                                {product.inStock ? "In Stock" : "Out of Stock"}
                              </span>
                            </td>

                            <td className="px-4 py-4 align-middle text-right">
                              <button
                                onClick={() => handleOpenPopup(product)}
                                disabled={!product.inStock || adding}
                                className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                                  product.inStock && !adding
                                    ? "bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-hover)]"
                                    : "bg-[var(--color-gray)] text-[var(--color-black)] cursor-not-allowed"
                                }`}
                              >
                                <Plus size={16} />
                                {adding ? "Adding..." : "Add to my profile"}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ================== MOBILE + MEDIUM CARDS ================== */}
            {!isLoading && !isError && paginatedProducts.length > 0 && (
              <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
                {paginatedProducts.map((product) => {
                  const img =
                    product?.photos?.[0] || "/assets/images/no-image.png";

                  return (
                    <div
                      key={product._id}
                      className="rounded-3xl border border-[var(--color-gray)] bg-[var(--color-white)] shadow-sm p-4 sm:p-5 space-y-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="h-16 w-16 rounded-2xl bg-[var(--color-light-gray)] overflow-hidden flex items-center justify-center shrink-0">
                          <img
                            src={img}
                            alt={product.title}
                            className="h-full w-full object-contain p-1"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-base font-bold text-[var(--color-black)] truncate">
                            {product.title}
                          </p>

                          <p className="text-xs text-[var(--color-gray-dark)] mt-1 break-all">
                            <span className="font-semibold text-[var(--color-black)]">
                              ID:
                            </span>{" "}
                            {product._id}
                          </p>

                          <div className="mt-2">
                            <span
                              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                                product.inStock
                                  ? "text-[var(--color-primary)]"
                                  : "text-[var(--color-error)]"
                              }`}
                            >
                              {product.inStock ? "In Stock" : "Out of Stock"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-[var(--color-black)]/70 uppercase">
                          Description
                        </p>
                        <p className="text-sm text-[var(--color-gray-dark)] mt-1 leading-relaxed line-clamp-3">
                          {product.description}
                        </p>
                      </div>

                      <div className="flex justify-end">
                        <button
                          onClick={() => handleOpenPopup(product)}
                          disabled={!product.inStock || adding}
                          className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                            product.inStock && !adding
                              ? "bg-[var(--color-primary)] text-[var(--color-white)] hover:bg-[var(--color-primary-hover)]"
                              : "bg-[var(--color-gray)] text-[var(--color-black)] cursor-not-allowed"
                          }`}
                        >
                          <Plus size={16} />
                          {adding ? "Adding..." : "Add"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {!isLoading && !isError && totalPages > 1 && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[var(--color-white)]">
                <p className="text-sm text-[var(--color-gray-dark)]">
                  Showing{" "}
                  <span className="font-semibold text-[var(--color-black)]">
                    {(page - 1) * rowsPerPage + 1}
                  </span>{" "}
                  -{" "}
                  <span className="font-semibold text-[var(--color-black)]">
                    {Math.min(page * rowsPerPage, filteredProducts.length)}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-[var(--color-black)]">
                    {filteredProducts.length}
                  </span>
                </p>

                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    className={`px-4 py-2 rounded-2xl border text-sm font-semibold transition ${
                      page === 1
                        ? "bg-[var(--color-white)] text-[var(--color-gray)] cursor-not-allowed"
                        : "bg-[var(--color-white)] hover:bg-[var(--color-gray)] text-[var(--color-black)]"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <ChevronLeft size={16} /> Prev
                    </span>
                  </button>

                  <p className="text-sm font-semibold text-[var(--color-black)] px-2">
                    {page}/{totalPages}
                  </p>

                  <button
                    onClick={() =>
                      setPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={page === totalPages}
                    className={`px-4 py-2 rounded-2xl border text-sm font-semibold transition ${
                      page === totalPages
                        ? "bg-[var(--color-white)] text-[var(--color-gray)] cursor-not-allowed"
                        : "bg-[var(--color-white)] hover:bg-[var(--color-gray)] text-[var(--color-black)]"
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      Next <ChevronRight size={16} />
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Popup Modal */}
          <Modal
            open={openModal}
            onClose={() => {
              setOpenModal(false);
              setSelectedProduct(null);
            }}
            title="Add Product"
          >
            {selectedProduct && (
              <ProductForm initialData={selectedProduct} onSubmit={handleSaveProduct} />
            )}
          </Modal>
        </main>
      </div>
    </div>
  );
}
