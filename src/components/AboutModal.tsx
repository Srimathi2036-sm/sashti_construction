"use client";

import React from "react";
import Image from "next/image";
import { X, ShieldCheck, Award, Users, HardHat, Compass, CheckCircle2, ArrowRight } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenConsultation: () => void;
}

export default function AboutModal({ isOpen, onClose, onOpenConsultation }: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-amber-500/40 relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/80 hover:bg-slate-950 text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-10 space-y-8">
          
          {/* Header */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-2">
              <span>About Sashti Construction</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0a1931]">
              Creating Spaces That Reflect Your Vision
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Your Professional & Trusted Construction Company in Salem, Tamil Nadu
            </p>
          </div>

          {/* Core Vision & Mission */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h4 className="text-base font-bold text-[#0a1931]">Our Philosophy</h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              At <strong>Sashti Construction</strong>, we believe every building should combine thoughtful planning, 
              quality construction and functional design. As a professional Construction Company in Salem, we provide 
              comprehensive building and design solutions for residential and commercial projects.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              Our focus is to understand your ideas, consider your requirements and develop suitable solutions that make 
              your construction journey convenient, transparent, and organised.
            </p>
          </div>

          {/* 4 Pillars of Excellence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Compass className="w-5 h-5 text-[#e09210]" />
                <h5 className="text-sm font-bold text-slate-900">Architectural & 3D Planning</h5>
              </div>
              <p className="text-xs text-slate-600">
                Detailed 2D blueprints, Vastu alignment, and photorealistic 3D elevations before concrete is poured.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <div className="flex items-center gap-2.5 mb-2">
                <HardHat className="w-5 h-5 text-[#e09210]" />
                <h5 className="text-sm font-bold text-slate-900">Rigorous Site Supervision</h5>
              </div>
              <p className="text-xs text-slate-600">
                Experienced civil site engineers oversee concrete ratio, steel reinforcement, curing, and brick bonding.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <div className="flex items-center gap-2.5 mb-2">
                <ShieldCheck className="w-5 h-5 text-[#e09210]" />
                <h5 className="text-sm font-bold text-slate-900">Premium Materials Only</h5>
              </div>
              <p className="text-xs text-slate-600">
                Branded 53-grade cement, corrosion-resistant TMT steel, graded sand, and ISO-certified electrical/plumbing fittings.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <div className="flex items-center gap-2.5 mb-2">
                <Award className="w-5 h-5 text-[#e09210]" />
                <h5 className="text-sm font-bold text-slate-900">On-Time Handover</h5>
              </div>
              <p className="text-xs text-slate-600">
                Transparent stage-wise timeline tracking with milestone-based payment schedules and zero hidden charges.
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-slate-500">
              Serving Fairlands, Hasthampatti, Alagapuram, Suramangalam & all of Salem.
            </span>
            <button
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#0a1931] hover:bg-[#122b54] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Schedule Free Site Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#f5a623]" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
