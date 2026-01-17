// import { useState } from "react";
// import EmptyState from "../components/EmptyState";
// import ProductTable from "../components/ProductTable";
// import ProductsFormModal from "../components/ProductsFormModal";
// import ProductForm from "../components/ProductForm";
// import ContentWrapper from "@/components/shared/ContentWrapper";
// import { useUpdateProductMutation ,useDeleteProductMutation} from "@/hooks/useProductsQuery";



// export default function Products() {
//   const [items, setItems] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [editingIndex, setEditingIndex] = useState(null);

//   const updateProductMutation = useUpdateProductMutation();
//   const deleteProductMutation = useDeleteProductMutation();

//   const productIds = items
//     .filter((_, i) => i !== editingIndex)
//     .map((p) => p.productId);

 
//   const handleSubmit = (data) => {
  
//     if (editingIndex !== null) {
//       const productId = items[editingIndex].productId;

//       updateProductMutation.mutate(
//         { id: productId, payload: data },
//         {
//           onSuccess: (updatedProduct) => {
//             setItems((prev) => {
//               const copy = [...prev];
//               copy[editingIndex] = updatedProduct;
//               return copy;
//             });

//             setShowModal(false);
//             setEditingIndex(null);
//           },
//         }
//       );
//       return;
//     }

//     // ➕ ADD
//     setItems((prev) => [...prev, data]);
//     setShowModal(false);
//   };

//   /* ---------------- DELETE ---------------- */
//   const handleDelete = (index) => {
//     const productId = items[index].productId;

//     deleteProductMutation.mutate(productId, {
//       onSuccess: () => {
//         setItems((prev) =>
//           prev.filter((_, i) => i !== index)
//         );
//       },
//     });
//   };

//   return (
//     <ContentWrapper>
//       <div className="min-h-screen sm:mt-28 lg:mt-32 ">
//         <div className="max-w-7xl mx-auto">
//           {items.length === 0 ? (
//             <EmptyState onAdd={() => setShowModal(true)} />
//           ) : (
//             <ProductTable
//               items={items}
//               onEdit={(i) => {
//                 setEditingIndex(i);
//                 setShowModal(true);
//               }}
//               onDelete={handleDelete}
//               onAdd={() => {
//                 setEditingIndex(null);
//                 setShowModal(true);
//               }}
//             />
//           )}
//         </div>

//         {showModal && (
//           <ProductsFormModal onClose={() => setShowModal(false)}>
//             <ProductForm
//               initialData={
//                 editingIndex !== null
//                   ? items[editingIndex]
//                   : null
//               }
//               existingProductIds={productIds}
//               onSubmit={handleSubmit}
//             />
//           </ProductsFormModal>
//         )}
//       </div>
//     </ContentWrapper>
//   );
// }



import { useState } from "react";
import EmptyState from "../components/EmptyState";
import ProductTable from "../components/ProductTable";
import ProductsFormModal from "../components/ProductsFormModal";
import ProductForm from "../components/ProductForm";
import ContentWrapper from "@/components/shared/ContentWrapper";
import { useUpdateProductMutation, useDeleteProductMutation } from "@/hooks/useProductsQuery";
import Sidebar from "@/features/vendor-dashboard/components/Sidebar";
import TopHeader from "@/features/vendor-dashboard/components/DashboardHeader";



export default function Products() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const updateProductMutation = useUpdateProductMutation();
  const deleteProductMutation = useDeleteProductMutation();

  const productIds = items
    .filter((_, i) => i !== editingIndex)
    .map((p) => p.productId);

  const handleSubmit = (data) => {
    if (editingIndex !== null) {
      const productId = items[editingIndex].productId;

      updateProductMutation.mutate(
        { id: productId, payload: data },
        {
          onSuccess: (updatedProduct) => {
            setItems((prev) => {
              const copy = [...prev];
              copy[editingIndex] = updatedProduct;
              return copy;
            });

            setShowModal(false);
            setEditingIndex(null);
          },
        }
      );
      return;
    }

    setItems((prev) => [...prev, data]);
    setShowModal(false);
  };

  const handleDelete = (index) => {
    const productId = items[index].productId;

    deleteProductMutation.mutate(productId, {
      onSuccess: () => {
        setItems((prev) => prev.filter((_, i) => i !== index));
      },
    });
  };

  return (
    <ContentWrapper>
      <div className="min-h-screen flex bg-[var(--color-white)]">
        {/* Sidebar */}
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

        {/* Right Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <TopHeader onMenuClick={() => setSidebarOpen(true)} />

          {/* Main */}
          <main className="flex-1 ml-0 lg:ml-56 overflow-y-auto">
            <div className="min-h-screen px-6 py-8">
              <div className="max-w-7xl mx-auto">
                {items.length === 0 ? (
                  <EmptyState onAdd={() => setShowModal(true)} />
                ) : (
                  <ProductTable
                    items={items}
                    onEdit={(i) => {
                      setEditingIndex(i);
                      setShowModal(true);
                    }}
                    onDelete={handleDelete}
                    onAdd={() => {
                      setEditingIndex(null);
                      setShowModal(true);
                    }}
                  />
                )}
              </div>

              {/* Modal */}
              {showModal && (
                <ProductsFormModal onClose={() => setShowModal(false)}>
                  <ProductForm
                    initialData={editingIndex !== null ? items[editingIndex] : null}
                    existingProductIds={productIds}
                    onSubmit={handleSubmit}
                  />
                </ProductsFormModal>
              )}
            </div>
          </main>
        </div>
      </div>
    </ContentWrapper>
  );
}
