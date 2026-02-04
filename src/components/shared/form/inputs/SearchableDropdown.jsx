import { ChevronDown, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

export default function SingleSelectDropdown({
  name,
  label,
  options = [],
  optional = false,
  error,
  searchable = false,
  placeholder,
  disabled = false,
}) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const dropdownRef = useRef(null);

  const filteredOptions = useMemo(() => {
    if (!searchable || !searchText) return options;
    return options.filter((o) =>
      o.label.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [options, searchText, searchable]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <Controller
      control={control}
      name={name}
      defaultValue=""
      render={({ field: { value, onChange }, fieldState }) => {
        const liveError = fieldState?.error || error;
        const selected = options.find((o) => o.value === value);

        return (
          <div className="relative flex flex-col gap-1.5" ref={dropdownRef}>
            {/* Label */}
            {label && (
              <label className="text-sm font-medium text-gray-800">
                {label}
                {!optional && <span className="ml-1 text-red-500">*</span>}
              </label>
            )}

            {/* Trigger */}
            <button
              type="button"
              disabled={disabled}
              onClick={() => setOpen((v) => !v)}
              className={`
                flex items-center justify-between
                rounded-md border px-4 py-3 text-sm
                bg-white transition
                ${disabled && "bg-gray-100 cursor-not-allowed"}
                ${liveError ? "border-red-500" : "border-gray-300 hover:border-gray-400"}
              `}
            >
              <span className={selected ? "text-gray-900" : "text-gray-400"}>
                {selected?.label || placeholder || `Select ${label}`}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-gray-400 transition-transform ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Error */}
            {liveError && (
              <p className="text-xs text-red-500 mt-1">Required field</p>
            )}

            {/* Dropdown */}
            {open && !disabled && (
              <div className="absolute z-40 mt-1 w-full rounded-md border bg-white shadow-lg">
                {/* Search */}
                {searchable && (
                  <div className="p-2 border-b">
                    <div className="flex items-center gap-2 rounded-md border px-2 py-1.5">
                      <Search className="h-4 w-4 text-gray-400" />
                      <input
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder={`Search ${label}`}
                        className="flex-1 text-sm outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Options */}
                <div className="max-h-60 overflow-y-auto">
                  {filteredOptions.map((item) => (
                    <div
                      key={item.value}
                      onClick={() => {
                        onChange(item.value);
                        setOpen(false);
                        setSearchText("");
                      }}
                      className={`
                        px-4 py-2.5 text-sm cursor-pointer
                        hover:bg-gray-50
                        ${
                          item.value === value
                            ? "bg-primary/5 text-primary font-medium"
                            : "text-gray-800"
                        }
                      `}
                    >
                      {item.label}
                    </div>
                  ))}

                  {!filteredOptions.length && (
                    <p className="px-4 py-4 text-sm text-gray-400 text-center">
                      No results found
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      }}
    />
  );
}
