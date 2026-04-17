// import React, { useState } from "react";
// import { Search } from "lucide-react";
// import useIsMobile from "@/hooks/useInMobile";
// import DatePickerWithRange from "../ui/DatePickerWithRange";
// import ContentWrapper from "./ContentWrapper";

// const crops = ["Apple", "Rice", "Walnut", "Peach", "Almond"];
// const regions = ["Pulwama", "Sopore", "Shopian", "Anantnag", "Kulgam"];

// const SearchBar = ({ onSubmit }) => {
//   const isMobile = useIsMobile(900);

//   const [searchText, setSearchText] = useState("");
//   const [selectedCrop, setSelectedCrop] = useState("");
//   const [selectedRegion, setSelectedRegion] = useState("");
//   const [dateRange, setDateRange] = useState(null);

//   const handleSubmit = () => {
//     if (!searchText && !selectedCrop) {
//       alert("Please enter a pesticide or select a crop");
//       return;
//     }

//     onSubmit({
//       pesticide: searchText,
//       crop: selectedCrop,
//       region: selectedRegion,
//       when: dateRange,
//     });
//   };

//   if (isMobile) {
//     return (
//       <ContentWrapper>
//         <div className="w-full flex justify-center">
//           <div className="flex w-full max-w-md items-center rounded-full border-2 border-[var(--color-black-hover)] px-3 py-2">
//             <Search className="h-5 w-5 text-[var(--color-black)]/70" />
//             <input
//               type="text"
//               placeholder="Search pesticides"
//               className="ml-2 w-full border-none text-sm md:text-xs text-[var(--color-black)] placeholder-[var(--color-black)] focus:outline-none"
//               value={searchText}
//               onChange={(e) => setSearchText(e.target.value)}
//               onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
//             />
//           </div>
//         </div>
//       </ContentWrapper>
//     );
//   }

//   return (
//     <ContentWrapper compactScreen>
//       <div
//         className="flex items-center justify-between rounded-full border border-[var(--color-black-hover)]
//       bg-[var(--color-white)] px-4 pt-1 shadow-[0_2px_4px_rgba(0,0,0,0.08)] hover:shadow-md transition-shadow duration-200"
//       >
//         <div className="flex-1 border-r border-[var(--color-black-hover)] px-3">
//           <p className="text-sm md:text-xs font-medium text-[var(--color-black)]">
//             What
//           </p>
//           <input
//             type="text"
//             placeholder="Search pesticides"
//             className="w-full border-none text-sm md:text-xs text-[var(--color-black)] placeholder-[var(--color-black)] focus:outline-none"
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//           />
//         </div>

//         <div className="flex-1 border-r border-[var(--color-black-hover)] px-3">
//           <p className="text-xs md:text-xs font-medium text-[var(--color-black)]">
//             Crop
//           </p>
//           <select
//             className="w-full text-sm md:text-xs text-[var(--color-black)] focus:outline-none bg-[var(--color-white)]"
//             value={selectedCrop}
//             onChange={(e) => setSelectedCrop(e.target.value)}
//           >
//             <option value="">Select crop</option>
//             {crops.map((crop) => (
//               <option key={crop} value={crop}>
//                 {crop}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="flex-1 border-r border-[var(--color-black-hover)] px-3">
//           <p className="text-xs md:text-xs font-medium text-[var(--color-black)]">
//             Region
//           </p>
//           <select
//             className="w-full bg-transparent text-sm md:text-xs text-[var(--color-black)] focus:outline-none"
//             value={selectedRegion}
//             onChange={(e) => setSelectedRegion(e.target.value)}
//           >
//             <option value="">Select region</option>
//             {regions.map((region) => (
//               <option key={region} value={region}>
//                 {region}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="flex-1 px-3 py-3 max-h-fit">
//           <p className="text-xs md:text-xs font-medium text-[var(--color-black)] mb-1">
//             When
//           </p>
//           <DatePickerWithRange
//             setDateRange={setDateRange}
//             className="text-sm md:text-xs text-[var(--color-black)]"
//           />
//         </div>

//         <button
//           onClick={handleSubmit}
//           className="ml-3 flex h-10 w-10 items-center justify-center rounded-full
//         bg-[var(--color-secondary)] text-[var(--color-white)] shadow-md transition hover:bg-[var(--color-secondary-hover)]"
//         >
//           <Search className="h-4 w-4" />
//         </button>
//       </div>
//     </ContentWrapper>
//   );
// };

// export default SearchBar;
import { Search } from "lucide-react";
import React, { useState } from "react";

function SearchBar({
  className = "",
  placeholder = "Search...",
  onSearch,
  defaultValue = "",
}) {
  const [query, setQuery] = useState(defaultValue);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value.trim());
  };

  return (
    <div className={`w-full flex justify-center ${className}`}>
      <div
        className="flex items-center bg-[var(--color-white)] border border-[var(--color-border)]
         overflow-hidden w-96 max-w-md sm:max-w-lg"
      >
        <Search size={18} className="ml-4 text-[var(--color-secondary)]" />

        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
          className="flex-1 px-3 py-2.5 text-sm sm:text-base
          outline-none bg-transparent text-[var(--color-black)] placeholder-gray-400"
        />
      </div>
    </div>
  );
}

export default SearchBar;
