"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Users,
  Compass,
  Palette,
  ShieldCheck,
  MapPin,
} from "lucide-react";

interface WhyChooseUsSectionProps {
  onOpenConsultation?: () => void;
}

const whyChooseReasons = [
  {
    title: "Complete Solutions",
    description:
      "Residential, commercial, architectural and interior design services in one place.",
    icon: Layers,
  },
  {
    title: "Customer Focused Approach",
    description:
      "Solutions developed around your ideas, preferences and project requirements.",
    icon: Users,
  },
  {
    title: "Functional Planning",
    description:
      "Practical layouts designed to make effective use of available space.",
    icon: Compass,
  },
  {
    title: "Design Excellence",
    description:
      "Attention to architectural details and visual appeal.",
    icon: Palette,
  },
  {
    title: "Quality-Focused Execution",
    description:
      "Emphasis on suitable materials, workmanship and construction standards.",
    icon: ShieldCheck,
  },
  {
    title: "Local Project Understanding",
    description:
      "Construction and design solutions for property requirements in Salem.",
    icon: MapPin,
  },
];

export default function WhyChooseUsSection({}: WhyChooseUsSectionProps) {
  return (
    <section id="why-us" className="pt-10 sm:pt-12 md:pt-14 pb-20 lg:pb-24 bg-white relative overflow-hidden">
      {/* Subtle architectural backdrop accents */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-slate-100 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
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
            Choosing the right construction partner makes a difference to the overall project experience. At Sashti Construction, we focus on providing solutions that meet your expectations and property requirements.
          </p>
        </div>

        {/* 6 Core Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {whyChooseReasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-slate-50 border border-slate-200/80 hover:border-[#F9AE2A] rounded-2xl p-6 shadow-xs hover:shadow-lg transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-4 group-hover:bg-[#F9AE2A] group-hover:text-slate-950 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3
                  className="text-lg font-bold text-[#0a1931] mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm text-slate-600 leading-relaxed"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Closing Callout Copy */}
        <p
          className="mt-10 text-center text-sm sm:text-base font-semibold text-[#0a1931] max-w-3xl mx-auto"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Looking for a dependable Construction Company in Salem? Let us help you plan your next project with the right construction and design solutions.
        </p>
      </div>
    </section>
  );
}
