"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { business } from "@/lib/business";

/**
 * The map is loaded on demand: no third-party requests until the visitor asks
 * for one, which keeps the page fast and avoids loading a heavy embed up front.
 */
export function MapPanel({ className }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={className}>
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-ink-100 bg-ink-800">
        {loaded ? (
          <iframe
            title={`Map showing ${business.name} at ${business.address.building}, ${business.address.street}, Nairobi`}
            src={business.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 grid-lines flex flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[16px] text-white">
                {business.address.building}
              </p>
              <p className="mt-1 text-[12.5px] text-white/45">
                {business.address.street} · {business.address.locality}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="btn-light px-4 py-2 text-[12.5px]"
            >
              Load interactive map
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a
          href={business.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline"
        >
          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
          Get directions
        </a>
        <a
          href={business.mapPlaceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline"
        >
          View place on Google Maps
        </a>
      </div>
    </div>
  );
}
