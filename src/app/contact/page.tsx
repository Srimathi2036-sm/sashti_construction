"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Send,
  ShieldCheck,
  CheckCircle2,
  User,
  MessageSquare,
  FileText,
  Sparkles,
  Users,
  AlertCircle,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<{
    firstName?: string;
    lastName?: string;
    phone?: string;
    email?: string;
    subject?: string;
    message?: string;
  }>({});

  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);

  const validateName = (value: string, label: string): string | undefined => {
    if (!value.trim()) return `Please enter your ${label.toLowerCase()}`;
    if (/\d/.test(value)) return "Name does not contain number";
    return undefined;
  };

  const validatePhone = (value: string): string | undefined => {
    if (!value.trim()) return "Please enter your contact number";
    if (/[^0-9]/.test(value)) return "Number does not contain character";
    if (value.length !== 10) return "Enter valid 10 digit phone number";
    return undefined;
  };

  const handleFirstNameChange = (val: string) => {
    setFormData({ ...formData, firstName: val });
    if (/\d/.test(val)) {
      setErrors((prev) => ({ ...prev, firstName: "Name does not contain number" }));
    } else {
      setErrors((prev) => ({ ...prev, firstName: undefined }));
    }
  };

  const handleLastNameChange = (val: string) => {
    setFormData({ ...formData, lastName: val });
    if (/\d/.test(val)) {
      setErrors((prev) => ({ ...prev, lastName: "Name does not contain number" }));
    } else {
      setErrors((prev) => ({ ...prev, lastName: undefined }));
    }
  };

  const handlePhoneChange = (val: string) => {
    setFormData({ ...formData, phone: val });
    if (/[^0-9]/.test(val)) {
      setErrors((prev) => ({ ...prev, phone: "Number does not contain character" }));
    } else if (val.length > 10) {
      setErrors((prev) => ({ ...prev, phone: "Enter valid 10 digit phone number" }));
    } else {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const scrollToQuestions = () => {
    const el = document.getElementById("contact-questions");
    if (el) {
      const topOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: typeof errors = {
      firstName: validateName(formData.firstName, "First Name"),
      lastName: validateName(formData.lastName, "Last Name"),
      phone: validatePhone(formData.phone),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        ? "Please enter a valid email address"
        : undefined,
      subject: !formData.subject.trim() ? "Please enter a subject" : undefined,
      message:
        formData.message.trim().length < 10
          ? "Your message must be at least 10 characters"
          : undefined,
    };

    setErrors(newErrors);
    const hasError = Object.values(newErrors).some(Boolean);
    if (hasError) return;

    setSubmitting(true);

    const formattedText = [
      "*New Enquiry - Sashti Construction*",
      `*Name:* ${formData.firstName.trim()} ${formData.lastName.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      `*Email:* ${formData.email.trim()}`,
      `*Subject:* ${formData.subject.trim()}`,
      `*Message:* ${formData.message.trim()}`,
    ].join("\n");

    const waUrl = `https://wa.me/918098030257?text=${encodeURIComponent(formattedText)}`;
    setWhatsappUrl(waUrl);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }, 450);
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (val.length <= 500) {
      setFormData({ ...formData, message: val });
      if (val.trim().length >= 10) {
        setErrors((prev) => ({ ...prev, message: undefined }));
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      
      {/* 1. Global Navigation Bar */}
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        
        {/* ========================================================
            2. HERO CAROUSEL SECTION (Exact Same Look as Homepage Hero)
           ======================================================== */}
        <PageHero
          eyebrow="LET'S CONNECT • SASHTI CONSTRUCTION SALEM"
          titlePrefix="Contact Us –"
          titleHighlight="Let's Discuss Your"
          titleSuffix="Dream Property"
          description="We're here to help with all your residential, commercial, and interior construction needs in Salem. Reach out to our team for expert guidance and personalized solutions."
          backgroundImage="/images/contact-luxury-bg.jpg"
          imageAlt="Sashti Construction Luxury Architectural Residence in Salem"
          slides={[
            { image: "/images/contact-luxury-bg.jpg", title: "Sashti Construction Luxury Architectural Residence in Salem" },
            { image: "/images/hero-clarity-2.jpg", title: "Modern Commercial Corporate Architecture & Structural Engineering" },
            { image: "/images/hero-clarity-1.jpg", title: "Contemporary Villa & Residential Construction in Salem" },
          ]}
          primaryCtaLabel="Send Us a Message"
          primaryTargetId="contact-questions"
          secondaryCtaLabel="Get a Free Consultation"
          onSecondaryClick={() => setConsultationOpen(true)}
        />


        {/* ========================================================
            3. "HAVE ANY QUESTIONS?" FORM + DARK TRUST FEATURE CARD
           ======================================================== */}
        <section id="contact-questions" className="py-16 sm:py-20 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              {/* Left Column: Inquiry Form (7 Cols) */}
              <motion.div
                className="lg:col-span-7"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75 }}
              >
                <div className="mb-7">
                  <h2
                    className="text-2xl sm:text-3xl font-extrabold text-[#0a1931] tracking-tight mb-2"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Have Any Questions?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Fill out the details below and our engineering team will get back to you promptly.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3
                      className="text-xl font-bold text-[#0a1931]"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      Thank You! Your Details Are Ready to Send
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Your enquiry details have been prepared as a message to <strong className="text-slate-900">+91 80980 30257</strong>. If WhatsApp did not open automatically, click the button below to send directly.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message to +91 80980 30257</span>
                      </a>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setErrors({});
                          setFormData({
                            firstName: "",
                            lastName: "",
                            phone: "",
                            email: "",
                            subject: "",
                            message: "",
                          });
                        }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#031A3E] text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-[#F9AE2A] hover:text-slate-950 transition-colors cursor-pointer"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* Row 1: First Name & Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      <div>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            required
                            placeholder="First Name *"
                            value={formData.firstName}
                            onChange={(e) => handleFirstNameChange(e.target.value)}
                            className={`w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-white border rounded-lg focus:outline-none transition-colors ${
                              errors.firstName
                                ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                                : "border-slate-200 focus:border-[#F9AE2A] focus:ring-1 focus:ring-[#F9AE2A]"
                            }`}
                          />
                        </div>
                        {errors.firstName && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.firstName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            required
                            placeholder="Last Name *"
                            value={formData.lastName}
                            onChange={(e) => handleLastNameChange(e.target.value)}
                            className={`w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-white border rounded-lg focus:outline-none transition-colors ${
                              errors.lastName
                                ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                                : "border-slate-200 focus:border-[#F9AE2A] focus:ring-1 focus:ring-[#F9AE2A]"
                            }`}
                          />
                        </div>
                        {errors.lastName && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.lastName}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Contact Number & Your Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                      <div>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="tel"
                            required
                            placeholder="Contact Number *"
                            value={formData.phone}
                            onChange={(e) => handlePhoneChange(e.target.value)}
                            className={`w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-white border rounded-lg focus:outline-none transition-colors ${
                              errors.phone
                                ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                                : "border-slate-200 focus:border-[#F9AE2A] focus:ring-1 focus:ring-[#F9AE2A]"
                            }`}
                          />
                        </div>
                        {errors.phone && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="email"
                            required
                            placeholder="Your Email *"
                            value={formData.email}
                            onChange={(e) => {
                              const val = e.target.value;
                              setFormData({ ...formData, email: val });
                              if (errors.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) {
                                setErrors((prev) => ({ ...prev, email: undefined }));
                              }
                            }}
                            className={`w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-white border rounded-lg focus:outline-none transition-colors ${
                              errors.email
                                ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                                : "border-slate-200 focus:border-[#F9AE2A] focus:ring-1 focus:ring-[#F9AE2A]"
                            }`}
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 3: Subject */}
                    <div>
                      <div className="relative">
                        <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          placeholder="Subject * (e.g., Home Construction, Commercial Complex, Interiors)"
                          value={formData.subject}
                          onChange={(e) => {
                            const val = e.target.value;
                            setFormData({ ...formData, subject: val });
                            if (errors.subject && val.trim()) {
                              setErrors((prev) => ({ ...prev, subject: undefined }));
                            }
                          }}
                          className={`w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-white border rounded-lg focus:outline-none transition-colors ${
                            errors.subject
                              ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                              : "border-slate-200 focus:border-[#F9AE2A] focus:ring-1 focus:ring-[#F9AE2A]"
                          }`}
                        />
                      </div>
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    {/* Row 4: Your Message */}
                    <div>
                      <div className="relative">
                        <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                        <textarea
                          rows={4}
                          required
                          minLength={10}
                          maxLength={500}
                          placeholder="Your Message * (Min 10, Max 500 characters)"
                          value={formData.message}
                          onChange={handleMessageChange}
                          className={`w-full pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-white border rounded-lg focus:outline-none transition-colors resize-none ${
                            errors.message
                              ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                              : "border-slate-200 focus:border-[#F9AE2A] focus:ring-1 focus:ring-[#F9AE2A]"
                          }`}
                        />
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        {errors.message ? (
                          <p className="flex items-center gap-1 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.message}</span>
                          </p>
                        ) : (
                          <span />
                        )}
                        <span className="text-[11px] text-slate-400">
                          {formData.message.length}/500
                        </span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#031A3E] hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs sm:text-sm rounded-lg shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer disabled:opacity-70"
                    >
                      <span>{submitting ? "Preparing Message..." : "Send Message"}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </motion.div>

              {/* Right Column: Dark Highlight Feature Card (5 Cols - Matching Reference Dark Card) */}
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75 }}
              >
                <div className="bg-[#031A3E] text-white rounded-3xl p-7 sm:p-9 shadow-2xl border border-[#F9AE2A]/20 text-center space-y-5 relative overflow-hidden">
                  {/* Top Subtle Ambient Glow */}
                  <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-56 h-56 bg-[#F9AE2A]/15 rounded-full blur-3xl pointer-events-none" />

                  {/* Icon Circle */}
                  <div className="w-12 h-12 mx-auto rounded-full bg-white/10 border border-[#F9AE2A]/40 flex items-center justify-center relative z-10">
                    <ShieldCheck className="w-5 h-5 text-[#F9AE2A]" />
                  </div>

                  {/* Title & Subtext */}
                  <div className="space-y-2 relative z-10">
                    <h3
                      className="text-xl sm:text-2xl font-extrabold text-white tracking-tight"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      We value your time and trust.
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm mx-auto">
                      Sashti Construction is committed to providing you with the best construction and design solutions across Salem.
                    </p>
                  </div>

                  {/* Inset Site Inspection Photograph */}
                  <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 shadow-lg mt-4 z-10 group">
                    <Image
                      src="/images/service-engineer-salem.jpg"
                      alt="Sashti Construction Civil Engineering Team"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            4. "OTHER WAYS TO CONNECT" 3-CARD SECTION (Warm Light Tint)
           ======================================================== */}
        <section className="py-16 sm:py-20 bg-slate-50 relative overflow-hidden border-y border-slate-200/70">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10 sm:mb-12"
            >
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-[#0a1931] tracking-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Other Ways To Connect
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {/* Card 1: Call Us */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-[#F9AE2A]/60 transition-all text-center flex flex-col items-center justify-center"
              >
                <div className="w-11 h-11 rounded-full bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <h3
                  className="text-sm font-bold text-[#0a1931] mb-1.5"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Call Us
                </h3>
                <a
                  href="tel:+918098030257"
                  className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#e09210] transition-colors block"
                >
                  +91 80980 30257
                </a>
              </motion.div>

              {/* Card 2: Email Us */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-[#F9AE2A]/60 transition-all text-center flex flex-col items-center justify-center"
              >
                <div className="w-11 h-11 rounded-full bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <h3
                  className="text-sm font-bold text-[#0a1931] mb-1.5"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Email Us
                </h3>
                <a
                  href="mailto:sashticonstruction4@gmail.com"
                  className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#e09210] transition-colors break-all"
                >
                  sashticonstruction4@gmail.com
                </a>
              </motion.div>

              {/* Card 3: Office Hours */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-[#F9AE2A]/60 transition-all text-center flex flex-col items-center justify-center"
              >
                <div className="w-11 h-11 rounded-full bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h3
                  className="text-sm font-bold text-[#0a1931] mb-1.5"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Office Hours
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  Mon – Sat: 9:00 AM – 7:30 PM
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Sunday: Appointment Site Visits
                </p>
                <p className="text-[11px] font-semibold text-[#0a1931] mt-2">
                  Seelanaickenpatty, Salem - 636201
                </p>
              </motion.div>
            </div>
          </div>
        </section>


        {/* ========================================================
            5. GOLDEN AMBER CTA BANNER: "LET'S BUILD SOMETHING EXTRAORDINARY TOGETHER"
               (Styled after the Warm Gradient Banner above the Footer)
           ======================================================== */}
        <section className="py-14 sm:py-20 bg-[#F9AE2A] text-slate-950 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              
              {/* Left Column: Title + CTA Button */}
              <motion.div
                className="lg:col-span-7 space-y-5"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
              >
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#031A3E]/80 block">
                  READY TO GET STARTED?
                </span>

                <h2
                  className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-[#031A3E] tracking-tight leading-[1.15]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Let's Build Something Extraordinary Together
                </h2>

                <p className="text-sm sm:text-base text-slate-900 font-medium max-w-lg">
                  Your dream property begins with a single conversation.
                </p>

                <div className="pt-2">
                  <button
                    onClick={scrollToQuestions}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#031A3E] hover:bg-slate-900 text-white font-bold text-xs sm:text-sm rounded-lg shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Get in Touch Today</span>
                    <ArrowRight className="w-4 h-4 text-[#F9AE2A]" />
                  </button>
                </div>
              </motion.div>

              {/* Right Column: 3 Highlights with Vertical Divider */}
              <motion.div
                className="lg:col-span-5 lg:border-l lg:border-[#031A3E]/20 lg:pl-10 space-y-5"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.1 }}
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#031A3E] text-[#F9AE2A] flex items-center justify-center shrink-0 shadow-sm">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h3
                      className="text-sm font-extrabold text-[#031A3E]"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      Expert Consultation
                    </h3>
                    <p className="text-xs text-slate-900/85 mt-0.5">
                      Free plot evaluation & structural guidance
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#031A3E] text-[#F9AE2A] flex items-center justify-center shrink-0 shadow-sm">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3
                      className="text-sm font-extrabold text-[#031A3E]"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      Personalized Solutions
                    </h3>
                    <p className="text-xs text-slate-900/85 mt-0.5">
                      Tailored residential, commercial & interior plans
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#031A3E] text-[#F9AE2A] flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3
                      className="text-sm font-extrabold text-[#031A3E]"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      Trusted Partnership
                    </h3>
                    <p className="text-xs text-slate-900/85 mt-0.5">
                      Contractors, architects & builders you can count on
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

      </main>

      {/* 7. Shared Footer */}
      <Footer onOpenConsultation={() => setConsultationOpen(true)} />

      {/* 8. Quick Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService="Residential Building Construction"
      />

    </div>
  );
}
