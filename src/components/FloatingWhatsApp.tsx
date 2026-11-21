"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919443200000?text=Hello%20Sashti%20Construction,%20I%20would%20like%20to%20know%20more%20about%20your%20construction%20and%20design%20services%20in%20Salem."
        target="_blank"
        rel="noopener noreferrer"
        className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 border-2 border-white group relative"
        aria-label="Chat with Sashti Construction on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-[#0a1931] text-white text-xs font-semibold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-amber-500/30">
          Chat on WhatsApp
        </span>
      </a>

      {/* Direct Phone Floating Button (mobile friendly) */}
      <a
        href="tel:+919443200000"
        className="w-13 h-13 rounded-full bg-gradient-to-r from-[#f5a623] to-[#e09210] text-slate-950 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 border-2 border-white group relative md:hidden"
        aria-label="Call Sashti Construction"
      >
        <Phone className="w-6 h-6 text-slate-950" />
      </a>
    </div>
  );
}
