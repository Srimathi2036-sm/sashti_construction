"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LayoutGrid, Card } from "@/components/ui/layout-grid";
import { 
  Building, 
  Home, 
  Briefcase, 
  Palette, 
  Compass, 
  Layers, 
  ArrowRight, 
  CheckCircle,
  PhoneCall,
  Sparkles
} from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  category: "construction" | "design" | "elevation";
  description: string;
  buttonLabel: string;
  image: string;
  icon?: React.ReactNode;
  highlights: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "building-construction",
    title: "Building Construction",
    category: "construction",
    description: "Planning to build a new property? Sashti Construction provides end-to-end building construction solutions based on your project requirements. We consider structural needs, space utilisation, branded raw materials, soil stability, and finishing preferences to create durable, functional buildings tailored to your objectives.",
    buttonLabel: "Explore Building Construction",
    image: "/images/service-construction.jpg",
    highlights: ["IS Standard Steel & Concrete", "Supervised Site Execution", "Stage-wise Quality Inspection", "Strict On-Time Delivery"],
  },
  {
    id: "residential-construction",
    title: "Residential Building Construction",
    category: "construction",
    description: "Build a home that suits your family lifestyle and future needs. From luxury contemporary villas to independent duplex homes in Salem, we focus on functional layouts, thoughtful natural lighting, cross-ventilation, and quality-driven construction.",
    buttonLabel: "Explore Residential Construction",
    image: "/images/realestate-villa.jpg",
    highlights: ["Custom Luxury Villas", "100% Vastu-Compliant Layouts", "Duplex & Multi-Storey Homes", "Termite & Moisture Proofing"],
  },
  {
    id: "commercial-construction",
    title: "Commercial Building Construction",
    category: "construction",
    description: "Develop practical and professionally designed commercial spaces that support your business operations, customer footfall, and long-term asset value. Designed for high durability, compliance, and energy efficiency.",
    buttonLabel: "Explore Commercial Construction",
    image: "/images/hero-commercial.jpg",
    highlights: ["Corporate Offices & IT Hubs", "Retail Showrooms & Complexes", "Heavy-load Structural Framing", "Salem Municipal Sanctioning"],
  },
  {
    id: "interior-designing",
    title: "Interior Designing",
    category: "design",
    description: "Enhance your living and working environments with well-planned interiors. We focus on modern aesthetics, warm ambient lighting, space-saving modular furniture, and ergonomic space utilisation.",
    buttonLabel: "Explore Interior Designing",
    image: "/images/service-interior.jpg",
    highlights: ["Modular Kitchens & Wardrobes", "False Ceiling & Profile Lighting", "Premium Woodwork & Veneers", "Turnkey Furnishing & Styling"],
  },
  {
    id: "architectural-planning",
    title: "Architectural Planning",
    category: "design",
    description: "Give your construction project a strong foundation with carefully considered architectural plans. We focus on optimal floor layouts, functionality, wind direction, sunlight orientation, and municipal sanction drawings.",
    buttonLabel: "Explore Architectural Planning",
    image: "/images/service-architectural.jpg",
    highlights: ["Approved Municipal Blueprints", "Sunlight & Wind Orientation Mapping", "Structural Engineering Calculations", "Optimum Carpet-Area Utilization"],
  },
  {
    id: "2d-3d-elevation",
    title: "2D & 3D Elevation Planning",
    category: "elevation",
    description: "Understand and finalise your building's exterior appearance before pouring concrete. We provide detailed 2D dimensional elevations and photorealistic 3D day/night architectural renderings.",
    buttonLabel: "Explore 2D & 3D Elevation",
    image: "/images/service-elevation.jpg",
    highlights: ["Photorealistic 3D Day/Night Views", "Stone Cladding & Exterior Textures", "Facade Lighting Simulation", "Precise 2D Dimensional Blueprints"],
  },
  {
    id: "structural-renovation",
    title: "Structural Engineering & Renovation",
    category: "construction",
    description: "Ensure long-term structural safety and stability. We conduct foundation soil testing, seismic safety audits, structural retrofitting, and comprehensive renovation across Salem.",
    buttonLabel: "Explore Structural Engineering",
    image: "/images/service-engineer-salem.jpg",
    highlights: ["Soil Stability & Footing Design", "Seismic Safety Audits", "Structural Retrofitting", "Full Home Remodeling"],
  },
];

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  // Helper to render expanded card detail content shortly and compactly
  const renderDetailContent = (service: ServiceItem) => {
    return (
      <div className="space-y-3 p-4 sm:p-6 text-left">
        {/* Category Badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[#f5a623] text-[11px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3 h-3" />
          <span>{service.category.toUpperCase()} SOLUTIONS</span>
        </div>

        {/* Short & crisp Title */}
        <h3 
          className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {service.title}
        </h3>

        {/* Short 2-line Description */}
        <p 
          className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-2 sm:line-clamp-3"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {service.description}
        </p>

        {/* Deliverables Checklist - Compact 2-column pills */}
        <div className="pt-1">
          <div className="text-[10px] uppercase tracking-wider text-amber-400 font-bold mb-2">
            Key Specifications:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {service.highlights.slice(0, 4).map((h, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs text-slate-100 bg-white/10 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-white/10">
                <CheckCircle className="w-3.5 h-3.5 text-[#f5a623] shrink-0" />
                <span className="truncate">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons inside Expanded Detail */}
        <div className="pt-2 flex flex-wrap items-center gap-2.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectService(service);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />
          </button>

          <a
            href="tel:+919443200000"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/20 backdrop-blur-md transition-colors"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#f5a623]" />
            <span>Call +91 94432 00000</span>
          </a>
        </div>
      </div>
    );
  };

  // Build exactly 7 LayoutGrid Cards (3-column balanced bento)
  const layoutCards: Card[] = [
    {
      id: 1,
      title: "Building Construction",
      category: "Turnkey Execution",
      className: "md:col-span-2",
      thumbnail: "/images/service-construction.jpg",
      content: renderDetailContent(servicesData[0]),
    },
    {
      id: 2,
      title: "Residential Building Construction",
      category: "Villas & Homes",
      className: "col-span-1",
      thumbnail: "/images/realestate-villa.jpg",
      content: renderDetailContent(servicesData[1]),
    },
    {
      id: 3,
      title: "Commercial Building Construction",
      category: "Retail & Offices",
      className: "col-span-1",
      thumbnail: "/images/hero-commercial.jpg",
      content: renderDetailContent(servicesData[2]),
    },
    {
      id: 4,
      title: "Interior Designing",
      category: "Modular & Aesthetics",
      className: "md:col-span-2",
      thumbnail: "/images/service-interior.jpg",
      content: renderDetailContent(servicesData[3]),
    },
    {
      id: 5,
      title: "Architectural Planning",
      category: "Vastu & Blueprints",
      className: "col-span-1",
      thumbnail: "/images/service-architectural.jpg",
      content: renderDetailContent(servicesData[4]),
    },
    {
      id: 6,
      title: "2D & 3D Elevation Planning",
      category: "Photorealistic 3D",
      className: "col-span-1",
      thumbnail: "/images/service-elevation.jpg",
      content: renderDetailContent(servicesData[5]),
    },
    {
      id: 7,
      title: "Structural Engineering & Renovation",
      category: "Audits & Remodeling",
      className: "col-span-1",
      thumbnail: "/images/service-engineer-salem.jpg",
      content: renderDetailContent(servicesData[6]),
    },
  ];

  return (
    <>
      {/* 1. Services Main Content */}
      <section id="services" className="pt-20 lg:pt-28 pb-8 sm:pb-12 bg-slate-50 relative overflow-hidden">
        
        {/* Decorative background grid */}
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none" 
          style={{
            backgroundImage: "linear-gradient(#0a1931 1px, transparent 1px), linear-gradient(90deg, #0a1931 1px, transparent 1px)",
            backgroundSize: "32px 32px"
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Section (Requested exact titles) */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
              <span>Our Construction and Design Services</span>
            </div>

            <h2 
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0a1931] tracking-tight leading-tight mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Complete Building Solutions Under One Roof
            </h2>

            <p 
              className="text-base sm:text-lg text-slate-600 leading-relaxed"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Explore our architectural engineering services. Click on any layout card to reveal full project specifications, key deliverables, and design solutions.
            </p>
          </div>

          {/* Interactive LayoutGrid Bento with 7 Layout Designs directly (Filter options removed) */}
          <div className="w-full">
            <LayoutGrid cards={layoutCards} />
          </div>

        </div>
      </section>

      {/* 2. Full-Width Connector Banner (Decreased Depth, Changed Background Image, Touches Both Ends Seamlessly) */}
      <section className="w-full relative overflow-hidden bg-slate-950 text-white">
        
        {/* Changed Background Real Estate Image: Luxury Villa at Dusk */}
        <div className="absolute inset-0">
          <Image
            src="/images/service-villa-luxury.jpg"
            alt="Luxury Villa Architectural Construction in Salem"
            fill
            className="object-cover object-center scale-105"
            priority
          />
          {/* Subtle Dark Vignette & Tint - allows villa architecture and warm lights to shine through */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/85" />
          <div className="absolute inset-0 bg-[#050d1a]/30" />
        </div>

        {/* Centered Content with slightly decreased depth */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7 md:py-8 text-center flex flex-col items-center">
          
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[#f5a623] text-xs font-bold uppercase tracking-wider mb-2 backdrop-blur-md">
            <Sparkles className="w-3 h-3" />
            <span>Turnkey Construction Expertise</span>
          </div>

          {/* Title */}
          <h3 
            className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight mb-2 drop-shadow-xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Have a custom or multi-phase construction project in Salem?
          </h3>

          {/* Paragraph */}
          <p 
            className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl mb-4 drop-shadow-md"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            We provide integrated architectural planning, 3D views, structural validation, and on-site execution with milestone-based billing.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onSelectService(servicesData[0])}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <span>Get Custom Project Estimate</span>
              <ArrowRight className="w-4 h-4 text-slate-950 stroke-[3]" />
            </button>

            <a
              href="tel:+919443200000"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black/60 hover:bg-black/80 text-white font-bold text-xs sm:text-sm border border-white/25 backdrop-blur-md transition-colors"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              <PhoneCall className="w-4 h-4 text-[#f5a623]" />
              <span>Call +91 94432 00000</span>
            </a>
          </div>

        </div>

      </section>
    </>
  );
}
