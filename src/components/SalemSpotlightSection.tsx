"use client";

import React from "react";
import { MapPin } from "lucide-react";

interface SalemSpotlightSectionProps {
  onOpenConsultation?: () => void;
}

const salemLocalities = [
  "Fairlands",
  "Hasthampatti",
  "Alagapuram",
  "Suramangalam",
  "Meyyanur",
  "Omalur Road",
  "Ammapet",
  "Shevapet",
  "Kandhampatti",
  "Gorimedu",
  "Attur Bypass",
  "Seelanaickenpatti",
];

export default function SalemSpotlightSection({}: SalemSpotlightSectionProps) {
  return (
    <section className="bg-slate-50 relative overflow-hidden">
      <style>{`
        @keyframes localityMarquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .locality-marquee-track {
          display: flex;
          width: max-content;
          animation: localityMarquee 32s linear infinite;
        }
        .locality-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Salem Localities Automatic Marquee Strip */}
      <div className="w-full bg-white border-y border-slate-200/90 shadow-xs overflow-hidden py-4 sm:py-5 relative z-10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 sm:mb-4 flex items-center justify-center text-center border-b border-slate-100 pb-3">
          <p className="text-xs sm:text-sm font-bold text-[#0a1931] uppercase tracking-wider flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-[#e09210]" />
            <span>Serving All Major Localities Across Salem City &amp; Suburbs</span>
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="locality-marquee-track flex items-stretch">
            {[...salemLocalities, ...salemLocalities].map((locality, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center text-center px-8 sm:px-12 py-4 sm:py-5 border-r border-slate-200 shrink-0 group hover:bg-amber-50/70 transition-colors cursor-default"
              >
                <span
                  className="text-sm sm:text-base font-bold text-[#0a1931] group-hover:text-[#e09210] transition-colors tracking-tight whitespace-nowrap"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {locality}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
