"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Send, 
  CheckCircle, 
  Sparkles,
  PhoneCall,
  MessageCircle
} from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Residential Building Construction",
    location: "Salem",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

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
    const msg =
      `Hello Sashti Construction! New Inquiry from Homepage:\n\n` +
      `• Name: ${formData.name.trim()}\n` +
      `• Phone: ${formData.phone.trim()}\n` +
      `• Service: ${formData.service}\n` +
      `• Location in Salem: ${formData.location.trim() || "Salem"}\n` +
      `• Details: ${formData.message.trim() || "None"}`;
    const waUrl = `https://wa.me/918098030257?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 text-white relative overflow-hidden bg-[#0c0d12]">
      
      {/* 1. Attractive Architectural Background Image Layout without Blue Shade */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/contact-luxury-bg.jpg"
          alt="Sashti Construction - Modern Luxury Architectural Residence in Salem"
          fill
          quality={100}
          unoptimized
          className="object-cover object-center"
          priority={false}
        />
        {/* Natural cinematic dark vignette preserves warm architectural illumination and timber tones without blue tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60" />
      </div>

      {/* Decorative ambient lighting accents */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid: Left Side Centered with Right Side Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center min-h-[600px]">
          
          {/* Left Side: Centered to the Form on the Right */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F9AE2A]/15 border border-[#F9AE2A]/40 text-[#F9AE2A] font-bold text-xs uppercase tracking-wider w-fit shadow-md backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#F9AE2A]" />
              <span>Ready to Start Your Construction Project?</span>
            </div>

            {/* Main Title (Requested Headline) */}
            <h2 
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-white tracking-tight leading-tight drop-shadow-lg"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Speak to Our Project Engineer
            </h2>

            {/* Description (Requested Copy) */}
            <p 
              className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl drop-shadow"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Get immediate clarity on plot planning, estimated construction costs per sq. ft., or elevation designs.
            </p>

            {/* Action Buttons: Contact Us & Call Now */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#F9AE2A] to-[#e09210] hover:from-[#ffbe42] hover:to-[#F9AE2A] text-neutral-950 font-black text-sm shadow-xl shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <span>Contact Us</span>
                <Send className="w-4 h-4 text-neutral-950" />
              </Link>

              <a
                href="tel:+918098030257"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-black/50 hover:bg-black/75 text-white font-bold text-sm border border-white/20 hover:border-[#F9AE2A]/50 backdrop-blur-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <PhoneCall className="w-4 h-4 text-[#F9AE2A]" />
                <span>Call Now</span>
              </a>
            </div>

          </div>

          {/* Right Side: Interactive Consultation & Inquiry Form (Solid White Card, Not Glassy) */}
          <div id="contact-form" className="lg:col-span-7">
            <div className="bg-white p-7 sm:p-9 lg:p-10 rounded-3xl border border-slate-200/90 shadow-2xl relative text-slate-900">
              
              <div className="mb-6">
                <h3 
                  className="text-2xl font-bold text-[#0a1931] mb-1"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Send Us Your Requirements
                </h3>
                <p 
                  className="text-xs sm:text-sm text-slate-600"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Fill out this brief form and our senior project planner will contact you within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="py-10 px-6 text-center space-y-4 bg-emerald-50 border border-emerald-200 rounded-2xl animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-emerald-950">Thank You! Your Request is Received</h4>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto">
                    Our team at Sashti Construction Salem will review your project details and contact you at{" "}
                    <span className="text-[#0a1931] font-bold">{formData.phone || "your number"}</span> shortly.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                    <a
                      href={`https://wa.me/918098030257?text=${encodeURIComponent(
                        `Hi Sashti Construction! I just submitted an inquiry on your website.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}\nLocation in Salem: ${formData.location}\nDetails: ${formData.message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send to WhatsApp Instantly</span>
                    </a>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: "",
                          phone: "",
                          email: "",
                          service: "Residential Building Construction",
                          location: "Salem",
                          message: "",
                        });
                      }}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-all border border-slate-200"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        id="client-name-input"
                        type="text"
                        required
                        placeholder="e.g. Ramesh Kumar"
                        value={formData.name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white text-sm transition-all ${
                          errors.name
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-300 focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623]"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.name}</p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        required
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white text-sm transition-all ${
                          errors.phone
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-300 focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623]"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. ramesh@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623] focus:bg-white text-sm transition-all"
                      />
                    </div>

                    {/* Project Location in Salem */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                        Project Location in Salem
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Hasthampatti / Fairlands"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623] focus:bg-white text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Service Needed Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Select Service Needed *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-[#f5a623] text-sm transition-colors"
                    >
                      <option value="Residential Building Construction">Residential Building Construction</option>
                      <option value="Commercial Building Construction">Commercial Building Construction</option>
                      <option value="Interior Designing">Interior Designing</option>
                      <option value="Architectural Planning">Architectural Planning</option>
                      <option value="2D Elevation Planning">2D Elevation Planning</option>
                      <option value="3D Elevation Planning">3D Elevation Planning</option>
                      <option value="Complete Building Construction (Turnkey)">Complete Building Construction (Turnkey)</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Brief Message or Project Details
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share details such as plot size, number of floors, preferred timeline or budget expectations..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[#f5a623] focus:bg-white text-sm transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-[#F9AE2A] to-[#e09210] hover:from-[#ffbe42] hover:to-[#F9AE2A] text-slate-950 font-extrabold text-base shadow-lg shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Sending Details...</span>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4 text-slate-950" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-slate-500 mt-2">
                    🔒 We respect your privacy. Your contact info is only used to respond to your project request.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
