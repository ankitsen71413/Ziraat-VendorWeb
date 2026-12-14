import { Fragment, useEffect, useMemo, useState } from "react";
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

/**
 * Leaflet / OpenStreetMap map provider component supporting multiple coverage points,
 * temporary search area highlight, and two-way hover synchronization.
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
      {tileErrorCount > 3 && (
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
