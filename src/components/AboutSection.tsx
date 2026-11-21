"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Compass, HardHat, Sparkles, ArrowRight, Building2, Home } from "lucide-react";

interface AboutSectionProps {
  onOpenAboutModal: () => void;
  onOpenConsultation: () => void;
}

export default function AboutSection({ onOpenAboutModal, onOpenConsultation }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Decorative subtle backdrop elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-50 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-100 rounded-full blur-2xl -z-10 -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: 3-Image Real Estate Layout - slowly and smoothly glides in from left when reaching section */}
          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, x: -160 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col gap-4 sm:gap-5">
              
              {/* 1. Top Wide Panoramic Real Estate Property (Luxury Residential Villa) */}
              <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-2 border-slate-100 group bg-slate-900">
                <Image
                  src="/images/realestate-villa.jpg"
                  alt="Luxury Modern Residential Villa Real Estate in Salem"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                {/* Floating badge inside top real estate image */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f5a623] text-slate-950 font-bold text-[11px] uppercase tracking-wider mb-1 shadow-sm">
                      Residential Real Estate • Salem
                    </span>
                    <p className="text-sm font-bold text-white drop-shadow-md">
                      Luxury Contemporary Villas & Dream Homes
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 text-[#f5a623] hidden sm:block">
                    <Home className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* 2. Bottom Row: 2 Real Estate Images Side-by-Side */}
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                
                {/* Bottom Left Image: Commercial Real Estate Property */}
                <div className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-2 border-slate-100 group bg-slate-900">
                  <Image
                    src="/images/hero-commercial.jpg"
                    alt="Commercial Real Estate Office Tower and Complex"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-xs font-bold text-amber-300 drop-shadow block">
                      Commercial Real Estate
                    </span>
                    <span className="text-[11px] text-slate-200">Offices & Retail Complexes</span>
                  </div>
                </div>

                {/* Bottom Right Image: Luxury Real Estate Interior Space */}
                <div className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-2 border-slate-100 group bg-slate-900">
                  <Image
                    src="/images/service-interior.jpg"
                    alt="Luxury Real Estate Interior Designing and Modern Living"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-xs font-bold text-amber-300 drop-shadow block">
                      Modern Interior Design
                    </span>
                    <span className="text-[11px] text-slate-200">Aesthetics & Smart Spaces</span>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>

          {/* Right Column: About Content - slowly and smoothly glides in from right when reaching section */}
          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, x: 160 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#f5a623]" />
              <span>About Sashti Construction</span>
            </div>

            {/* H2 Title with Outfit Font */}
            <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-5">
              Creating Spaces That Reflect Your Vision
            </h2>

            {/* Content Paragraph 1 */}
            <p className="text-base text-slate-700 leading-relaxed mb-4">
              At <strong className="text-[#0a1931] font-bold">Sashti Construction</strong>, we believe every 
              building should combine thoughtful planning, quality construction and functional design. As a professional 
              <span className="text-black font-bold"> Construction Company in Salem</span>, we provide comprehensive 
              building and design solutions for residential and commercial projects.
            </p>

            {/* Content Paragraph 2 */}
            <p className="text-base text-slate-600 leading-relaxed mb-4">
              Our focus is to understand your ideas, consider your requirements and develop suitable solutions that make 
              your construction journey convenient and organised.
            </p>

            {/* Content Paragraph 3 */}
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              From architectural planning and elevation concepts to complete building construction and interior designing, 
              we bring essential services together to help turn your vision into reality.
            </p>

            {/* 4 Key Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0a1931]">Thoughtful Planning</h4>
                  <p className="text-xs text-slate-500">Optimal airflow, lighting and ergonomics.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0a1931]">Quality Construction</h4>
                  <p className="text-xs text-slate-500">High-grade materials and structural curing checks.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0a1931]">Functional Design</h4>
                  <p className="text-xs text-slate-500">Aesthetic elevation built for your everyday life.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="w-5 h-5 rounded-full bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0a1931]">Salem Local Expertise</h4>
                  <p className="text-xs text-slate-500">Familiarity with Salem approvals, soil and climate.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenAboutModal}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0a1931] hover:bg-[#122b54] text-white font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4 text-[#f5a623]" />
              </button>

              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-slate-900 font-bold text-sm transition-colors"
              >
                <span>Discuss Your Project</span>
              </button>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
