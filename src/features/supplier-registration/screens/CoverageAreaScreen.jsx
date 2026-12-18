import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  Edit3,
  Loader2,
  MapPin,
  Plus,
  Power,
  Search,
  Trash2,
  X,
} from "lucide-react";
import ContentWrapper from "@/components/shared/ContentWrapper";
import CoverageMap from "../components/CoverageMap";
import CoverageConfigModal from "../components/CoverageConfigModal";
import ConfirmDeleteModal from "../vendorProfileCompletion/components/ConfirmDeleteModal";
import {
  reverseGeocode,
  searchLocations,
} from "../services/mapProviderService";
import {
  createVendorCoveragePoint,
  deleteVendorCoveragePoint,
  getVendorCoveragePoints,
  toggleVendorCoveragePointStatus,
  updateVendorCoveragePoint,
} from "../services/vendorCoverageService";
import {
  formatCoordinates,
  isWithinProductDelivery,
  isWithinServiceCoverage,
} from "../utils/coverageUtils";

export default function CoverageAreaScreen() {
  const navigate = useNavigate();

  const [savedPoints, setSavedPoints] = useState([]);
  const [points, setPoints] = useState([]);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isSavingAll, setIsSavingAll] = useState(false);

  // Map viewport & temporary search highlight (does not create a coverage point)
  const [viewportCenter, setViewportCenter] = useState([30.6425, 76.8173]);
  const [viewportZoom, setViewportZoom] = useState(11);
  const [searchedArea, setSearchedArea] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isLocatingUser, setIsLocatingUser] = useState(false);
  const hasSavedPointsRef = useRef(false);

  // Two-way hover sync between table rows and map circles
  const [hoveredPointId, setHoveredPointId] = useState(null);

  // Point-selection & modal state ("idle" | "add" | "relocate")
  const [selectionMode, setSelectionMode] = useState("idle");
  const [tempMarkerPosition, setTempMarkerPosition] = useState(null);
  const [pendingAddress, setPendingAddress] = useState("");
  const [isGeocoding, setIsGeocoding] = useState(false);

  // Modal & active edit target
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPoint, setEditingPoint] = useState(null);
  const [editDraftCoords, setEditDraftCoords] = useState(null);
  const [editDraftAddress, setEditDraftAddress] = useState("");
  const [isSubmittingModal, setIsSubmittingModal] = useState(false);

  // Row-level status / delete state
  const [togglingId, setTogglingId] = useState(null);
  const [pointToDelete, setPointToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isCoverageTipsModalOpen, setIsCoverageTipsModalOpen] = useState(false);

  // Search bar state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchAbortRef = useRef(null);
  const reverseAbortRef = useRef(null);
  const searchContainerRef = useRef(null);

  // Load saved coverage points on mount
  useEffect(() => {
    let active = true;
    const loadPoints = async () => {
      setIsLoadingInitial(true);
      setLoadError("");
      try {
        const res = await getVendorCoveragePoints();
        if (!active) return;
        const items = Array.isArray(res?.items) ? res.items : [];
        setSavedPoints(items);
        setPoints(items);
        if (items.length > 0) {
          hasSavedPointsRef.current = true;
          setViewportCenter([
            Number(items[0].originLatitude),
            Number(items[0].originLongitude),
          ]);
          setViewportZoom(11);
        }
      } catch (err) {
        if (!active) return;
        setLoadError(
          err?.response?.data?.message ||
            "Could not load saved coverage points."
        );
      } finally {
        if (active) setIsLoadingInitial(false);
      }
    };

    loadPoints();
    return () => {
      active = false;
    };
  }, []);

  const locateUser = useCallback((options = { centerOnSuccess: false, showErrorToast: false }) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      if (options.showErrorToast) {
        toast.error("Geolocation is not supported by your browser.");
      }
      return;
    }

    setIsLocatingUser(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setCurrentLocation({ lat, lng });
        setIsLocatingUser(false);
        if (options.centerOnSuccess || !hasSavedPointsRef.current) {
          setViewportCenter([lat, lng]);
          setViewportZoom(13);
        }
      },
      (err) => {
        setIsLocatingUser(false);
        if (options.showErrorToast) {
          const msg =
            err?.code === 1
              ? "Location permission denied. Please allow location access in your browser."
              : "Could not detect your current location.";
          toast.error(msg);
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, []);

  // Detect browser geolocation on page load
  useEffect(() => {
    locateUser({ centerOnSuccess: false, showErrorToast: false });
  }, [locateUser]);

  const handleLocateButtonClick = useCallback(() => {
    if (currentLocation) {
      setViewportCenter([currentLocation.lat, currentLocation.lng]);
      setViewportZoom(13);
      return;
    }
    locateUser({ centerOnSuccess: true, showErrorToast: true });
  }, [currentLocation, locateUser]);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced Nominatim search (navigation only)
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length < 2) {
      setSearchResults([]);
      setSearchError("");
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      if (searchAbortRef.current) {
        searchAbortRef.current.abort();
      }
      const controller = new AbortController();
      searchAbortRef.current = controller;

      setIsSearching(true);
      setSearchError("");
      try {
        const results = await searchLocations(trimmed, {
          signal: controller.signal,
        });
        setSearchResults(results);
        setShowSuggestions(true);
        if (results.length === 0) {
          setSearchError("No matching locations found.");
        }
      } catch (err) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
          return;
        }
        setSearchError(
          "Location search is temporarily unavailable. You can still pan/zoom the map manually."
        );
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Search only navigates and highlights the area; never creates a coverage point or opens modal
  const handleSelectSearchResult = (item) => {
    setShowSuggestions(false);
    setSearchQuery(item.displayName);
    setSearchError("");
    setViewportCenter([item.lat, item.lng]);
    setViewportZoom(13);
    setSearchedArea({
      lat: item.lat,
      lng: item.lng,
      label: item.shortName || item.displayName,
    });
  };

  const resolveAddressForCoords = useCallback(async (lat, lng) => {
    if (reverseAbortRef.current) {
      reverseAbortRef.current.abort();
    }
    const controller = new AbortController();
    reverseAbortRef.current = controller;

    setIsGeocoding(true);
    try {
      const geo = await reverseGeocode(lat, lng, { signal: controller.signal });
      if (geo.failed) {
        toast.info(
          "Address lookup unavailable; using coordinates for location."
        );
      }
      return geo.shortName || geo.address;
    } catch (err) {
      if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
        return null;
      }
      return formatCoordinates(lat, lng);
    } finally {
      setIsGeocoding(false);
    }
  }, []);

  const handleStartAddPoint = () => {
    setEditingPoint(null);
    setEditDraftCoords(null);
    setEditDraftAddress("");
    setTempMarkerPosition(null);
    setPendingAddress("");
    setSelectionMode("add");
  };

  const handleAddCurrentLocationPoint = useCallback(
    async (lat, lng) => {
      setEditingPoint(null);
      setEditDraftCoords(null);
      setEditDraftAddress("");
      setSelectionMode("idle");
      setSearchedArea(null);
      setTempMarkerPosition([lat, lng]);
      setPendingAddress("");
      setIsModalOpen(true);
      const resolved = await resolveAddressForCoords(lat, lng);
      if (resolved) setPendingAddress(resolved);
    },
    [resolveAddressForCoords]
  );

  const handleCancelSelectionMode = () => {
    setSelectionMode("idle");
    setTempMarkerPosition(null);
    setPendingAddress("");
    if (editingPoint) {
      setEditingPoint(null);
      setEditDraftCoords(null);
      setEditDraftAddress("");
    }
  };

  const handleMapClickPosition = useCallback(
    async (lat, lng) => {
      if (selectionMode === "add") {
        setTempMarkerPosition([lat, lng]);
        setSearchedArea(null);
        setIsModalOpen(true);
        const resolved = await resolveAddressForCoords(lat, lng);
        if (resolved) setPendingAddress(resolved);
      } else if (selectionMode === "relocate" && editingPoint) {
        setEditDraftCoords([lat, lng]);
        setTempMarkerPosition([lat, lng]);
        setIsModalOpen(true);
        setSelectionMode("idle");
        const resolved = await resolveAddressForCoords(lat, lng);
        if (resolved) setEditDraftAddress(resolved);
      }
    },
    [selectionMode, editingPoint, resolveAddressForCoords]
  );

  const handleMarkerDragEnd = useCallback(
    async (pointId, lat, lng) => {
      if (!editingPoint || editingPoint.id !== pointId) return;
      setEditDraftCoords([lat, lng]);
      setTempMarkerPosition([lat, lng]);
      setIsModalOpen(true);
      setSelectionMode("idle");
      const resolved = await resolveAddressForCoords(lat, lng);
      if (resolved) setEditDraftAddress(resolved);
    },
    [editingPoint, resolveAddressForCoords]
  );

  const handleStartEditRow = (point) => {
    setSelectionMode("idle");
    setTempMarkerPosition(null);
    setEditingPoint(point);
    setEditDraftCoords([
      Number(point.originLatitude),
      Number(point.originLongitude),
    ]);
    setEditDraftAddress(point.originAddress);
    setViewportCenter([
      Number(point.originLatitude),
      Number(point.originLongitude),
    ]);
    setViewportZoom(12);
    setIsModalOpen(true);
  };

  const handleMoveOnMapDuringEdit = () => {
    setIsModalOpen(false);
    setSelectionMode("relocate");
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setTempMarkerPosition(null);
    setPendingAddress("");
    setEditingPoint(null);
    setEditDraftCoords(null);
    setEditDraftAddress("");
    setSelectionMode("idle");
  };

  const handleModalApply = ({
    productDeliveryRadiusKm,
    serviceCoverageRadiusKm,
  }) => {
    setIsSubmittingModal(true);
    try {
      if (editingPoint) {
        const coords = editDraftCoords || [
          Number(editingPoint.originLatitude),
          Number(editingPoint.originLongitude),
        ];
        const address =
          editDraftAddress?.trim() ||
          editingPoint.originAddress ||
          formatCoordinates(coords[0], coords[1]);

        setPoints((prev) =>
          prev.map((p) =>
            p.id === editingPoint.id
              ? {
                  ...p,
                  originLatitude: Number(coords[0].toFixed(7)),
                  originLongitude: Number(coords[1].toFixed(7)),
                  originAddress: address,
                  productDeliveryRadiusKm,
                  serviceCoverageRadiusKm,
                }
              : p
          )
        );
      } else if (tempMarkerPosition) {
        const address =
          pendingAddress?.trim() ||
          formatCoordinates(tempMarkerPosition[0], tempMarkerPosition[1]);

        const draftPoint = {
          id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          isDraftNew: true,
          originLatitude: Number(tempMarkerPosition[0].toFixed(7)),
          originLongitude: Number(tempMarkerPosition[1].toFixed(7)),
          originAddress: address,
          productDeliveryRadiusKm,
          serviceCoverageRadiusKm,
          isActive: true,
        };

        setPoints((prev) => [...prev, draftPoint]);
      }

      handleModalCancel();
    } finally {
      setIsSubmittingModal(false);
    }
  };

  const handleToggleStatus = (point) => {
    const nextActive = point.isActive === false;
    setPoints((prev) =>
      prev.map((p) => (p.id === point.id ? { ...p, isActive: nextActive } : p))
    );
  };

  const handleConfirmDelete = () => {
    if (!pointToDelete) return;
    setPoints((prev) => prev.filter((p) => p.id !== pointToDelete.id));
    if (hoveredPointId === pointToDelete.id) {
      setHoveredPointId(null);
    }
    setPointToDelete(null);
  };

  const isCurrentLocationInCoverage = useMemo(() => {
    if (!currentLocation || !Array.isArray(points) || points.length === 0) {
      return false;
    }
    return points.some((pt) => {
      const origin = {
        lat: Number(pt.originLatitude),
        lng: Number(pt.originLongitude),
      };
      return (
        isWithinProductDelivery(
          origin,
          currentLocation,
          Number(pt.productDeliveryRadiusKm)
        ) ||
        isWithinServiceCoverage(
          origin,
          currentLocation,
          Number(pt.serviceCoverageRadiusKm)
        )
      );
    });
  }, [currentLocation, points]);

  const hasUnsavedChanges = useMemo(() => {
    if (points.length !== savedPoints.length) return true;
    const savedById = new Map(savedPoints.map((p) => [p.id, p]));
    for (const pt of points) {
      if (pt.isDraftNew) return true;
      const orig = savedById.get(pt.id);
      if (!orig) return true;
      if (
        Number(pt.originLatitude) !== Number(orig.originLatitude) ||
        Number(pt.originLongitude) !== Number(orig.originLongitude) ||
        (pt.originAddress || "") !== (orig.originAddress || "") ||
        Number(pt.productDeliveryRadiusKm) !== Number(orig.productDeliveryRadiusKm) ||
        Number(pt.serviceCoverageRadiusKm) !== Number(orig.serviceCoverageRadiusKm) ||
        (pt.isActive !== false) !== (orig.isActive !== false)
      ) {
        return true;
      }
    }
    return false;
  }, [points, savedPoints]);

  const handleCancelAll = () => {
    setPoints(savedPoints.map((p) => ({ ...p })));
    handleModalCancel();
    setHoveredPointId(null);
    setPointToDelete(null);
    toast.info("Unsaved coverage changes discarded.");
  };

  const handleSaveAll = async () => {
    if (!hasUnsavedChanges || isSavingAll) return;
    setIsSavingAll(true);
    try {
      const currentIds = new Set(
        points.filter((p) => !p.isDraftNew).map((p) => p.id)
      );
      const savedById = new Map(savedPoints.map((p) => [p.id, p]));

      // 1. Delete removed points
      for (const orig of savedPoints) {
        if (!currentIds.has(orig.id)) {
          await deleteVendorCoveragePoint(orig.id);
        }
      }

      // 2. Create new draft points
      for (const pt of points) {
        if (pt.isDraftNew) {
          await createVendorCoveragePoint({
            originLatitude: Number(Number(pt.originLatitude).toFixed(7)),
            originLongitude: Number(Number(pt.originLongitude).toFixed(7)),
            originAddress: pt.originAddress,
            productDeliveryRadiusKm: Number(pt.productDeliveryRadiusKm),
            serviceCoverageRadiusKm: Number(pt.serviceCoverageRadiusKm),
            isActive: pt.isActive !== false,
          });
        }
      }

      // 3. Update modified existing points & status toggles
      for (const pt of points) {
        if (pt.isDraftNew) continue;
        const orig = savedById.get(pt.id);
        if (!orig) continue;

        const fieldsChanged =
          Number(pt.originLatitude) !== Number(orig.originLatitude) ||
          Number(pt.originLongitude) !== Number(orig.originLongitude) ||
          (pt.originAddress || "") !== (orig.originAddress || "") ||
          Number(pt.productDeliveryRadiusKm) !== Number(orig.productDeliveryRadiusKm) ||
          Number(pt.serviceCoverageRadiusKm) !== Number(orig.serviceCoverageRadiusKm);

        const statusChanged =
          (pt.isActive !== false) !== (orig.isActive !== false);

        if (fieldsChanged) {
          await updateVendorCoveragePoint(pt.id, {
            originLatitude: Number(Number(pt.originLatitude).toFixed(7)),
            originLongitude: Number(Number(pt.originLongitude).toFixed(7)),
            originAddress: pt.originAddress,
            productDeliveryRadiusKm: Number(pt.productDeliveryRadiusKm),
            serviceCoverageRadiusKm: Number(pt.serviceCoverageRadiusKm),
            isActive: pt.isActive !== false,
          });
        } else if (statusChanged) {
          await toggleVendorCoveragePointStatus(pt.id, pt.isActive !== false);
        }
      }

      const fresh = await getVendorCoveragePoints();
      const freshItems = Array.isArray(fresh?.items) ? fresh.items : [];
      setSavedPoints(freshItems);
      setPoints(freshItems);
      toast.success("Coverage area changes saved.");
    } catch (err) {
      const status = err?.response?.status;
      const serverMsg =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.message;
      toast.error(
        serverMsg
          ? `Failed to save coverage changes${status ? ` (${status})` : ""}: ${serverMsg}`
          : "Failed to save coverage changes."
      );
    } finally {
      setIsSavingAll(false);
    }
  };

  const modalLocationLabel = editingPoint
    ? editDraftAddress || editingPoint.originAddress
    : pendingAddress ||
      (tempMarkerPosition
        ? formatCoordinates(tempMarkerPosition[0], tempMarkerPosition[1])
        : "");

  return (
    <ContentWrapper>
      <div className="my-8 space-y-6">
        {/* Top Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate("/supplier-profile")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Profile</span>
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-900">
                  Set Your Coverage Area
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Search to navigate the map, then click{" "}
                  <strong>Add Point</strong> and click your exact location on
                  the map to configure delivery &amp; service radii.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleStartAddPoint}
              className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-semibold text-white transition-colors cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Point</span>
            </button>
          </div>

          {loadError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {loadError}
            </div>
          )}

          {/* Point Selection Mode Banner */}
          {selectionMode !== "idle" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              <div className="flex items-center gap-2 font-medium">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {selectionMode === "relocate" && editingPoint
                    ? `Click on the map or drag the marker to set the new location for "${editingPoint.originAddress}".`
                    : "Click on the map to select a coverage location."}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCancelSelectionMode}
                className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
              >
                Cancel Selection
              </button>
            </div>
          )}

          {/* Location Search Bar above Map (Navigation Only) */}
          <div ref={searchContainerRef} className="relative z-20">
            <label
              htmlFor="coverage-location-search"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
            >
              Search Location to Navigate Map
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="coverage-location-search"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => {
                  if (searchResults.length > 0) setShowSuggestions(true);
                }}
                placeholder="Search city or area (e.g. Zirakpur, Mohali, Chandigarh)..."
                className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
              {isSearching ? (
                <Loader2 className="w-4 h-4 text-emerald-600 animate-spin absolute right-3.5 top-1/2 -translate-y-1/2" />
              ) : (
                searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchResults([]);
                      setSearchError("");
                      setSearchedArea(null);
                      setShowSuggestions(false);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )
              )}
            </div>

            {searchError && (
              <p className="mt-1.5 text-xs text-amber-700">{searchError}</p>
            )}

            {showSuggestions && searchResults.length > 0 && (
              <ul className="absolute left-0 right-0 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg divide-y divide-slate-100 z-30">
                {searchResults.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectSearchResult(item)}
                      className="w-full text-left px-4 py-2.5 hover:bg-emerald-50/70 transition-colors flex items-start gap-2.5 cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 line-clamp-2">
                        {item.displayName}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Interactive Map */}
          {isLoadingInitial ? (
            <div className="h-[380px] md:h-[460px] rounded-2xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center gap-2 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
              <span className="text-sm font-medium">
                Loading your coverage points...
              </span>
            </div>
          ) : (
            <CoverageMap
              points={points}
              hoveredPointId={hoveredPointId}
              onHoverPoint={setHoveredPointId}
              searchedArea={searchedArea}
              currentLocation={currentLocation}
              isCurrentLocationInCoverage={isCurrentLocationInCoverage}
              isLocatingUser={isLocatingUser}
              onLocateMe={handleLocateButtonClick}
              onAddCurrentLocation={handleAddCurrentLocationPoint}
              onOpenCoverageTips={() => setIsCoverageTipsModalOpen(true)}
              selectionMode={selectionMode}
              tempMarkerPosition={tempMarkerPosition}
              editingPointId={editingPoint?.id ?? null}
              viewportCenter={viewportCenter}
              viewportZoom={viewportZoom}
              onMapClickPosition={handleMapClickPosition}
              onMarkerDragEnd={handleMarkerDragEnd}
            />
          )}

          {/* Coverage Points Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base md:text-lg font-bold text-slate-900">
                Configured Coverage Points
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                {points.length} {points.length === 1 ? "point" : "points"}
              </span>
            </div>

            {points.length > 0 ? (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600">
                      <th className="px-4 py-3">Location</th>
                      <th className="px-4 py-3">Product Delivery</th>
                      <th className="px-4 py-3">Service Coverage</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                    {points.map((point) => {
                      const isActive = point.isActive !== false;
                      const isHovered = point.id === hoveredPointId;
                      const isToggling = togglingId === point.id;

                      return (
                        <tr
                          key={point.id}
                          onMouseEnter={() => setHoveredPointId(point.id)}
                          onMouseLeave={() => setHoveredPointId(null)}
                          className={`transition-all duration-150 ${
                            isHovered
                              ? "bg-yellow-50/80 ring-2 ring-inset ring-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.45)]"
                              : "hover:bg-slate-50/60"
                          } ${!isActive ? "opacity-75" : ""}`}
                        >
                          <td className="px-4 py-3.5 font-semibold text-slate-900 max-w-xs">
                            <div className="flex items-start gap-2">
                              <MapPin
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isActive
                                    ? "text-emerald-600"
                                    : "text-slate-400"
                                }`}
                              />
                              <span className="break-words">
                                {point.originAddress}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 font-semibold text-blue-700 whitespace-nowrap">
                            {point.productDeliveryRadiusKm} km
                          </td>
                          <td className="px-4 py-3.5 font-semibold text-emerald-700 whitespace-nowrap">
                            {point.serviceCoverageRadiusKm} km
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                isActive
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-slate-200 text-slate-700"
                              }`}
                            >
                              {isActive ? "Active" : "Inactive"}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap text-right">
                            <div className="inline-flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => handleStartEditRow(point)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleToggleStatus(point)}
                                disabled={isToggling}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer disabled:opacity-50 ${
                                  isActive
                                    ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                                    : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                }`}
                              >
                                {isToggling ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Power className="w-3.5 h-3.5" />
                                )}
                                <span>
                                  {isActive ? "Deactivate" : "Activate"}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setPointToDelete(point)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-6 text-center text-sm text-slate-500">
                No coverage points configured yet. Click{" "}
                <strong>Add Point</strong> and select a location on the map to
                get started.
              </div>
            )}
          </div>

          {/* Bottom-Right Cancel / Save Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <div>
              {hasUnsavedChanges && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                  Unsaved changes — click Save to persist
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={handleCancelAll}
                disabled={!hasUnsavedChanges || isSavingAll}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAll}
                disabled={!hasUnsavedChanges || isSavingAll}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSavingAll && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{isSavingAll ? "Saving..." : "Save"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Coverage Point Modal */}
      <CoverageConfigModal
        isOpen={isModalOpen}
        mode={editingPoint ? "edit" : "create"}
        locationLabel={modalLocationLabel}
        initialProductRadius={editingPoint?.productDeliveryRadiusKm}
        initialServiceRadius={editingPoint?.serviceCoverageRadiusKm}
        isGeocoding={isGeocoding}
        isSubmitting={isSubmittingModal}
        onChangeLocationOnMap={
          editingPoint ? handleMoveOnMapDuringEdit : undefined
        }
        onCancel={handleModalCancel}
        onApply={handleModalApply}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        visible={Boolean(pointToDelete)}
        title="Delete Coverage Point"
        description={
          pointToDelete
            ? `Are you sure you want to delete the coverage point for "${pointToDelete.originAddress}"?`
            : ""
        }
        loading={isDeleting}
        onCancel={() => setPointToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Tips Modal when current location is already inside a coverage radius */}
      {isCoverageTipsModalOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setIsCoverageTipsModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white shadow-xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-slate-900">
                  Tips to Add Current Location
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCoverageTipsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4 text-sm text-slate-700">
              <p className="text-slate-600">
                Your current location already falls inside an existing coverage
                radius. To add it as its own coverage point, you can:
              </p>
              <ol className="list-decimal pl-5 space-y-2.5">
                <li>
                  <strong className="text-slate-900">
                    Add another nearby point outside the coverage area
                  </strong>{" "}
                  — select a nearby location on the map that lies outside your
                  current coverage circles.
                </li>
                <li>
                  <strong className="text-slate-900">
                    Remove the point that covers your current location
                  </strong>{" "}
                  — delete the existing coverage point in the table below that
                  covers your current location.
                </li>
              </ol>
              <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-3">
                Doing either of these actions will let you add your current
                location as a coverage area point.
              </p>
            </div>

            <div className="flex justify-end px-6 py-3.5 border-t border-slate-100 bg-slate-50/70">
              <button
                type="button"
                onClick={() => setIsCoverageTipsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </ContentWrapper>
  );
}
