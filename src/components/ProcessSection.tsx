"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ProcessSectionProps {
  onOpenConsultation?: () => void;
}

const processSteps = [
  {
    step: "01",
    stepNum: 1,
    title: "01. Consultation",
    subtitle: "Understand your vision, property requirements, preferences and budget.",
    image: "/images/service-architectural.jpg",
    alt: "Consultation with Sashti Construction",
  },
  {
    step: "02",
    stepNum: 2,
    title: "02. Planning and Design",
    subtitle: "Develop architectural plans, layouts and elevation concepts.",
    image: "/images/service-elevation.jpg",
    alt: "Planning and Design Layouts",
  },
  {
    step: "03",
    stepNum: 3,
    title: "03. Design Approval",
    subtitle: "Review the proposed designs and finalise the project requirements.",
    image: "/images/hero-clarity-1.jpg",
    alt: "Design Approval Review",
  },
  {
    step: "04",
    stepNum: 4,
    title: "04. Construction",
    subtitle: "Proceed with the agreed construction work and project execution.",
    image: "/images/service-construction.jpg",
    alt: "Construction Work and Execution",
  },
  {
    step: "05",
    stepNum: 5,
    title: "05. Final Inspection",
    subtitle: "Review the completed work against the agreed project specifications.",
    image: "/images/hero-clarity-3.jpg",
    alt: "Final Inspection and Quality Review",
  },
];

export default function ProcessSection({}: ProcessSectionProps) {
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
        </div>

        {/* Vertical Timeline Structure with Connecting Lines */}
        <div className="relative py-4">
          {/* Continuous Central Vertical Line (Desktop) */}
          <div className="hidden md:block absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-[2px] bg-slate-300" />

          {/* Continuous Vertical Line (Mobile) */}
          <div className="md:hidden absolute top-4 bottom-4 left-6 w-[2px] bg-slate-300" />

          {/* 5 Steps List */}
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {processSteps.map((item) => {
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
                  {/* DESKTOP ALTERNATING TIMELINE LAYOUT */}
                  <div className="hidden md:grid md:grid-cols-2 w-full items-center relative">
                    {/* CENTER NODE ON VERTICAL LINE */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                      <div className="w-4 h-4 rounded-full border-2 border-slate-400 bg-white shadow-sm flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F9AE2A]" />
                      </div>
                    </div>

                    {/* LEFT SLOT */}
                    <div className="flex items-center justify-end pr-0">
                      {isEven ? (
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
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {item.subtitle}
                          </p>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <div className="relative group">
                            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full p-1 bg-white border-2 border-slate-700 ring-2 ring-[#F9AE2A] ring-offset-2 shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                              <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 rounded-full"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-full" />
                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#031A3E] text-[#F9AE2A] font-black text-xs border border-[#F9AE2A]/50 shadow-md">
                                {item.step}
                              </div>
                            </div>
                          </div>
                          <div className="w-16 sm:w-20 lg:w-24 h-[2px] bg-slate-300" />
                        </div>
                      )}
                    </div>

                    {/* RIGHT SLOT */}
                    <div className="flex items-center justify-start pl-0">
                      {isEven ? (
                        <div className="flex items-center">
                          <div className="w-16 sm:w-20 lg:w-24 h-[2px] bg-slate-300" />
                          <div className="relative group">
                            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full p-1 bg-white border-2 border-slate-700 ring-2 ring-[#F9AE2A] ring-offset-2 shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                              <Image
                                src={item.image}
                                alt={item.alt}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700 rounded-full"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-full" />
                              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#031A3E] text-[#F9AE2A] font-black text-xs border border-[#F9AE2A]/50 shadow-md">
                                {item.step}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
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
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {item.subtitle}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* MOBILE TIMELINE LAYOUT */}
                  <div className="md:hidden flex items-start relative pl-6">
                    <div className="absolute left-6 top-8 -translate-x-1/2 z-20">
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-400 bg-white shadow-sm flex items-center justify-center">
                        <div className="w-1 h-1 rounded-full bg-[#F9AE2A]" />
                      </div>
                    </div>

                    <div className="w-6 h-[2px] bg-slate-300 mt-9 shrink-0" />

                    <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-md ml-2">
                      <div className="flex items-center gap-3.5 mb-2">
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

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
