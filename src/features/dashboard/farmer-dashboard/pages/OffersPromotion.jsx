// import React from "react";
// import offersPromotionsData from "@/data/offersPromotionsData.json";
// import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
// import ContentWrapper from "@/components/shared/ContentWrapper";
// import useIsMobile from "@/hooks/useInMobile";

// function OffersPromotion() {
//   const isMobile = useIsMobile();
//   const { pageTitle, pageDescription, vendorOffers, ziraatOffers } =
//     offersPromotionsData;

//   return (
//     <ContentWrapper>
//       <div className="py-4 sm:py-6 space-y-6 sm:space-y-8">
//         {isMobile && (
//           <VendorDashboardHeader
//             title={pageTitle}
//             description={pageDescription}
//           />
//         )}

//         <div className="bg-[var(--color-white)] rounded-xl sm:rounded-2xl shadow-sm space-y-5">
//           <div>
//             <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
//               {vendorOffers.title}
//             </h2>
//             <p className="text-sm text-[var(--color-black)] mt-1">
//               {vendorOffers.description}
//             </p>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
//             {vendorOffers.offers.map((offer) => (
//               <div
//                 key={offer.id}
//                 className="border border-[var(--color-gray)] rounded-lg sm:rounded-xl p-4 transition"
//               >
//                 <h3 className="text-sm font-semibold text-[var(--color-black)]">
//                   {offer.title}
//                 </h3>
//                 <p className="mt-1 text-xs sm:text-sm text-[var(--color-black)]">
//                   {offer.description}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* <div className="flex justify-end">
//             <button className="w-full sm:w-auto py-2 rounded-lg text-sm font-medium text-[var(--color-white)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] transition">
//               {vendorOffers.actionButton}
//             </button>
//           </div> */}
//         </div>

//         <div className="bg-[var(--color-white)] rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm space-y-5">
//           <div>
//             <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
//               {ziraatOffers.title}
//             </h2>
//             <p className="text-sm text-[var(--color-black)] mt-1">
//               {ziraatOffers.description}
//             </p>
//           </div>

//           <div className="space-y-3">
//             {ziraatOffers.features.map((feature, index) => (
//               <div key={index} className="flex items-start gap-3">
//                 <span className="w-2 h-2 mt-2 rounded-full bg-[var(--color-secondary)]" />
//                 <p className="text-sm text-[var(--color-black)]">{feature}</p>
//               </div>
//             ))}
//           </div>

//           {/* <div className="flex flex-col sm:flex-row gap-3">
//             {ziraatOffers.actions.map((action, index) => (
//               <button
//                 key={index}
//                 className={
//                   action.type === "primary"
//                     ? "w-full sm:w-auto py-2 rounded-lg text-sm font-medium text-[var(--color-white)] bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-hover)] transition"
//                     : "w-full sm:w-auto py-2 rounded-lg text-sm font-medium text-[var(--color-primary)] border border-[var(--color-primary)] hover:bg-[var(--color-black-hover)] transition"
//                 }
//               >
//                 {action.label}
//               </button>
//             ))}
//           </div> */}
//         </div>
//       </div>
//     </ContentWrapper>
//   );
// }

// export default OffersPromotion;








import React from "react";
import { useNavigate } from "react-router-dom";
import offersPromotionsData from "@/data/offersPromotionsData.json";
import VendorDashboardHeader from "@/components/shared/VendorDashboardHeader";
import ContentWrapper from "@/components/shared/ContentWrapper";
import useIsMobile from "@/hooks/useInMobile";

function OffersPromotion() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const { pageTitle, pageDescription, vendorOffers, ziraatOffers } =
    offersPromotionsData;

  return (
    <ContentWrapper>
      <div className="py-4 sm:py-6 space-y-6 sm:space-y-8">
        {isMobile && (
          <VendorDashboardHeader
            title={pageTitle}
            description={pageDescription}
          />
        )}

        <div className="bg-[var(--color-white)] rounded-xl sm:rounded-2xl shadow-sm space-y-5">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              {vendorOffers.title}
            </h2>
            <p className="text-sm text-[var(--color-black)] mt-1">
              {vendorOffers.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {vendorOffers.offers.map((offer) => (
              <div
                key={offer.id}
                onClick={() => navigate(offer.path)}
                className="border border-[var(--color-gray)] rounded-lg sm:rounded-xl p-4 transition cursor-pointer hover:shadow-md"
              >
                <h3 className="text-sm font-semibold text-[var(--color-black)]">
                  {offer.title}
                </h3>

                <p className="mt-1 text-xs sm:text-sm text-[var(--color-black)]">
                  {offer.description}
                </p>
              </div>
            ))}
          </div>

          {/* <div className="flex justify-end">
            <button className="w-full sm:w-auto py-2 rounded-lg text-sm font-medium text-[var(--color-white)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] transition">
              {vendorOffers.actionButton}
            </button>
          </div> */}
        </div>

        <div className="bg-[var(--color-white)] rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[var(--color-black)]">
              {ziraatOffers.title}
            </h2>
            <p className="text-sm text-[var(--color-black)] mt-1">
              {ziraatOffers.description}
            </p>
          </div>

          <div className="space-y-3">
            {ziraatOffers.features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="w-2 h-2 mt-2 rounded-full bg-[var(--color-secondary)]" />
                <p className="text-sm text-[var(--color-black)]">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          {/* <div className="flex flex-col sm:flex-row gap-3">
            {ziraatOffers.actions.map((action, index) => (
              <button
                key={index}
                className={
                  action.type === "primary"
                    ? "w-full sm:w-auto py-2 rounded-lg text-sm font-medium text-[var(--color-white)] bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-hover)] transition"
                    : "w-full sm:w-auto py-2 rounded-lg text-sm font-medium text-[var(--color-primary)] border border-[var(--color-primary)] hover:bg-[var(--color-black-hover)] transition"
                }
              >
                {action.label}
              </button>
            ))}
          </div> */}
        </div>
      </div>
    </ContentWrapper>
  );
}

export default OffersPromotion;

