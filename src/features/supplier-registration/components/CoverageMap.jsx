import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import {
  Circle,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
  useMapEvents,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { AlertTriangle } from "lucide-react";
import {
  hasGoogleMapsKey,
  isGoogleMapsAvailable,
  loadGoogleMaps,
  markGoogleMapsFailed,
  onGoogleMapsFailure,
} from "@/services/googleMapsLoader";

const DEFAULT_CENTER = [30.6425, 76.8173];

const defaultMarkerIcon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const tempMarkerIcon = L.divIcon({
  className: "",
  html: `<div style="width:20px;height:20px;border-radius:9999px;background:#f59e0b;border:3px solid #ffffff;box-shadow:0 0 0 4px rgba(245,158,11,0.35);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function escapeHtml(text) {
  if (!text) return "";
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function MapViewportController({ center, zoom }) {
  const map = useMap();

  useEffect(() => {
    if (center && Array.isArray(center) && center.length === 2) {
      map.setView(center, zoom || map.getZoom(), { animate: true });
    }
  }, [center, zoom, map]);

  return null;
}

function MapClickListener({ enabled, onMapClick }) {
  useMapEvents({
    click(e) {
      if (enabled && onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

function GoogleCoverageMap({
  points,
  hoveredPointId,
  onHoverPoint,
  searchedArea,
  isClickable,
  tempMarkerPosition,
  editingPointId,
  viewportCenter,
  viewportZoom,
  onMapClickPosition,
  onMarkerDragEnd,
  onFallback,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const overlaysRef = useRef([]);
  const infoWindowRef = useRef(null);
  const callbacksRef = useRef({
    isClickable,
    onMapClickPosition,
    onHoverPoint,
    onMarkerDragEnd,
    editingPointId,
  });

  callbacksRef.current = {
    isClickable,
    onMapClickPosition,
    onHoverPoint,
    onMarkerDragEnd,
    editingPointId,
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !window.google?.maps?.Map) {
      onFallback?.();
      return;
    }

    try {
      const center = viewportCenter || DEFAULT_CENTER;
      const map = new window.google.maps.Map(el, {
        center: { lat: Number(center[0]), lng: Number(center[1]) },
        zoom: viewportZoom || 11,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
      });

      mapRef.current = map;
      infoWindowRef.current = new window.google.maps.InfoWindow();

      const clickListener = map.addListener("click", (e) => {
        const { isClickable: clickable, onMapClickPosition: onClick } =
          callbacksRef.current;
        if (clickable && onClick && e?.latLng) {
          onClick(e.latLng.lat(), e.latLng.lng());
        }
      });

      return () => {
        window.google?.maps?.event?.removeListener(clickListener);
        overlaysRef.current.forEach((o) => o?.setMap?.(null));
        overlaysRef.current = [];
        infoWindowRef.current?.close?.();
        mapRef.current = null;
      };
    } catch {
      markGoogleMapsFailed();
      onFallback?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update cursor when selection mode changes
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setOptions({
        draggableCursor: isClickable ? "crosshair" : null,
      });
    }
  }, [isClickable]);

  // Sync viewport center & zoom
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !Array.isArray(viewportCenter) || viewportCenter.length !== 2) {
      return;
    }
    const lat = Number(viewportCenter[0]);
    const lng = Number(viewportCenter[1]);
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      map.panTo({ lat, lng });
      if (viewportZoom) {
        map.setZoom(viewportZoom);
      }
    }
  }, [viewportCenter, viewportZoom]);

  // Render circles, markers, searched area, and temp marker
  useEffect(() => {
    const map = mapRef.current;
    const gmaps = window.google?.maps;
    if (!map || !gmaps) return;

    overlaysRef.current.forEach((o) => o?.setMap?.(null));
    overlaysRef.current = [];

    // Temporary searched area highlight
    if (searchedArea) {
      const searchCircle = new gmaps.Circle({
        map,
        center: {
          lat: Number(searchedArea.lat),
          lng: Number(searchedArea.lng),
        },
        radius: 2500,
        clickable: false,
        strokeColor: "#f59e0b",
        strokeOpacity: 0.9,
        strokeWeight: 2,
        fillColor: "#fbbf24",
        fillOpacity: 0.14,
      });
      overlaysRef.current.push(searchCircle);
    }

    // Coverage circles (larger first)
    const circleItems = [];
    for (const pt of points) {
      const center = {
        lat: Number(pt.originLatitude),
        lng: Number(pt.originLongitude),
      };
      const isHovered = pt.id === hoveredPointId;
      const isActive = pt.isActive !== false;

      if (Number(pt.serviceCoverageRadiusKm) > 0) {
        circleItems.push({
          point: pt,
          type: "service",
          center,
          radius: Number(pt.serviceCoverageRadiusKm) * 1000,
          isHovered,
          isActive,
        });
      }
      if (Number(pt.productDeliveryRadiusKm) > 0) {
        circleItems.push({
          point: pt,
          type: "product",
          center,
          radius: Number(pt.productDeliveryRadiusKm) * 1000,
          isHovered,
          isActive,
        });
      }
    }
    circleItems.sort((a, b) => b.radius - a.radius);

    circleItems.forEach((item, idx) => {
      if (item.isHovered) {
        const highlight = new gmaps.Circle({
          map,
          center: item.center,
          radius: item.radius,
          clickable: false,
          strokeColor: "#facc15",
          strokeOpacity: 0.9,
          strokeWeight: 8,
          fillOpacity: 0,
          zIndex: idx + 1,
        });
        overlaysRef.current.push(highlight);
      }

      const isProduct = item.type === "product";
      const circle = new gmaps.Circle({
        map,
        center: item.center,
        radius: item.radius,
        strokeColor: item.isActive
          ? isProduct
            ? "#2563eb"
            : "#16a34a"
          : "#94a3b8",
        strokeOpacity: item.isActive ? 0.95 : 0.65,
        strokeWeight: item.isHovered ? 3 : 2,
        fillColor: item.isActive
          ? isProduct
            ? "#3b82f6"
            : "#22c55e"
          : "#cbd5e1",
        fillOpacity: item.isActive
          ? isProduct
            ? 0.18
            : 0.13
          : isProduct
            ? 0.08
            : 0.06,
        zIndex: idx + 2,
      });

      circle.addListener("mouseover", () => {
        callbacksRef.current.onHoverPoint?.(item.point.id);
      });
      circle.addListener("mouseout", () => {
        callbacksRef.current.onHoverPoint?.(null);
      });
      circle.addListener("click", (e) => {
        if (callbacksRef.current.isClickable && e?.latLng) {
          callbacksRef.current.onMapClickPosition?.(
            e.latLng.lat(),
            e.latLng.lng(),
          );
        }
      });

      overlaysRef.current.push(circle);
    });

    // Markers for saved coverage points
    points.forEach((pt) => {
      const isHovered = pt.id === hoveredPointId;
      const isActive = pt.isActive !== false;
      const isDraggable = pt.id === editingPointId;

      const marker = new gmaps.Marker({
        map,
        position: {
          lat: Number(pt.originLatitude),
          lng: Number(pt.originLongitude),
        },
        draggable: isDraggable,
        opacity: isActive ? 1 : 0.55,
        zIndex: isHovered ? 1000 : 10,
        title: pt.originAddress || "Coverage Point",
      });

      marker.addListener("mouseover", () => {
        callbacksRef.current.onHoverPoint?.(pt.id);
      });
      marker.addListener("mouseout", () => {
        callbacksRef.current.onHoverPoint?.(null);
      });
      marker.addListener("click", () => {
        const html = `<div style="font-size:12px;line-height:1.5;max-width:220px;">
          <div style="font-weight:700;color:#0f172a;">${escapeHtml(pt.originAddress)}</div>
          <div style="color:#1d4ed8;">Product Delivery: ${pt.productDeliveryRadiusKm} km</div>
          <div style="color:#047857;">Service Coverage: ${pt.serviceCoverageRadiusKm} km</div>
          <div style="color:#64748b;">Status: ${isActive ? "Active" : "Inactive"}</div>
        </div>`;
        infoWindowRef.current?.setContent(html);
        infoWindowRef.current?.open(map, marker);
      });
      if (isDraggable) {
        marker.addListener("dragend", (e) => {
          if (e?.latLng) {
            callbacksRef.current.onMarkerDragEnd?.(
              pt.id,
              e.latLng.lat(),
              e.latLng.lng(),
            );
          }
        });
      }

      overlaysRef.current.push(marker);
    });

    // Temporary marker while adding or relocating
    if (
      Array.isArray(tempMarkerPosition) &&
      tempMarkerPosition.length === 2
    ) {
      const tempMarker = new gmaps.Marker({
        map,
        position: {
          lat: Number(tempMarkerPosition[0]),
          lng: Number(tempMarkerPosition[1]),
        },
        icon: {
          path: gmaps.SymbolPath.CIRCLE,
          scale: 9,
          fillColor: "#f59e0b",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 3,
        },
        zIndex: 1200,
      });
      overlaysRef.current.push(tempMarker);
    }
  }, [
    points,
    hoveredPointId,
    searchedArea,
    tempMarkerPosition,
    editingPointId,
  ]);

  return <div ref={containerRef} className="w-full h-full" />;
}

/**
 * Primary Google Maps + automatic Leaflet/OpenStreetMap fallback map component
 * supporting multiple coverage points, temporary search highlight, and hover sync.
 */
export default function CoverageMap({
  points = [],
  hoveredPointId = null,
  onHoverPoint,
  searchedArea = null,
  selectionMode = "idle",
  tempMarkerPosition = null,
  editingPointId = null,
  viewportCenter,
  viewportZoom = 11,
  onMapClickPosition,
  onMarkerDragEnd,
}) {
  const [tileErrorCount, setTileErrorCount] = useState(0);
  const [useGoogle, setUseGoogle] = useState(() => isGoogleMapsAvailable());

  useEffect(() => {
    let mounted = true;
    const unsubscribe = onGoogleMapsFailure(() => {
      if (mounted) setUseGoogle(false);
    });

    if (hasGoogleMapsKey() && !isGoogleMapsAvailable()) {
      loadGoogleMaps().then((ok) => {
        if (mounted) setUseGoogle(ok);
      });
    }

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  const initialCenter = useMemo(
    () => viewportCenter || DEFAULT_CENTER,
    [viewportCenter]
  );

  // Render larger circles first so smaller overlapping circles sit on top for accurate hover targeting
  const sortedCircles = useMemo(() => {
    const list = [];
    for (const pt of points) {
      const center = [Number(pt.originLatitude), Number(pt.originLongitude)];
      const isHovered = pt.id === hoveredPointId;
      const isActive = pt.isActive !== false;

      if (Number(pt.serviceCoverageRadiusKm) > 0) {
        list.push({
          key: `service-${pt.id}`,
          point: pt,
          type: "service",
          center,
          radiusMeters: Number(pt.serviceCoverageRadiusKm) * 1000,
          isHovered,
          isActive,
        });
      }

      if (Number(pt.productDeliveryRadiusKm) > 0) {
        list.push({
          key: `product-${pt.id}`,
          point: pt,
          type: "product",
          center,
          radiusMeters: Number(pt.productDeliveryRadiusKm) * 1000,
          isHovered,
          isActive,
        });
      }
    }

    return list.sort((a, b) => b.radiusMeters - a.radiusMeters);
  }, [points, hoveredPointId]);

  const isClickable = selectionMode === "add" || selectionMode === "relocate";

  return (
    <div className="space-y-3">
      {!useGoogle && tileErrorCount > 3 && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs md:text-sm text-amber-800">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
          <span>
            Map tiles could not be loaded completely. Your coverage points and
            table below remain available.
          </span>
        </div>
      )}

      <div
        className={`relative w-full h-[380px] md:h-[460px] rounded-2xl overflow-hidden border bg-slate-100 z-0 transition-colors ${
          isClickable
            ? "border-emerald-500 ring-2 ring-emerald-200 cursor-crosshair"
            : "border-slate-200"
        }`}
      >
        {useGoogle ? (
          <GoogleCoverageMap
            points={points}
            hoveredPointId={hoveredPointId}
            onHoverPoint={onHoverPoint}
            searchedArea={searchedArea}
            isClickable={isClickable}
            tempMarkerPosition={tempMarkerPosition}
            editingPointId={editingPointId}
            viewportCenter={viewportCenter}
            viewportZoom={viewportZoom}
            onMapClickPosition={onMapClickPosition}
            onMarkerDragEnd={onMarkerDragEnd}
            onFallback={() => setUseGoogle(false)}
          />
        ) : (
          <MapContainer
            center={initialCenter}
            zoom={viewportZoom}
            className="w-full h-full"
            scrollWheelZoom={true}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              eventHandlers={{
                tileerror: () => setTileErrorCount((c) => c + 1),
              }}
            />

            <MapViewportController center={viewportCenter} zoom={viewportZoom} />
            <MapClickListener
              enabled={isClickable}
              onMapClick={onMapClickPosition}
            />

            {/* Temporary visual highlight for searched location (no coverage point created) */}
            {searchedArea && (
              <Circle
                center={[searchedArea.lat, searchedArea.lng]}
                radius={2500}
                interactive={false}
                pathOptions={{
                  color: "#f59e0b",
                  fillColor: "#fbbf24",
                  fillOpacity: 0.14,
                  weight: 2,
                  dashArray: "6 6",
                }}
              >
                <Tooltip permanent direction="top" opacity={0.9}>
                  <span className="text-xs font-semibold">
                    Searched: {searchedArea.label}
                  </span>
                </Tooltip>
              </Circle>
            )}

            {/* Coverage Circles */}
            {sortedCircles.map((item) => {
              const basePathOptions =
                item.type === "product"
                  ? {
                      color: item.isActive ? "#2563eb" : "#94a3b8",
                      fillColor: item.isActive ? "#3b82f6" : "#cbd5e1",
                      fillOpacity: item.isActive ? 0.18 : 0.08,
                      weight: item.isHovered ? 3 : 2,
                      opacity: item.isActive ? 0.95 : 0.65,
                      dashArray: item.isActive ? undefined : "6 6",
                    }
                  : {
                      color: item.isActive ? "#16a34a" : "#94a3b8",
                      fillColor: item.isActive ? "#22c55e" : "#cbd5e1",
                      fillOpacity: item.isActive ? 0.13 : 0.06,
                      weight: item.isHovered ? 3 : 2,
                      opacity: item.isActive ? 0.95 : 0.65,
                      dashArray: item.isActive ? undefined : "6 6",
                    };

              return (
                <Fragment key={item.key}>
                  {item.isHovered && (
                    <Circle
                      center={item.center}
                      radius={item.radiusMeters}
                      interactive={false}
                      pathOptions={{
                        color: "#facc15",
                        weight: 8,
                        opacity: 0.9,
                        fillOpacity: 0,
                      }}
                    />
                  )}
                  <Circle
                    center={item.center}
                    radius={item.radiusMeters}
                    pathOptions={basePathOptions}
                    eventHandlers={{
                      mouseover: () => onHoverPoint?.(item.point.id),
                      mouseout: () => onHoverPoint?.(null),
                    }}
                  />
                </Fragment>
              );
            })}

            {/* Markers for saved coverage points */}
            {points.map((pt) => {
              const isHovered = pt.id === hoveredPointId;
              const isActive = pt.isActive !== false;
              const isDraggable = pt.id === editingPointId;

              return (
                <Marker
                  key={`marker-${pt.id}`}
                  position={[
                    Number(pt.originLatitude),
                    Number(pt.originLongitude),
                  ]}
                  icon={defaultMarkerIcon}
                  draggable={isDraggable}
                  opacity={isActive ? 1 : 0.55}
                  zIndexOffset={isHovered ? 1000 : 0}
                  eventHandlers={{
                    mouseover: () => onHoverPoint?.(pt.id),
                    mouseout: () => onHoverPoint?.(null),
                    dragend: (e) => {
                      if (isDraggable && onMarkerDragEnd) {
                        const { lat, lng } = e.target.getLatLng();
                        onMarkerDragEnd(pt.id, lat, lng);
                      }
                    },
                  }}
                >
                  <Popup>
                    <div className="text-xs space-y-1 max-w-[220px]">
                      <p className="font-bold text-slate-900">
                        {pt.originAddress}
                      </p>
                      <p className="text-blue-700">
                        Product Delivery: {pt.productDeliveryRadiusKm} km
                      </p>
                      <p className="text-emerald-700">
                        Service Coverage: {pt.serviceCoverageRadiusKm} km
                      </p>
                      <p className="text-slate-500">
                        Status: {isActive ? "Active" : "Inactive"}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              );
            })}

            {/* Temporary marker while adding or relocating a point */}
            {tempMarkerPosition && (
              <Marker position={tempMarkerPosition} icon={tempMarkerIcon} />
            )}
          </MapContainer>
        )}
      </div>

      {/* Coverage Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs text-slate-700">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="inline-block w-3.5 h-3.5 rounded-full bg-blue-500/30 border-2 border-blue-600" />
            <span className="font-medium">Product Delivery Coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3.5 h-3.5 rounded-full bg-emerald-500/30 border-2 border-emerald-600" />
            <span className="font-medium">Service Coverage</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3.5 h-3.5 rounded-full bg-slate-300/40 border-2 border-dashed border-slate-400" />
            <span className="font-medium">Inactive Point</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-3.5 h-3.5 rounded-full bg-yellow-300/40 border-2 border-yellow-400" />
            <span className="font-medium">Hovered Highlight</span>
          </div>
        </div>
      </div>
    </div>
  );
}
