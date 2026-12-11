import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Loader2, Info } from 'lucide-react';
import { useLanguage } from '@/lib/language';

// Approximate fallback positions ringed around Agaie town (9.15 N, 6.45 E),
// used only when a ward name cannot be geocoded.
const CENTER: [number, number] = [9.15, 6.45];

export const AGAIE_WARDS = [
  'Boku', 'Baro', 'Dauaci', 'Ekobadeggi', 'Ekossa', 'Ekowuna',
  'Ekowugi', 'Etsugaie', 'Kutiriko', 'Magaji', 'Tagagi',
];

const CACHE_KEY = 'algc-ward-coords-v1';

interface WardPosition {
  lat: number;
  lon: number;
  exact: boolean;
}

function fallbackOffset(index: number): WardPosition {
  const angle = (index / AGAIE_WARDS.length) * 2 * Math.PI;
  return {
    lat: CENTER[0] + 0.07 * Math.cos(angle),
    lon: CENTER[1] + 0.07 * Math.sin(angle),
    exact: false,
  };
}

function loadCache(): Record<string, WardPosition> {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
  } catch {
    return {};
  }
}

function markerIcon(exact: boolean) {
  return L.divIcon({
    className: '',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:${
      exact ? '#0D47A1' : '#64748b'
    };color:#fff;box-shadow:0 2px 6px rgba(0,0,0,.35);border:2px solid #fff;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/></svg>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}

export default function WardMap() {
  const { t } = useLanguage();
  const [positions, setPositions] = useState<Record<string, WardPosition>>(() => loadCache());
  const [resolved, setResolved] = useState(0);

  const pending = useMemo(
    () => AGAIE_WARDS.filter((w) => !positions[w]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    let cancelled = false;

    async function geocode() {
      // Nominatim allows 1 request per second; stagger sequential lookups.
      for (let i = 0; i < pending.length; i++) {
        if (cancelled) return;
        const ward = pending[i];
        const query = encodeURIComponent(`${ward}, Agaie, Niger State, Nigeria`);
        let pos: WardPosition | null = null;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${query}`
          );
          if (res.ok) {
            const results = await res.json();
            if (Array.isArray(results) && results.length > 0) {
              pos = { lat: parseFloat(results[0].lat), lon: parseFloat(results[0].lon), exact: true };
            }
          }
        } catch {
          // network failure — fall back below
        }
        if (cancelled) return;
        setPositions((prev) => {
          const next = { ...prev, [ward]: pos || fallbackOffset(AGAIE_WARDS.indexOf(ward)) };
          localStorage.setItem(CACHE_KEY, JSON.stringify(next));
          return next;
        });
        setResolved((r) => r + 1);
        await new Promise((r) => setTimeout(r, 1100));
      }
    }

    if (pending.length > 0) geocode();
    return () => { cancelled = true; };
  }, [pending]);

  const geocoding = resolved < pending.length;

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 h-[420px]">
      <MapContainer center={CENTER} zoom={10} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {AGAIE_WARDS.map((ward) =>
          positions[ward] ? (
            <Marker
              key={ward}
              position={[positions[ward].lat, positions[ward].lon]}
              icon={markerIcon(positions[ward].exact)}
            >
              <Popup>
                <strong>{ward} Ward</strong>
                <br />
                <span style={{ fontSize: '0.8rem' }}>
                  {positions[ward].exact
                    ? 'Ward location'
                    : 'Approximate location (center of Agaie LGA area)'}
                </span>
              </Popup>
            </Marker>
          ) : null
        )}
      </MapContainer>

      {/* Legend / status overlay */}
      <div className="absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-slate-200 px-4 py-3 max-w-[260px]">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
          <MapPin className="w-3.5 h-3.5 text-primary-700" />
          11 Wards of Agaie LGA
        </div>
        {geocoding ? (
          <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
            <Loader2 className="w-3 h-3 animate-spin" />
            Placing ward markers ({resolved}/{pending.length})...
          </div>
        ) : (
          <div className="text-[11px] text-slate-500 mt-1">
            Solid blue pins: geocoded location. Grey pins: approximate, shown when the exact ward
            location could not be determined.
          </div>
        )}
        <div className="flex items-start gap-1.5 text-[10px] text-slate-400 mt-1.5">
          <Info className="w-3 h-3 mt-0.5 shrink-0" />
          <span>{t('map.approxNote')}</span>
        </div>
      </div>
    </div>
  );
}
