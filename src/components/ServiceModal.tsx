"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, CheckCircle, ArrowRight, Phone, Send } from "lucide-react";
import { ServiceItem } from "./ServicesSection";

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export default function ServiceModal({ service, onClose, onBookService }: ServiceModalProps) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-amber-500/40 relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-64 w-full bg-slate-900">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1931] via-[#0a1931]/60 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="inline-block px-3 py-1 rounded bg-[#f5a623] text-slate-950 font-bold text-xs uppercase tracking-wider mb-2">
              Sashti Construction • Salem
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs font-bold text-[#e09210] uppercase tracking-wider mb-2">
              Service Scope & Overview
            </h4>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {service.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Key Deliverables & Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800">
                  <CheckCircle className="w-4 h-4 text-[#f5a623] shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-300 text-xs sm:text-sm text-slate-800">
            <p className="font-semibold text-[#0a1931] mb-1">
              Ready to execute in Salem or surrounding areas?
            </p>
            <p className="text-slate-600">
              We provide free site analysis, plot measurement checks, and transparent cost estimates tailored to your vision.
            </p>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                onClose();
                onBookService(service.title);
              }}
              className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span>Book Consultation for this Service</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:+918098030257"
              className="w-full sm:w-auto py-3.5 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#e09210]" />
              <span>Call +91 80980 30257</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
