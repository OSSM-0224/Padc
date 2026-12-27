'use client';

import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Phone } from 'lucide-react';
import {
  CLINICS_CONFIG,
  CLINIC_LIST,
  ClinicId,
} from '../data/clinics.config';
import { CLINIC_COORDINATES } from '../data/clinic';

interface ClinicMapProps {
  activeClinicId: ClinicId;
  onSelectClinic: (id: ClinicId) => void;
  className?: string;
}

/**
 * Creates custom pin with exact pin tip anchoring:
 * - Rendered size: width x height
 * - iconAnchor: [width/2, height] (the pin tip at the bottom-center touches the exact lat/lng)
 * - Pulse circle placed at the bottom-center (centered on pin tip, not around pin head)
 * - popupAnchor & tooltipAnchor: [0, -height] (appears cleanly above pin head)
 */
function createCyanPinIcon(isActive: boolean): L.DivIcon {
  const width = isActive ? 40 : 34;
  const height = isActive ? 48 : 42;
  const pulseSize = isActive ? 28 : 22;
  const halfPulse = pulseSize / 2;

  return L.divIcon({
    className: 'custom-cyan-clinic-pin',
    html: `
      <div style="position: relative; width: ${width}px; height: ${height}px; margin: 0; padding: 0; pointer-events: auto;">
        <!-- Pulsing radar ring centered precisely on the pin tip (bottom-center: x = width/2, y = height) -->
        <span style="position: absolute; left: 50%; top: 100%; width: ${pulseSize}px; height: ${pulseSize}px; margin-left: -${halfPulse}px; margin-top: -${halfPulse}px; border-radius: 9999px; background: rgba(26, 163, 165, ${
      isActive ? '0.36' : '0.18'
    }); animation: ping 2.2s cubic-bezier(0, 0, 0.2, 1) infinite; pointer-events: none;"></span>
        <!-- Crisp ground contact dot at the pin tip -->
        <span style="position: absolute; left: 50%; top: 100%; width: 4px; height: 4px; margin-left: -2px; margin-top: -2px; border-radius: 9999px; background: #1AA3A5; pointer-events: none;"></span>
        <!-- Vector Pin: in 36x44 viewBox, tip is at x=18 (center), y=44 (bottom) -->
        <svg viewBox="0 0 36 44" width="${width}" height="${height}" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute; top: 0; left: 0; display: block; filter: drop-shadow(0 4px 10px rgba(5, 20, 36, 0.7));">
          <path d="M18 2C9.71573 2 3 8.71573 3 17C3 27.5 18 44 18 44C18 44 33 27.5 33 17C33 8.71573 26.2843 2 18 2Z" fill="#0B2A4A" stroke="#1AA3A5" stroke-width="2.5"/>
          <circle cx="18" cy="17" r="6" fill="#1AA3A5"/>
          <circle cx="18" cy="17" r="2.5" fill="#071A2F"/>
        </svg>
      </div>
    `,
    iconSize: [width, height],
    iconAnchor: [width / 2, height],
    popupAnchor: [0, -height],
    tooltipAnchor: [0, -height],
  });
}

export const ClinicMap: React.FC<ClinicMapProps> = ({
  activeClinicId,
  onSelectClinic,
  className = '',
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<ClinicId, L.Marker | null>>({
    kharghar: null,
    kalyan: null,
  });
  const prevClinicIdRef = useRef<ClinicId | null>(null);
  const popupTimeoutRef = useRef<number | null>(null);

  const [tileError, setTileError] = useState<boolean>(false);
  const [scrollEnabled, setScrollEnabled] = useState<boolean>(false);

  const activeClinic = CLINICS_CONFIG[activeClinicId] || CLINICS_CONFIG.kharghar;

  // Initialize Leaflet Map centered on default selected clinic (Kharghar) at street-level zoom 15
  useEffect(() => {
    if (!mapContainerRef.current || tileError) return;

    if (!mapInstanceRef.current) {
      const initialCoords =
        CLINIC_COORDINATES[activeClinicId]?.coords ||
        CLINIC_COORDINATES.kharghar.coords;

      const map = L.map(mapContainerRef.current, {
        center: initialCoords,
        zoom: 15,
        zoomControl: false,
        scrollWheelZoom: false,
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // OpenStreetMap standard tiles
      const tileLayer = L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }
      );

      let errorCount = 0;
      tileLayer.on('tileerror', () => {
        errorCount += 1;
        if (errorCount >= 6) {
          setTileError(true);
        }
      });

      tileLayer.addTo(map);

      // Scroll zoom enabled on user click
      map.on('click', () => {
        map.scrollWheelZoom.enable();
        setScrollEnabled(true);
      });

      map.on('mouseout', () => {
        map.scrollWheelZoom.disable();
        setScrollEnabled(false);
      });

      // Add markers for both clinics with exact pin anchoring
      CLINIC_LIST.forEach((clinic) => {
        const isCurrent = clinic.id === activeClinicId;
        const marker = L.marker(clinic.coords, {
          icon: createCyanPinIcon(isCurrent),
          title: clinic.name,
        }).addTo(map);

        marker.bindTooltip(clinic.name, {
          direction: 'top',
          offset: [0, 0],
          className: 'clinic-marker-tooltip',
        });

        marker.bindPopup(`
          <div style="font-family: 'Instrument Sans', sans-serif; padding: 6px 4px; min-width: 210px; max-width: 240px; color: #ffffff;">
            <div style="font-size: 11px; font-weight: 600; color: #1AA3A5; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 3px;">
              ${clinic.roleBadge}
            </div>
            <div style="font-family: 'Fraunces', Georgia, serif; font-size: 15px; font-weight: 500; color: #ffffff; margin-bottom: 4px;">
              ${clinic.name}
            </div>
            <p style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.78); margin: 0 0 10px 0;">
              ${clinic.address}
            </p>
            <a
              href="${clinic.directionsUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get Google Maps directions to ${clinic.name}"
              style="display: inline-flex; align-items: center; justify-content: center; width: 100%; padding: 7px 12px; border-radius: 8px; background: #1AA3A5; color: #0B2A4A; font-size: 12px; font-weight: 600; text-decoration: none;"
            >
              Get Directions →
            </a>
          </div>
        `);

        marker.on('click', () => {
          onSelectClinic(clinic.id);
        });

        markersRef.current[clinic.id] = marker;
      });

      mapInstanceRef.current = map;
      prevClinicIdRef.current = activeClinicId;

      // Invalidate size once map is ready and open initial marker popup safely
      map.whenReady(() => {
        map.invalidateSize({ pan: false });
        const initialMarker = markersRef.current[activeClinicId];
        if (initialMarker) {
          popupTimeoutRef.current = window.setTimeout(() => {
            initialMarker.openPopup();
          }, 600);
        }
      });
    }

    return () => {
      if (popupTimeoutRef.current) {
        clearTimeout(popupTimeoutRef.current);
        popupTimeoutRef.current = null;
      }
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tileError]);

  // Handle ResizeObserver to keep Leaflet synchronized with container size changes
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
          if (mapInstanceRef.current) {
            mapInstanceRef.current.invalidateSize({ pan: false });
          }
        }
      }
    });

    resizeObserver.observe(container);
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // FlyTo active clinic at zoom 15 with 0.8s animated transition when clinic selection changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Update marker icons to reflect active state
    CLINIC_LIST.forEach((clinic) => {
      const marker = markersRef.current[clinic.id];
      if (marker) {
        const isCurrent = clinic.id === activeClinicId;
        marker.setIcon(createCyanPinIcon(isCurrent));
        marker.setTooltipContent(clinic.name);
      }
    });

    // Only perform animated flyTo if activeClinicId actually changed after mount
    if (prevClinicIdRef.current === activeClinicId) {
      return;
    }
    prevClinicIdRef.current = activeClinicId;

    const targetClinic = CLINICS_CONFIG[activeClinicId];
    if (!targetClinic) return;

    const container = mapContainerRef.current;
    const isVisible =
      container &&
      container.clientWidth > 0 &&
      container.clientHeight > 0 &&
      container.offsetParent !== null;

    if (!isVisible) {
      // Container not laid out or currently hidden: use setView safely without animation
      try {
        map.setView(targetClinic.coords, 15);
      } catch {
        // no-op
      }
      return;
    }

    // Container is visible: ensure Leaflet knows the dimensions before animating
    map.invalidateSize({ pan: false });
    const size = map.getSize();

    if (!size || size.x <= 0 || size.y <= 0) {
      try {
        map.setView(targetClinic.coords, 15);
      } catch {
        // no-op
      }
      return;
    }

    try {
      map.flyTo(targetClinic.coords, 15, {
        duration: 0.8,
      });
    } catch {
      map.setView(targetClinic.coords, 15);
    }

    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
    }

    popupTimeoutRef.current = window.setTimeout(() => {
      const activeMarker = markersRef.current[activeClinicId];
      if (activeMarker && mapInstanceRef.current) {
        activeMarker.openPopup();
      }
    }, 850);
  }, [activeClinicId]);

  const handleManualSwitch = (id: ClinicId) => {
    onSelectClinic(id);
  };

  const handleShowBoth = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    try {
      const bounds = L.latLngBounds(CLINIC_LIST.map((c) => c.coords));
      map.flyToBounds(bounds, { padding: [48, 48], maxZoom: 12, duration: 0.8 });
    } catch {
      // fallback
    }
  };

  // Graceful Fallback Card if Tiles Fail to Load
  if (tileError) {
    return (
      <div
        role="region"
        aria-label="Clinic location fallback card"
        className={`relative rounded-2xl bg-[#0B2A4A] border border-[#1AA3A5]/35 p-5 sm:p-8 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(26,163,165,0.12)] ${className}`}
      >
        <div className="w-14 h-14 rounded-2xl bg-[#1AA3A5]/15 border border-[#1AA3A5]/40 flex items-center justify-center mb-4">
          <MapPin className="w-7 h-7 text-[#1AA3A5]" aria-hidden="true" />
        </div>
        <span className="text-xs font-sans uppercase tracking-wider text-[#1AA3A5] font-semibold">
          {activeClinic.roleBadge}
        </span>
        <h3 className="font-display text-2xl text-white mt-1">
          {activeClinic.name}
        </h3>
        <p className="mt-3 text-sm sm:text-base text-white/80 max-w-md leading-relaxed">
          {activeClinic.address}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={activeClinic.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open Google Maps directions to ${activeClinic.name}`}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1AA3A5] text-[#0B2A4A] text-sm font-sans font-semibold hover:bg-white transition-colors inline-flex items-center gap-2"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
          <a
            href={`tel:${activeClinic.phoneRaw}`}
            aria-label={`Call ${activeClinic.name} at ${activeClinic.phone}`}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-white/20 text-white text-sm font-sans font-medium hover:border-[#1AA3A5] transition-colors inline-flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#1AA3A5]" aria-hidden="true" />
            <span>{activeClinic.phone}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label={`Interactive map showing ${activeClinic.name}`}
      className={`relative rounded-2xl overflow-hidden border border-[#1AA3A5]/35 bg-[#071A2F] shadow-[0_0_40px_rgba(26,163,165,0.14)] ${className}`}
    >
      {/* Unified Top Map Overlay Bar */}
      <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 z-[400] flex items-center justify-between gap-2 pointer-events-none">
        {/* Top-Left Overlay Chip: Active Location (hidden on narrow mobile to avoid colliding with switcher) */}
        <div className="hidden sm:flex px-3.5 py-2 rounded-xl bg-[#0B2A4A]/90 backdrop-blur-md border border-[#1AA3A5]/40 text-xs sm:text-sm font-sans text-white font-medium shadow-lg items-center gap-2">
          <span aria-hidden="true">📍</span>
          <span>{activeClinic.shortLabel}</span>
        </div>

        {/* Top-Right Segmented Switch on Map */}
        <div className="pointer-events-auto ml-auto flex items-center gap-1 p-1 rounded-xl bg-[#0B2A4A]/90 backdrop-blur-md border border-white/15 shadow-lg">
          {CLINIC_LIST.map((c) => {
            const selected = c.id === activeClinicId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleManualSwitch(c.id)}
                aria-pressed={selected}
                className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-sans font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5] ${
                  selected
                    ? 'bg-[#1AA3A5] text-[#0B2A4A] font-semibold shadow-sm'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {c.shortLabel}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleShowBoth}
            title="View both clinics on map"
            className="hidden sm:inline-flex min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-sans text-white/65 hover:text-[#1AA3A5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1AA3A5]"
          >
            Both
          </button>
        </div>
      </div>

      {/* Bottom-Left Scroll Zoom Hint */}
      <div className="absolute bottom-4 left-4 z-[400] pointer-events-none hidden sm:block">
        <span className="px-3 py-1.5 rounded-lg bg-[#0B2A4A]/85 backdrop-blur-md border border-white/10 text-[11px] font-sans text-white/65">
          {scrollEnabled ? 'Scroll zoom active' : 'Click map to enable scroll zoom'}
        </span>
      </div>

      {/* Leaflet Map Canvas */}
      <div
        ref={mapContainerRef}
        className="clinic-dark-map w-full h-full min-h-[320px]"
      />
    </div>
  );
};

export default ClinicMap;
