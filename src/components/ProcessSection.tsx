"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Check, ArrowRight } from "lucide-react";

interface ProcessSectionProps {
  onOpenConsultation: () => void;
}

// 8 Sashti Construction Process Steps (Our Authentic Construction Workflow in Salem)
const processSteps = [
  {
    step: "01",
    stepNum: 1,
    title: "Initial Consultation & Site Evaluation",
    subtitle: "Understanding your architectural vision, family needs, plot dimensions & budget in Salem.",
    points: ["Plot orientation & soil review", "Salem feasibility assessment", "Estimated cost & timeline roadmap"],
    image: "/images/service-architectural.jpg",
    alt: "Initial Consultation with Sashti Construction Engineers",
  },
  {
    step: "02",
    stepNum: 2,
    title: "Architectural & Vastu Planning",
    subtitle: "Drafting 100% Vastu-compliant 2D floor plans, optimal airflow, natural sunlight mapping & structural blueprints.",
    points: ["Salem climate & wind orientation", "Optimized room ergonomics", "Complete dimensional floor blueprints"],
    image: "/images/service-elevation.jpg",
    alt: "Architectural and Vastu Planning Blueprints",
  },
  {
    step: "03",
    stepNum: 3,
    title: "2D & 3D Elevation Design",
    subtitle: "Visualizing exterior facades, day/night lighting, and stone textures before pouring concrete.",
    points: ["Photorealistic 3D day/night views", "Stone cladding & texture preview", "Precise exterior elevation blueprints"],
    image: "/images/hero-clarity-1.jpg",
    alt: "Photorealistic 3D Exterior Elevation Renderings",
  },
  {
    step: "04",
    stepNum: 4,
    title: "Government Plan Sanctioning",
    subtitle: "Liaising for Salem City Municipal Corporation, DTCP, CMDA, and Panchayat building permit approvals.",
    points: ["Salem municipal bylaw compliance", "Structural stability validation", "Hassle-free sanction documentation"],
    image: "/images/hero-commercial.jpg",
    alt: "Government Plan Sanctions and Municipal Approvals",
  },
  {
    step: "05",
    stepNum: 5,
    title: "Transparent Quotation & Agreement",
    subtitle: "Detailed BOQ with branded materials, zero hidden costs, and milestone-based stage billing.",
    points: ["Fixed-price guarantee", "Grade-certified raw materials", "Milestone stage payment schedule"],
    image: "/images/service-engineer-salem.jpg",
    alt: "Transparent Quotation and Construction Milestone Agreement",
  },
  {
    step: "06",
    stepNum: 6,
    title: "Civil Construction Execution",
    subtitle: "Foundation excavation, RCC framing, branded TMT steel, precision brickwork & continuous curing.",
    points: ["53-grade certified cement & TMT steel", "Daily civil engineer site supervision", "Cube strength testing at every stage"],
    image: "/images/service-construction.jpg",
    alt: "Civil Building Construction Execution on Site",
  },
  {
    step: "07",
    stepNum: 7,
    title: "Interior Designing & Styling",
    subtitle: "Modular kitchens, custom wardrobes, false ceilings, and ambient architectural profile lighting.",
    points: ["Marine-grade moisture-proof plywood", "German soft-close hardware", "Modern lighting & carpentry styling"],
    image: "/images/service-interior.jpg",
    alt: "Interior Designing and Modular Finishing",
  },
  {
    step: "08",
    stepNum: 8,
    title: "Final Quality Audit & Key Handover",
    subtitle: "Comprehensive 50-point structural verification, deep cleaning, and auspicious pooja-ready turnkey handover.",
    points: ["Full documentation & warranty pack", "Structural safety certification", "Ready-to-occupy turnkey handover"],
    image: "/images/hero-clarity-3.jpg",
    alt: "Turnkey Key Handover with Full Warranties",
  },
];

export default function ProcessSection({ onOpenConsultation }: ProcessSectionProps) {
  return (
    <section id="process" className="py-20 lg:py-28 bg-[#faf8f5] relative overflow-hidden">
      
      {/* Decorative architectural background tints */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-200/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-100/25 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[#b26b00] font-bold text-xs uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#e09210]" />
            <span>Our Construction Process</span>
          </div>

          <h2 
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0a1931] tracking-tight leading-tight mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            From Your Ideas to a Completed Space
          </h2>

          <p 
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            A transparent 8-stage roadmap engineered to deliver top-tier architectural planning, municipal compliance, and durable civil execution on schedule.
          </p>
        </div>

        {/* Vertical Timeline Structure with Connecting Lines (Matches User Reference Image) */}
        <div className="relative py-4">
          
          {/* Continuous Central Vertical Line (Desktop) */}
          <div className="hidden md:block absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[2px] bg-slate-300" />

          {/* Continuous Vertical Line (Mobile) */}
          <div className="md:hidden absolute top-4 bottom-4 left-6 w-[2px] bg-slate-300" />

          {/* 8 Steps List */}
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {processSteps.map((item) => {
              // Odd steps (1, 3, 5, 7): Circle on Left, Horizontal Line to Center Node, Content on Right
              // Even steps (2, 4, 6, 8): Content on Left, Center Node, Horizontal Line to Circle on Right
              const isEven = item.stepNum % 2 === 0;

              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  
                  {/* ======================================================== */}
                  {/* DESKTOP ALTERNATING TIMELINE LAYOUT (≥ 768px)            */}
                  {/* ======================================================== */}
                  <div className="hidden md:grid md:grid-cols-2 w-full items-center relative">
                    
                    {/* CENTER NODE ON VERTICAL LINE (Hollow Ring Node 'O') */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                      <div className="w-4 h-4 rounded-full border-2 border-slate-400 bg-white shadow-sm flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F9AE2A]" />
                      </div>
                    </div>

                    {/* ---------------------------------------------------- */}
                    {/* LEFT SLOT                                            */}
                    {/* ---------------------------------------------------- */}
                    <div className="flex items-center justify-end pr-0">
                      {isEven ? (
                        /* Even Step: Content on Left (Right-aligned) */
                        <div className="pr-10 lg:pr-14 text-right max-w-md">
                          <span className="inline-block text-xs font-black tracking-widest text-[#e09210] uppercase mb-1">
                            STEP {item.step}
                          </span>
                          <h3 
                            className="text-lg sm:text-xl font-bold text-[#0a1931] mb-2 leading-snug"
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-3">
                            {item.subtitle}
                          </p>
                          <div className="flex flex-col items-end gap-1.5">
                            {item.points.map((pt, pIdx) => (
                              <div key={pIdx} className="flex items-center gap-1.5 text-xs text-slate-700">
                                <span>{pt}</span>
                                <Check className="w-3.5 h-3.5 text-[#e09210] stroke-[2.5]" />
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        /* Odd Step: Circle on Left with Horizontal Line connecting to Center Node */
                        <div className="flex items-center">
                          {/* Double-Ring Circle (Matching Reference Image) */}
                          <div className="relative group">
                            {/* Double Outline Rings */}
                            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full p-1 bg-white border-2 border-slate-700 ring-2 ring-[#F9AE2A] ring-offset-2 shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                              <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 rounded-full"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-full" />
                              
                              {/* Step Number in Center Badge */}
                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#031A3E] text-[#F9AE2A] font-black text-xs border border-[#F9AE2A]/50 shadow-md">
                                {item.step}
                              </div>
                            </div>
                          </div>

                          {/* Horizontal Connecting Branch Line to Center Node */}
                          <div className="w-16 sm:w-20 lg:w-24 h-[2px] bg-slate-300" />
                        </div>
                      )}
                    </div>

                    {/* ---------------------------------------------------- */}
                    {/* RIGHT SLOT                                           */}
                    {/* ---------------------------------------------------- */}
                    <div className="flex items-center justify-start pl-0">
                      {isEven ? (
                        /* Even Step: Horizontal Line from Center Node to Circle on Right */
                        <div className="flex items-center">
                          {/* Horizontal Connecting Branch Line from Center Node */}
                          <div className="w-16 sm:w-20 lg:w-24 h-[2px] bg-slate-300" />

                          {/* Double-Ring Circle (Matching Reference Image) */}
                          <div className="relative group">
                            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full p-1 bg-white border-2 border-slate-700 ring-2 ring-[#F9AE2A] ring-offset-2 shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                              <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 rounded-full"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-full" />
                              
                              {/* Step Number in Center Badge */}
                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#031A3E] text-[#F9AE2A] font-black text-xs border border-[#F9AE2A]/50 shadow-md">
                                {item.step}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Odd Step: Content on Right (Left-aligned) */
                        <div className="pl-10 lg:pl-14 text-left max-w-md">
                          <span className="inline-block text-xs font-black tracking-widest text-[#e09210] uppercase mb-1">
                            STEP {item.step}
                          </span>
                          <h3 
                            className="text-lg sm:text-xl font-bold text-[#0a1931] mb-2 leading-snug"
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-3">
                            {item.subtitle}
                          </p>
                          <div className="flex flex-col items-start gap-1.5">
                            {item.points.map((pt, pIdx) => (
                              <div key={pIdx} className="flex items-center gap-1.5 text-xs text-slate-700">
                                <Check className="w-3.5 h-3.5 text-[#e09210] stroke-[2.5]" />
                                <span>{pt}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                  </div>

                  {/* ======================================================== */}
                  {/* MOBILE TIMELINE LAYOUT (< 768px)                         */}
                  {/* ======================================================== */}
                  <div className="md:hidden flex items-start relative pl-6">
                    
                    {/* Node on Vertical Line */}
                    <div className="absolute left-6 top-8 -translate-x-1/2 z-20">
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-400 bg-white shadow-sm flex items-center justify-center">
                        <div className="w-1 h-1 rounded-full bg-[#F9AE2A]" />
                      </div>
                    </div>

                    {/* Horizontal Branch Line to Content */}
                    <div className="w-6 h-[2px] bg-slate-300 mt-9 shrink-0" />

                    {/* Content Card with Circle and Details */}
                    <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-md ml-2">
                      <div className="flex items-center gap-3.5 mb-3">
                        <div className="w-14 h-14 rounded-full p-0.5 bg-white border border-slate-700 ring-2 ring-[#F9AE2A] ring-offset-1 shadow-md shrink-0 relative overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.alt}
                            fill
                            className="object-cover rounded-full"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] font-black text-[#e09210] tracking-wider uppercase block">
                            STEP {item.step}
                          </span>
                          <h3 
                            className="text-sm font-bold text-[#0a1931] leading-snug"
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                          >
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                        {item.subtitle}
                      </p>

                      <div className="space-y-1 pt-2 border-t border-slate-100">
                        {item.points.map((pt, pIdx) => (
                          <div key={pIdx} className="flex items-center gap-1.5 text-[11px] text-slate-700">
                            <Check className="w-3 h-3 text-[#e09210] stroke-[2.5] shrink-0" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Bottom CTA Button */}
        <div className="mt-16 sm:mt-20 text-center">
          <button
            onClick={onOpenConsultation}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-sm shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span>Start Step 01 With Our Engineers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}