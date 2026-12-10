import L, { type Map as LeafletMap, type MapOptions } from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for broken default marker icons in Vite/Astro production builds
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
	iconUrl: markerIcon.src,
	iconRetinaUrl: markerIcon2x.src,
	shadowUrl: markerShadow.src,
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -41],
	tooltipAnchor: [16, -28],
	//shadowSize:,
});

L.Marker.prototype.options.icon = DefaultIcon;

export interface InitMapConfig {
	containerId?: string;
	lat: number;
	lng: number;
	zoom?: number;
	label?: string;
	tileUrl?: string;
	attribution?: string;
	mapOptions?: MapOptions;
}

/**
 * Safely initializes a Leaflet map instance inside a target DOM container.
 * Handles Astro View Transitions cleanup and coordinate validation.
 */
export function initMap({
	containerId = "map",
	lat,
	lng,
	zoom = 13,
	label,
	tileUrl = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
	attribution = '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
	mapOptions = {},
}: InitMapConfig): LeafletMap | null {
	// Guard against SSR execution
	if (typeof window === "undefined") return null;

	const container = document.getElementById(containerId);
	if (!container) {
		console.warn(`[initMap] Container #${containerId} not found in DOM.`);
		return null;
	}

	// Validate numbers explicitly so 0° lat/lng (Equator/Prime Meridian) works
	if (!Number.isFinite(lat) || !Number.isFinite(lng) || !Number.isFinite(zoom)) {
		console.warn("[initMap] Invalid coordinates or zoom level provided.");
		return null;
	}

	// Prevent "Map container is already initialized" error during Astro View Transitions
	if ((container as HTMLElement & { _leaflet_id?: number })._leaflet_id) {
		container.innerHTML = "";
	}

	const map = L.map(container, mapOptions).setView([lat, lng], zoom);

	L.tileLayer(tileUrl, {
		attribution,
		maxZoom: 19,
	}).addTo(map);

	const marker = L.marker([lat, lng]).addTo(map);

	if (label?.trim()) {
		marker.bindPopup(label).openPopup();
	}

	return map;
}
