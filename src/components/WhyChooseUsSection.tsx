"use client";

import React from "react";
import { CalendlyCarousel, CarouselItem } from "@/components/ui/connected-carousel";
import { Sparkles, Phone, ArrowRight, ShieldCheck } from "lucide-react";

interface WhyChooseUsSectionProps {
  onOpenConsultation: () => void;
}

const WHY_CHOOSE_ITEMS: CarouselItem[] = [
  {
    id: "turnkey-excellence",
    stat: "15+ Years Construction Excellence",
    quote:
      "Our turnkey residential villa execution with stage-by-stage structural curing checks ensured complete peace of mind from foundation to final key handover.",
    author: "K. Senthil Nathan",
    role: "Homeowner, Fairlands Salem",
    defaultImage: "/images/realestate-villa.jpg",
    selectedImage: "/images/realestate-villa.jpg",
    alt: "Luxury Residential Villa Construction in Fairlands Salem",
  },
  {
    id: "salem-projects",
    stat: "250+ Delivered Projects in Salem & TN",
    quote:
      "Sashti Construction planned and executed our multi-storey commercial complex with strict adherence to Salem municipal sanctioning and milestone schedules.",
    author: "R. Balasubramanian",
    role: "Commercial Complex Developer, Meyyanur",
    defaultImage: "/images/hero-commercial.jpg",
    selectedImage: "/images/hero-commercial.jpg",
    alt: "Commercial Office Tower in Salem",
  },
  {
    id: "quality-safety",
    stat: "100% Quality & Safety Standards",
    quote:
      "The quality of branded IS-grade steel, concrete curing, soil testing, and seismic structural engineering they delivered surpassed our highest expectations.",
    author: "Dr. S. Mohanraj",
    role: "Independent House Owner, Hasthampatti",
    defaultImage: "/images/service-construction.jpg",
    selectedImage: "/images/service-construction.jpg",
    alt: "Structural Civil Engineering in Salem",
  },
  {
    id: "turnkey-solutions",
    stat: "All-In-One Turnkey Solutions",
    quote:
      "From architectural blueprints and 3D elevations to modular interior woodwork and false ceiling styling, getting everything under one roof saved us months of coordination.",
    author: "V. Anitha & Ramesh",
    role: "Contemporary Duplex Home, Alagapuram",
    defaultImage: "/images/service-interior.jpg",
    selectedImage: "/images/service-interior.jpg",
    alt: "Modern Interior Designing and Woodwork in Salem",
  },
  {
    id: "vastu-precision",
    stat: "100% Vastu & Architectural Precision",
    quote:
      "Their senior architects optimized natural cross-ventilation, sunlight mapping, and zero-wasted carpet area while maintaining 100% authentic Vastu compliance.",
    author: "P. Murugesan",
    role: "Residential Villa, Ammapet Salem",
    defaultImage: "/images/service-architectural.jpg",
    selectedImage: "/images/service-architectural.jpg",
    alt: "Architectural Planning and Blueprints in Salem",
  },
  {
    id: "elevation-preview",
    stat: "Photorealistic 3D Elevation Previews",
    quote:
      "Being able to see our home's exact exterior elevation in photorealistic 3D day/night lighting before pouring concrete helped us finalize our dream facade with zero regrets.",
    author: "T. Saravanan",
    role: "Modern House Owner, Suramangalam",
    defaultImage: "/images/service-elevation.jpg",
    selectedImage: "/images/service-elevation.jpg",
    alt: "3D Elevation Model and Exterior Facade in Salem",
  },
];

export default function WhyChooseUsSection({ onOpenConsultation }: WhyChooseUsSectionProps) {
  return (
    <section id="why-us" className="pt-10 sm:pt-12 md:pt-14 pb-20 lg:pb-28 bg-white relative overflow-hidden">
      
      {/* Subtle architectural backdrop accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-slate-100 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#f5a623]" />
            <span>Why Choose Sashti Construction?</span>
          </div>

          <h2 
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0a1931] tracking-tight leading-tight mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Your Vision. Our Planning.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e09210] via-[#f5a623] to-[#e09210]">
              Quality Construction.
            </span>
          </h2>

          <p 
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Choosing the right construction partner makes a lifelong difference to your property. Explore how our engineering standards, Salem municipal compliance, and transparent milestone tracking deliver excellence.
          </p>
        </div>

        {/* Connected Animated Carousel on Clean White Canvas */}
        <div className="w-full">
          <CalendlyCarousel
            items={WHY_CHOOSE_ITEMS}
            autoPlayInterval={6000}
            pauseOnHover={true}
          />
        </div>

        {/* Highlight Callout Box */}
        <div className="mt-14 bg-gradient-to-r from-amber-50 via-amber-100/40 to-slate-50 rounded-3xl p-6 sm:p-10 border border-amber-400/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
              <ShieldCheck className="w-4 h-4 text-[#e09210]" />
              <span>Certified Civil Engineering Team in Salem</span>
            </div>
            <h4 
              className="text-xl sm:text-2xl font-bold text-[#0a1931]"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Looking for a dependable Construction Company in Salem?
            </h4>
            <p 
              className="text-sm sm:text-base text-slate-600"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Let our senior engineers inspect your plot and provide a free architectural plan & transparent cost estimation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-black text-sm shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4 inline-block ml-2 stroke-[3]" />
            </button>

            <a
              href="tel:+919443200000"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-[#0a1931] font-bold text-sm border border-slate-300 shadow-sm transition-colors flex items-center gap-2"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <Phone className="w-4 h-4 text-[#f5a623]" />
              <span>Call Us</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
