"use client";

import React, { useState } from "react";
import { X, CheckCircle, ShieldCheck, Phone, Send, MessageCircle } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

const WHATSAPP_NUMBER = "918098030257";

function ConsultationModalContent({
  onClose,
  defaultService,
}: {
  onClose: () => void;
  defaultService?: string;
}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: defaultService || "Residential Building Construction",
    location: "Salem",
    plotSize: "",
    notes: "",
  });

  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsappUrl = () => {
    const formattedMessage =
      `Hello Sashti Construction! New Free Project Consultation Request:\n\n` +
      `• Full Name: ${formData.name.trim()}\n` +
      `• Phone Number: ${formData.phone.trim()}\n` +
      `• Area in Salem: ${formData.location.trim() || "Salem"}\n` +
      `• Service Required: ${formData.service}\n` +
      `• Approx. Plot / Built-up Area: ${formData.plotSize.trim() || "Not specified"}\n` +
      `• Requirements / Questions: ${formData.notes.trim() || "None"}`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;
  };

  const validateName = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return "Please enter your full name";
    if (/\d/.test(trimmed)) return "Name does not contain number";
    return undefined;
  };

  const validatePhone = (value: string) => {
    if (!value.trim()) return "Please enter your mobile number";
    if (/[^0-9]/.test(value)) return "Number does not contain character";
    if (value.length !== 10) return "Enter 10 digit valid mobile number";
    return undefined;
  };

  const handleNameChange = (val: string) => {
    setFormData({ ...formData, name: val });
    if (/\d/.test(val)) {
      setErrors((prev) => ({ ...prev, name: "Name does not contain number" }));
    } else {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  const handlePhoneChange = (val: string) => {
    setFormData({ ...formData, phone: val });
    if (/[^0-9]/.test(val)) {
      setErrors((prev) => ({ ...prev, phone: "Number does not contain character" }));
    } else if (val.length > 10) {
      setErrors((prev) => ({ ...prev, phone: "Enter 10 digit valid mobile number" }));
    } else {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nameError = validateName(formData.name);
    const phoneError = validatePhone(formData.phone);

    if (nameError || phoneError) {
      setErrors({ name: nameError, phone: phoneError });
      return;
    }

    setErrors({});
    const waUrl = buildWhatsappUrl();
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div
        className="bg-white text-slate-900 rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-[#e09210] border border-amber-500/30 font-bold text-xs uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#e09210]" />
              <span>Free Consultation &amp; Estimate</span>
            </div>
            <h3 className="text-2xl font-extrabold text-[#0a1931]">
              Get Your Free Project Consultation
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Connect directly with Sashti Construction&apos;s senior building engineer in Salem.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4 bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-emerald-950">Consultation Sent to WhatsApp!</h4>
              <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                Thank you, <span className="text-[#0a1931] font-semibold">{formData.name}</span>. Your project details are prepared for WhatsApp <strong className="text-[#0a1931]">+91 80980 30257</strong>. If WhatsApp did not open automatically, click below.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send to +91 80980 30257</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white ${
                    errors.name ? "border-red-500" : "border-slate-300 focus:border-[#f5a623]"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1 font-semibold">{errors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white ${
                      errors.phone ? "border-red-500" : "border-slate-300 focus:border-[#f5a623]"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1 font-semibold">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Area in Salem
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Seelanaickenpatty"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-[#f5a623]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Service Required
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-[#f5a623]"
                  >
                    <option value="Residential Building Construction">Residential Building Construction</option>
                    <option value="Commercial Building Construction">Commercial Building Construction</option>
                    <option value="Building Construction (Turnkey)">Building Construction (Turnkey)</option>
                    <option value="Interior Designing">Interior Designing</option>
                    <option value="Building Contractors">Building Contractors</option>
                    <option value="Architectural Planning">Architectural Planning</option>
                    <option value="2D Planning">2D Planning</option>
                    <option value="3D Planning">3D Planning</option>
                    <option value="Vastu Planning">Vastu Planning</option>
                    <option value="2D Elevation Planning">2D Elevation Planning</option>
                    <option value="3D Elevation Planning">3D Elevation Planning</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Approx. Plot / Built-up Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1500 sq ft / 2 floors"
                    value={formData.plotSize}
                    onChange={(e) => setFormData({ ...formData, plotSize: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-[#f5a623]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Any specific requirements or questions?
                </label>
                <textarea
                  rows={2}
                  placeholder="Tell us about your timeline, Vastu preferences, or elevation style..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-[#f5a623] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Confirm Consultation Request</span>
                <Send className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center">
                <a
                  href="tel:+918098030257"
                  className="text-xs text-[#e09210] hover:text-[#0a1931] font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Or call us directly at +91 80980 30257</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ConsultationModal({
  isOpen,
  onClose,
  defaultService,
}: ConsultationModalProps) {
  if (!isOpen) return null;

  return (
    <ConsultationModalContent
      key={defaultService || "default"}
      onClose={onClose}
      defaultService={defaultService}
    />
  );
}
