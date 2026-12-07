"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, PanInfo } from "framer-motion";
import { 
  MapPin, 
  Building2, 
  Home, 
  ArrowRight, 
  Check, 
  Compass, 
  FileCheck, 
  HardHat,
  Palette,
  Factory,
  Wrench,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface SalemSpotlightSectionProps {
  onOpenConsultation: () => void;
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

const projectHighlights = [
  {
    id: "residential",
    badge: "Residential Construction",
    badgeIcon: Home,
    title: "Luxury Independent Villas & Custom Homes",
    locality: "Hasthampatti & Fairlands, Salem",
    image: "/images/hero-clarity-1.jpg",
    description: "Thoughtfully planned contemporary residences combining optimal cross-ventilation, 100% Vastu compliance, and durable IS-standard civil execution.",
    features: [
      "Custom 2D architectural layouts & photorealistic 3D elevations",
      "Earthquake-resistant RCC framing with 53-grade certified cement",
      "Advanced chemical termite treatment & multi-layer moisture proofing",
      "Transparent itemized milestone billing with zero hidden charges",
    ],
    buttonText: "Plan Residential Project",
  },
  {
    id: "commercial",
    badge: "Commercial Construction",
    badgeIcon: Building2,
    title: "Modern Corporate Complexes & Retail Hubs",
    locality: "Omalur Road & Meyyanur, Salem",
    image: "/images/hero-clarity-2.jpg",
    description: "High-durability commercial complexes tailored for heavy footfall, meeting all Salem Corporation bylaws, fire safety norms, and heavy structural loads.",
    features: [
      "End-to-end Salem Corporation & DTCP municipal plan approvals",
      "Heavy-load structural engineering with vibration dampening",
      "Energy-efficient modern structural glazing & acoustic insulation",
      "Turnkey on-time milestone delivery with penal guarantees",
    ],
    buttonText: "Plan Commercial Project",
  },
  {
    id: "architectural",
    badge: "Architectural & Interior",
    badgeIcon: Palette,
    title: "Precision Blueprints & Modular Interior Styling",
    locality: "Alagapuram & Suramangalam, Salem",
    image: "/images/hero-clarity-3.jpg",
    description: "Complete design-to-execution integration with precision CAD floor plans, photorealistic 3D elevations, and ergonomic modular interior styling.",
    features: [
      "Precision structural load calculations & steel reinforcement schedules",
      "Daylight-optimized 3D elevation walkthroughs with lighting simulations",
      "Factory-finished modular kitchens & space-saving storage carpentry",
      "Full MEP engineering (mechanical, electrical, plumbing & HVAC)",
    ],
    buttonText: "Plan Design & Elevation",
  },
  {
    id: "industrial",
    badge: "Industrial Civil Works",
    badgeIcon: Factory,
    title: "Pre-Engineered Steel Sheds & Logistics Warehouses",
    locality: "Ammapet & Attur Bypass, Salem",
    image: "/images/service-construction.jpg",
    description: "Engineered pre-engineered steel structures, industrial flooring, crane gantries, and logistics godowns with industrial fire safety adherence.",
    features: [
      "Heavy-duty laser-leveled industrial floors with abrasion resistance",
      "High-clearance pre-engineered steel frames with crane gantry beams",
      "Stormwater drainage channels & full industrial fire compliances",
      "Strategic highway connectivity access for heavy transit vehicles",
    ],
    buttonText: "Plan Industrial Works",
  },
  {
    id: "remodeling",
    badge: "Renovation & Remodeling",
    badgeIcon: Wrench,
    title: "Heritage Restoration & Structural Remodeling",
    locality: "Gorimedu & Fairlands, Salem",
    image: "/images/service-villa-luxury.jpg",
    description: "Structural retrofitting, floor-addition engineering, elevation modernizations, and space reconfigurations for established properties.",
    features: [
      "Non-destructive structural strength testing (UPV & rebound hammer)",
      "Contemporary elevation cosmetic makeovers with modern louvers",
      "Complete plumbing, drainage & concealed electrical re-wiring",
      "Floor addition load-bearing column reinforcement & beam retrofitting",
    ],
    buttonText: "Plan Renovation Project",
  },
];

const salemAdvantages = [
  {
    icon: FileCheck,
    title: "Salem DTCP Sanction",
    description: "Hassle-free municipal plan approvals and documentation.",
  },
  {
    icon: Compass,
    title: "Soil & Climate Engineering",
    description: "Footing tailored to Salem rock & red loam strata.",
  },
  {
    icon: Building2,
    title: "Branded Material Sourcing",
    description: "Mill-tested TMT steel & 53-grade certified cement.",
  },
  {
    icon: HardHat,
    title: "Daily On-Site Supervision",
    description: "Civil engineers inspecting curing, steel ties & concrete.",
  },
];

export default function SalemSpotlightSection({ onOpenConsultation }: SalemSpotlightSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stepWidth, setStepWidth] = useState(444);
  const [maxOffsetPx, setMaxOffsetPx] = useState(980);
  const [isPaused, setIsPaused] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measureLayout = () => {
      const vp = viewportRef.current;
      const tr = trackRef.current;
      if (!vp || !tr) return;

      const firstCard = tr.firstElementChild as HTMLElement | null;
      const gap = 24;
      const nextStep = (firstCard?.offsetWidth || 420) + gap;
      const nextMaxOffset = Math.max(0, tr.scrollWidth - vp.clientWidth);

      setStepWidth(nextStep);
      setMaxOffsetPx(nextMaxOffset);
      const nextMaxIdx = Math.max(0, Math.ceil(nextMaxOffset / nextStep));
      setCurrentIndex((prev) => Math.min(prev, nextMaxIdx));
    };

    measureLayout();
    const ro = new ResizeObserver(() => measureLayout());
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measureLayout);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measureLayout);
    };
  }, []);

  const maxIndex = Math.max(0, Math.ceil(maxOffsetPx / stepWidth));
  const currentOffsetX = Math.min(currentIndex * stepWidth, maxOffsetPx);
  const isAtStart = currentIndex <= 0;
  const isAtEnd = currentIndex >= maxIndex;

  // Automatic Movement Animation (stops cleanly at the end instead of wrapping back)
  useEffect(() => {
    if (isPaused || isAtEnd) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? maxIndex : prev + 1));
    }, 3800);
    return () => clearInterval(interval);
  }, [isPaused, isAtEnd, maxIndex]);

  const handlePrev = () => {
    if (isAtStart) return;
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (isAtEnd) return;
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 40;
    if (info.offset.x < -threshold && !isAtEnd) {
      setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
    } else if (info.offset.x > threshold && !isAtStart) {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section className="pt-14 sm:pt-18 lg:pt-20 pb-0 bg-slate-50 relative overflow-hidden">
      
      {/* Dynamic CSS Keyframes for the Infinite Locality Marquee */}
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

      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-none blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-none blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. Section Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-3 shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-[#f5a623]" />
              <span>Building Dreams Across Salem</span>
            </div>

            <h2 
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Your Local Partner for Residential and Commercial Construction
            </h2>

            <p 
              className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              With deep civil engineering experience in Salem, <strong className="text-slate-900 font-semibold">Sashti Construction</strong> provides end-to-end building solutions from DTCP approvals and 3D architectural elevations to quality-cured on-site construction.
            </p>
          </div>

          {/* Sharp-Cornered Left & Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0 self-end md:self-auto">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isAtStart}
              aria-label="Previous Project Card"
              className={`w-10 h-10 rounded-none border flex items-center justify-center transition-all shadow-xs ${
                isAtStart
                  ? "border-slate-200 bg-slate-100 text-slate-300 cursor-not-allowed opacity-60"
                  : "border-slate-300 bg-white hover:bg-[#F9AE2A] text-slate-800 hover:text-slate-950 hover:shadow cursor-pointer"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={isAtEnd}
              aria-label="Next Project Card"
              className={`w-10 h-10 rounded-none border flex items-center justify-center transition-all shadow-xs ${
                isAtEnd
                  ? "border-slate-200 bg-slate-100 text-slate-300 cursor-not-allowed opacity-60"
                  : "border-slate-300 bg-white hover:bg-[#F9AE2A] text-slate-800 hover:text-slate-950 hover:shadow cursor-pointer"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2. Spacious Content Cards with Sharp Corners (Flush End Alignment, No Trailing Gap) */}
        <div
          ref={viewportRef}
          className="overflow-hidden pb-4 pt-1 select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            ref={trackRef}
            drag="x"
            dragConstraints={{
              left: -maxOffsetPx,
              right: 0,
            }}
            dragElastic={0.08}
            onDragEnd={handleDragEnd}
            animate={{ x: -currentOffsetX }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="flex gap-6 w-max cursor-grab active:cursor-grabbing"
          >
            {projectHighlights.map((project) => {
              const BadgeIcon = project.badgeIcon;
              return (
                <motion.div
                  key={project.id}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="w-[300px] sm:w-[380px] lg:w-[420px] shrink-0 bg-white rounded-none border border-slate-200/90 shadow-md hover:shadow-2xl hover:border-amber-400 transition-all flex flex-col justify-between"
                >
                  {/* Image Container with Sharp Corners (rounded-none) & High Clarity */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 rounded-none pointer-events-none">
                    <Image
                      src={project.image}
                      alt={`${project.title} - Sashti Construction Salem`}
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center"
                    />
                    {/* Cinematic Dark Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    
                    {/* Sharp Floating Category Badge */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-[#031A3E]/95 text-[#F9AE2A] border border-[#F9AE2A]/35 text-xs font-bold backdrop-blur-md shadow-xs">
                        <BadgeIcon className="w-3.5 h-3.5" />
                        <span>{project.badge}</span>
                      </span>
                    </div>

                    {/* Locality Tag inside Image at bottom */}
                    <div className="absolute bottom-2.5 left-3 right-3 z-10 flex items-center justify-between text-white">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 drop-shadow">
                        <MapPin className="w-3.5 h-3.5 text-[#F9AE2A] shrink-0" />
                        <span className="truncate">{project.locality}</span>
                      </div>
                    </div>
                  </div>

                  {/* Spacious Card Body with Generous Padding */}
                  <div className="p-6 sm:p-7 lg:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 
                        className="text-lg sm:text-xl font-bold text-[#0a1931] group-hover:text-[#e09210] transition-colors leading-snug mb-2.5"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p 
                        className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {project.description}
                      </p>

                      {/* Spacious Feature Highlights with Sharp Badges */}
                      <div className="space-y-2.5 mb-6 pt-4 border-t border-slate-100">
                        {project.features.map((feature, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 font-medium leading-snug">
                            <div className="w-4 h-4 rounded-none bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sharp-Cornered Action Button (rounded-none) */}
                    <button
                      onClick={onOpenConsultation}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-none bg-slate-900 hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-xs hover:shadow cursor-pointer"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      <span>{project.buttonText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Sharp-Cornered Pagination Bars with Active Auto-Slide Indicator */}
        <div className="flex items-center justify-center gap-2 mt-4 mb-10">
          {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setCurrentIndex(dotIdx)}
              aria-label={`Jump to slide ${dotIdx + 1}`}
              className={`transition-all duration-400 rounded-none cursor-pointer ${
                currentIndex === dotIdx 
                  ? "w-8 h-1.5 bg-[#F9AE2A]" 
                  : "w-2 h-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        {/* 3. Four Compact Salem Engineering Advantage Cards with Sharp Corners */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {salemAdvantages.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-none bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-amber-400 transition-all flex items-start gap-3.5"
              >
                <div className="p-2.5 rounded-none bg-amber-500/15 text-[#e09210] shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-[13px] font-bold text-[#0a1931]">{adv.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{adv.description}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* 4. Salem Localities Automatic Marquee Strip - Full-Width Edge-to-Edge Touching Both Ends */}
      <div className="w-full bg-white border-y border-slate-200/90 shadow-xs overflow-hidden py-4 sm:py-5 mt-10 sm:mt-14 relative z-10">
        {/* Header Bar - Centered */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3 sm:mb-4 flex items-center justify-center text-center border-b border-slate-100 pb-3">
          <p className="text-xs sm:text-sm font-bold text-[#0a1931] uppercase tracking-wider flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4 text-[#e09210]" />
            <span>Serving All Major Localities Across Salem City & Suburbs</span>
          </p>
        </div>

        {/* Infinite Auto-Moving Ticker Track - Edge-to-Edge Touching Both Ends */}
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
