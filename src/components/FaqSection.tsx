"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";

interface FaqSectionProps {
  onOpenConsultation: () => void;
}

const faqData = [
  {
    number: "01",
    question: "What construction services does Sashti Construction provide?",
    answer: "We offer end-to-end building construction including residential villas, commercial complexes, turnkey structural execution, interior designing, architectural planning, 2D elevation, and photorealistic 3D elevations.",
    category: "Services",
  },
  {
    number: "02",
    question: "Do you provide both residential and commercial construction?",
    answer: "Yes. We execute independent homes, luxury residential villas, and commercial multi-storey developments across Salem and Tamil Nadu, ensuring full compliance with local municipal building regulations.",
    category: "Coverage",
  },
  {
    number: "03",
    question: "Can I get 2D and 3D elevation designs for my building?",
    answer: "Yes. We produce accurate 2D structural blueprints and realistic 3D elevation renderings to help you visualise and finalise the exact exterior and interior appearance of your property before construction begins.",
    category: "Design",
  },
  {
    number: "04",
    question: "Do you offer architectural planning before construction?",
    answer: "Yes. Our senior architects develop comprehensive architectural layouts, Vastu-aligned floor plans, structural engineering drawings, and functional room arrangements tailored to your plot dimensions.",
    category: "Planning",
  },
  {
    number: "05",
    question: "How long does home construction take in Salem?",
    answer: "A standard independent residential home (1,500 – 3,000 sq.ft) typically takes between 6 to 9 months from foundation to final paint handover, with scheduled weekly milestone reviews and transparent material checks.",
    category: "Timeline",
  },
  {
    number: "06",
    question: "How can I discuss my construction requirements?",
    answer: "You can reach Sashti Construction via phone (+91 94432 00000), send a WhatsApp inquiry, or book an on-site consultation. Our senior civil team will visit your site in Salem and provide a comprehensive, transparent estimate.",
    category: "Process",
  },
];

export default function FaqSection({ onOpenConsultation }: FaqSectionProps) {
  // First item open by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [stickyOffsets, setStickyOffsets] = useState<number[]>([]);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  // Dynamically calculate sticky top offsets so each question attaches right under the previous one on scroll
  useEffect(() => {
    const calculateOffsets = () => {
      // Base top beneath fixed navbar (top-28 approx 104px)
      const baseTop = 104;
      const offsets: number[] = [];
      let accumulated = baseTop;

      faqData.forEach((_, idx) => {
        offsets.push(accumulated);
        const el = itemRefs.current[idx];
        const height = el ? el.getBoundingClientRect().height : 72;
        // When attached, each question stacks directly below the previous one with a 4px seam
        accumulated += (idx === openIndex ? height : 72) + 4;
      });

      setStickyOffsets(offsets);
    };

    calculateOffsets();
    window.addEventListener("resize", calculateOffsets);
    return () => window.removeEventListener("resize", calculateOffsets);
  }, [openIndex]);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      
      {/* Decorative backdrop glows */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-slate-100/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-[#f5a623]" />
            <span>Got Questions?</span>
          </div>

          <h2 
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0a1931] tracking-tight leading-tight mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Frequently Asked Questions
          </h2>

          <p 
            className="text-base sm:text-lg text-slate-600"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Find clear answers to common questions about our construction process, design services, and how we deliver quality buildings across Salem.
          </p>
        </div>

        {/* 2-Column Layout: Left Sticky Image + Right FAQ Scroll-Attach Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Visual Sticky Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-100 bg-slate-900 group">
              
              {/* Image Container with clean, unobstructed view */}
              <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] w-full">
                <Image
                  src="/images/service-construction.jpg"
                  alt="Sashti Construction Engineers at Work in Salem"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

            </div>
          </div>

          {/* Right Column: FAQ Questions (Scroll-Attach Stacking Cards Interaction) */}
          <div className="lg:col-span-7 pb-16">
            <div className="flex flex-col space-y-4">
              {faqData.map((item, idx) => {
                const isOpen = openIndex === idx;
                const stickyTop = stickyOffsets[idx] !== undefined ? stickyOffsets[idx] : 104 + idx * 72;

                return (
                  <motion.div
                    key={idx}
                    ref={(el) => { itemRefs.current[idx] = el; }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    style={{
                      position: "sticky",
                      top: `${stickyTop}px`,
                      zIndex: 10 + idx,
                    }}
                    className={`rounded-2xl border transition-all duration-300 shadow-md ${
                      isOpen
                        ? "border-amber-400 bg-amber-50/40 ring-1 ring-amber-400/40 shadow-xl"
                        : "border-slate-200 bg-white hover:border-amber-300 hover:shadow-lg"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleIndex(idx)}
                      className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        <span 
                          className={`text-xs sm:text-sm font-black px-2.5 py-1 rounded-md transition-colors ${
                            isOpen 
                              ? "bg-[#f5a623] text-slate-950 shadow-sm" 
                              : "bg-slate-100 text-slate-600"
                          }`}
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {item.number}
                        </span>
                        <span 
                          className="text-sm sm:text-base md:text-lg font-bold text-[#0a1931]"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {item.question}
                        </span>
                      </div>

                      <div
                        className={`p-1.5 rounded-full transition-transform duration-300 shrink-0 ${
                          isOpen
                            ? "bg-[#0a1931] text-[#f5a623] rotate-180"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div 
                        className="px-5 sm:px-6 pb-5 pt-1 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-amber-200/50 animate-fade-in"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Consultation Ribbon at bottom of FAQ column */}
            <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <h4 
                  className="text-sm font-bold text-[#0a1931]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Need plan sanctioning or elevation quotes?
                </h4>
                <p 
                  className="text-xs text-slate-500 mt-0.5"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Schedule a direct site visit in Salem with our engineering team.
                </p>
              </div>

              <button
                onClick={onOpenConsultation}
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0a1931] hover:bg-[#122b54] text-white font-bold text-xs transition-colors shadow-sm"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
