"use client";

import React, { useState } from "react";
import { X, CheckCircle, ShieldCheck, Phone, Send, ArrowRight, MessageCircle } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function ConsultationModal({ isOpen, onClose, defaultService }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultService || "Residential Building Construction",
    location: "Salem",
    plotSize: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-[#0a1931] text-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-amber-500/40 relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#f5a623]" />
              <span>Free Consultation & Estimate</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              Get Your Free Project Consultation
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Connect directly with Sashti Construction&apos;s senior building engineer in Salem.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4 bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-6">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white">Consultation Request Confirmed!</h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Thank you, <span className="text-amber-400 font-semibold">{formData.name}</span>. Our Salem engineering team will call you at{" "}
                <span className="text-amber-400 font-semibold">{formData.phone}</span> within 24 hours to schedule your consultation and site visit.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/919443200000?text=${encodeURIComponent(
                    `Hi Sashti Construction! I booked a consultation on your website.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nLocation in Salem: ${formData.location}\nPlot Size: ${formData.plotSize}\nNotes: ${formData.notes}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] text-slate-950 font-bold text-xs"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#071630] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#071630] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Area in Salem
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Hasthampatti"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#071630] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Service Required
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#071630] border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
                  >
                    <option value="Residential Building Construction">Residential Building Construction</option>
                    <option value="Commercial Building Construction">Commercial Building Construction</option>
                    <option value="Building Construction (Turnkey)">Building Construction (Turnkey)</option>
                    <option value="Interior Designing">Interior Designing</option>
                    <option value="Architectural Planning">Architectural Planning</option>
                    <option value="2D Elevation Planning">2D Elevation Planning</option>
                    <option value="3D Elevation Planning">3D Elevation Planning</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Approx. Plot / Built-up Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1500 sq ft / 2 floors"
                    value={formData.plotSize}
                    onChange={(e) => setFormData({ ...formData, plotSize: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#071630] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Any specific requirements or questions?
                </label>
                <textarea
                  rows={2}
                  placeholder="Tell us about your timeline, Vastu preferences, or elevation style..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#071630] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <span>Requesting...</span>
                ) : (
                  <>
                    <span>Confirm Consultation Request</span>
                    <Send className="w-4 h-4 text-slate-950" />
                  </>
                )}
              </button>

              <div className="pt-2 text-center">
                <a
                  href="tel:+919443200000"
                  className="text-xs text-amber-400 hover:text-amber-300 font-semibold inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Or call us directly at +91 94432 00000</span>
                </a>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
