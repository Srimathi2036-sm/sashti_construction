"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Briefcase,
  Store,
  ShieldCheck,
  Check,
  Compass,
  Phone,
  ChevronDown,
  ClipboardList,
  DraftingCompass,
  Hammer,
  CheckSquare,
  Ruler,
  MessageSquare,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import ServiceDetailRunnableCards, { DetailRunnableCardItem } from "@/components/ServiceDetailRunnableCards";

const commercialServicesCards: DetailRunnableCardItem[] = [
  {
    number: "01",
    title: "Office Construction in Salem",
    icon: Briefcase,
    image: "/images/hero-commercial.jpg",
    paragraphs: [
      "Planning a new office for your company? Office construction requires thoughtful planning to accommodate employees, meetings, customer interactions and daily business operations.",
      "We discuss office layout requirements, workspaces, meeting rooms, reception areas, accessibility and functional design considerations based on your business needs.",
      "Whether you are planning a small office, corporate workspace or a commercial office building, we can discuss suitable construction solutions according to your project scope.",
    ],
    points: [],
  },
  {
    number: "02",
    title: "Shop Construction in Salem",
    icon: Store,
    image: "/images/service-commercial-modern.jpg",
    paragraphs: [
      "A well-planned shop should provide a comfortable shopping experience while supporting your business operations. Shop construction requirements may include customer areas, product display spaces, storage, counters, circulation and access.",
      "We help you discuss your shop layout, building requirements, available space and intended business use to explore suitable construction solutions.",
      "Whether you are opening a retail store, showroom or independent commercial shop, proper planning helps you make better use of your property.",
    ],
    points: [],
  },
  {
    number: "03",
    title: "Commercial Building Construction",
    icon: Building2,
    image: "/images/hero-clarity-2.jpg",
    paragraphs: [
      "Commercial buildings can serve different purposes, including offices, retail spaces, business establishments and other commercial activities.",
      "Our commercial building construction approach considers your intended building use, property dimensions, layout requirements, project specifications and budget expectations. We help you discuss the construction scope and practical requirements before proceeding.",
    ],
    points: [],
  },
];

const whyChooseCommercial = [
  {
    title: "Construction Based on Business Requirements",
    description:
      "We understand that different businesses require different layouts and facilities. We discuss your business purpose, property dimensions, space requirements and project expectations to explore suitable construction solutions.",
    icon: Briefcase,
  },
  {
    title: "Functional Space Planning",
    description:
      "Efficient space utilisation can support daily business operations. We consider layouts, accessibility, circulation, functional areas and practical requirements while discussing your commercial building.",
    icon: Ruler,
  },
  {
    title: "Project Specifications and Material Considerations",
    description:
      "Construction specifications, materials, finishing preferences and project scope influence the overall building and budget. We discuss these aspects according to your requirements to support informed decisions.",
    icon: ShieldCheck,
  },
  {
    title: "Design and Planning Support",
    description:
      "Our architectural planning, 2D planning and 3D planning services help you review layouts and visualise your proposed commercial building before construction decisions.",
    icon: DraftingCompass,
  },
  {
    title: "Clear Communication",
    description:
      "We believe customers should understand the project scope, requirements and specifications. We focus on discussing expectations and construction details to support better coordination throughout the project.",
    icon: MessageSquare,
  },
];

const commercialProcess = [
  {
    step: "01",
    title: "1. Business and Project Requirement Discussion",
    description:
      "We understand your business purpose, proposed building type, property location, plot dimensions, budget expectations and functional requirements.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "2. Layout and Planning",
    description:
      "We discuss suitable building layouts based on your property, intended business use, accessibility, space requirements and functional areas.",
    icon: Compass,
  },
  {
    step: "03",
    title: "3. Design and Construction Specifications",
    description:
      "Architectural planning, 2D plans, 3D visualisation, material specifications, finishing requirements and project scope can be discussed according to your commercial building needs.",
    icon: DraftingCompass,
  },
  {
    step: "04",
    title: "4. Construction Execution",
    description:
      "Construction work is carried out according to the agreed scope and specifications, with attention to coordination, workmanship and project requirements.",
    icon: Hammer,
  },
  {
    step: "05",
    title: "5. Finishing and Review",
    description:
      "The finishing requirements are reviewed according to the agreed specifications to help ensure the completed building aligns with the planned project scope.",
    icon: CheckSquare,
  },
];

const commercialPropertyTypes = [
  "Office buildings",
  "Corporate offices",
  "Retail shops",
  "Showrooms",
  "Business establishments",
  "Commercial complexes",
  "New commercial buildings",
  "Commercial properties planned for investment",
];

const commercialFaqs = [
  {
    number: "01",
    question: "What is the cost of commercial building construction in Salem?",
    answer:
      "The cost depends on the building area, structural requirements, design, materials, finishing specifications, building purpose and project scope. Contact Sashti Construction with your property details to discuss a project-specific estimate.",
  },
  {
    number: "02",
    question: "How long does commercial construction take?",
    answer:
      "The construction timeline depends on building size, design complexity, approvals, material availability, weather conditions and project scope. The expected timeline can be discussed after reviewing your requirements.",
  },
  {
    number: "03",
    question: "Do you provide office construction services?",
    answer:
      "Yes. You can enquire about office construction requirements, including workspaces, meeting rooms, reception areas and other functional spaces according to your business needs.",
  },
  {
    number: "04",
    question: "Do you construct shops and showrooms?",
    answer:
      "Yes. We discuss shop and showroom construction requirements based on your property dimensions, intended business, layout preferences, display areas and functional requirements.",
  },
  {
    number: "05",
    question: "Can I customize my commercial building design?",
    answer:
      "Your commercial building design can be discussed according to your business purpose, property dimensions, layout requirements and preferences. Architectural planning and 2D and 3D planning services can also help you review your proposed design.",
  },
  {
    number: "06",
    question: "Do you provide commercial building planning services?",
    answer:
      "Yes. We offer architectural planning, 2D planning, 3D planning and other design-related services that can be discussed according to your commercial construction project.",
  },
  {
    number: "07",
    question: "How can I request a commercial construction quotation?",
    answer:
      "Share your name, contact number, property location, plot dimensions, proposed building type, business purpose and construction requirements through our enquiry form. Our team can discuss your project and the next steps.",
  },
];

export default function CommercialConstructionPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Build a Commercial Space That Supports Your Business"
          titlePrefix="Commercial Construction"
          titleHighlight="Company in Salem"
          description="Planning to construct an office, shop, showroom or commercial property in Salem? Sashti Construction is a Commercial Construction Company in Salem providing construction solutions for business owners, investors and property developers. We help you plan commercial buildings based on your business requirements, available space, design preferences, budget and intended use."
          backgroundImage="/images/service-commercial-modern.jpg"
          imageAlt="Commercial Construction Company in Salem - Sashti Construction"
          slides={[
            { image: "/images/service-commercial-modern.jpg", title: "Commercial Construction Company in Salem" },
            { image: "/images/hero-commercial.jpg", title: "Office Construction in Salem" },
            { image: "/images/hero-clarity-2.jpg", title: "Shop Construction in Salem" },
            { image: "/images/hero-new-2.jpg", title: "Commercial Building Construction" },
          ]}
        />

        {/* Overview & Quotation CTA */}
        <section id="commercial-overview" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Build a Commercial Space That Supports Your Business
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    A commercial building should do more than look good. It needs to support daily operations, customer accessibility, employee comfort, efficient space utilisation and the future requirements of your business. Understanding these factors before construction begins helps you make better decisions about your property.
                  </p>
                  <p className="text-slate-600">
                    At Sashti Construction, we focus on understanding your commercial project requirements and discussing practical construction solutions to help you plan your building more effectively.
                  </p>
                  <p className="text-slate-600">
                    Whether you are starting a new business, expanding your existing operations or investing in a commercial property, let&apos;s discuss your construction requirements.
                  </p>
                  <p className="text-base font-bold text-[#0a1931] pt-1">
                    Planning a commercial building in Salem? Get in touch with our team.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setConsultationOpen(true)}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#F9AE2A] hover:bg-[#e09210] text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>REQUEST A COMMERCIAL CONSTRUCTION QUOTATION</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </motion.div>

              <motion.div
                className="lg:col-span-6"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="grid grid-cols-1 gap-5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-commercial-modern.jpg"
                      alt="Commercial Construction Company in Salem"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/hero-commercial.jpg"
                        alt="Office Construction in Salem"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/hero-clarity-2.jpg"
                        alt="Shop Construction in Salem"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Commercial Building Construction in Salem for Your Business Requirements */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/hero-new-2.jpg"
                    alt="Commercial Building Construction in Salem for Your Business Requirements"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              <motion.div
                className="lg:col-span-7 space-y-5"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Commercial Building Construction in Salem for Your Business Requirements
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    Every business requires a different type of commercial space. An office may need workstations, meeting rooms and employee facilities, while a retail shop may require customer circulation, display areas, storage and convenient access.
                  </p>
                  <p>
                    Our Commercial Building Construction in Salem services focus on understanding the intended use of your property and discussing suitable construction solutions. We consider building layouts, available space, project specifications, functional requirements and finishing preferences to help plan your commercial property.
                  </p>
                  <p>
                    Whether you are constructing a new building or developing a property for business purposes, our team can discuss your project requirements and help you explore suitable options.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Commercial Construction Services */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
            >
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Our Commercial Construction Services
              </h2>
            </motion.div>
          </div>

          <ServiceDetailRunnableCards
            items={commercialServicesCards}
            showCtaButton={false}
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>

        {/* Why Choose Sashti Construction for Commercial Construction? */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Why Choose Sashti Construction for Commercial Construction?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Choosing the right Commercial Construction Company in Salem is an important decision for your business and property investment. A well-planned construction project should consider your operational requirements, budget, building functionality and future needs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseCommercial.map((reason, rIdx) => {
                  const Icon = reason.icon;
                  return (
                    <motion.div
                      key={rIdx}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: rIdx * 0.07 }}
                      className={`p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/60 hover:bg-white/10 transition-all ${
                        rIdx === whyChooseCommercial.length - 1 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="w-9 h-9 bg-amber-500/20 text-[#F9AE2A] flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3
                        className="text-sm sm:text-base font-bold text-white mb-1.5"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {reason.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {reason.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden border-2 border-white/15 shadow-2xl bg-slate-900 group">
                  <Image
                    src="/images/hero-new-2.jpg"
                    alt="Sashti Construction Commercial Building Construction"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Commercial Building Contractors in Salem */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/service-engineer-salem.jpg"
                    alt="Commercial Building Contractors in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              <motion.div
                className="lg:col-span-7 space-y-5"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Commercial Building Contractors in Salem
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    If you are searching for Commercial Building Contractors in Salem, it is important to select a construction partner who understands your business requirements and the functional needs of your property.
                  </p>
                  <p>
                    At Sashti Construction, we discuss your building purpose, layout preferences, project specifications, construction requirements and budget expectations. Whether you are planning an office, shop, showroom or commercial building, we can help you explore suitable construction solutions.
                  </p>
                  <p>
                    Our focus is on understanding your project and discussing the important details before proceeding with the construction work.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Commercial Construction Process */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <motion.div
                className="lg:col-span-5 lg:sticky lg:top-28 space-y-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Our Commercial Construction Process
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-architectural.jpg"
                      alt="Commercial Layout and Planning"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-elevation.jpg"
                      alt="Commercial Design and Construction Specifications"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>

              <div className="lg:col-span-7 space-y-4">
                {commercialProcess.map((item, sIdx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.55, delay: sIdx * 0.08 }}
                      className="p-5 sm:p-6 bg-white border border-slate-200/90 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all flex items-start gap-4 group"
                    >
                      <div className="w-11 h-11 bg-[#031A3E] group-hover:bg-[#F9AE2A] text-[#F9AE2A] group-hover:text-slate-950 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3
                          className="text-base sm:text-lg font-bold text-[#0a1931] group-hover:text-[#e09210] transition-colors mb-1"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Commercial Construction Services in Salem for Different Businesses */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                className="lg:col-span-7 space-y-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Commercial Construction Services in Salem for Different Businesses
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Our Commercial Construction Services in Salem cater to various commercial property requirements, including:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {commercialPropertyTypes.map((type, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3.5 bg-slate-50 border border-slate-200/90 hover:border-amber-400 transition-colors"
                    >
                      <div className="w-5 h-5 bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                        {type}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                  Whether you are constructing a commercial property for your own business or developing a building for rental or investment purposes, we can discuss the construction requirements according to your project.
                </p>
              </motion.div>

              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/hero-commercial.jpg"
                    alt="Commercial Construction Services in Salem for Different Businesses"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Frequently Asked Questions
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <motion.div
                className="lg:col-span-5 lg:sticky lg:top-28"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/service-construction.jpg"
                    alt="Commercial Construction in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              <div className="lg:col-span-7 space-y-3.5">
                {commercialFaqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <motion.div
                      key={faq.number}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.45, delay: idx * 0.05 }}
                      className={`border transition-all duration-300 shadow-xs ${
                        isOpen
                          ? "border-amber-400 bg-white ring-1 ring-amber-400/40 shadow-md"
                          : "border-slate-200 bg-white/80 hover:border-amber-300"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left px-5 sm:px-6 py-4 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`text-xs font-black px-2.5 py-1 transition-colors shrink-0 ${
                              isOpen ? "bg-[#f5a623] text-slate-950" : "bg-slate-200 text-slate-700"
                            }`}
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                          >
                            {idx + 1}
                          </span>
                          <span
                            className="text-sm sm:text-base font-bold text-[#0a1931]"
                            style={{ fontFamily: "'Outfit', sans-serif" }}
                          >
                            {faq.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#e09210]" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-5 pt-1 pl-14 sm:pl-16 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {faq.answer}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 sm:py-24 bg-[#F9AE2A] text-[#031A3E] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-5">
            <h2
              className="text-3xl sm:text-5xl font-black text-[#031A3E] tracking-tight leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Build Your Commercial Property with Sashti Construction
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-slate-950 font-medium max-w-3xl mx-auto leading-relaxed">
              <p>
                Planning to construct an office, shop, showroom or commercial building? Your business deserves a property planned around its functional requirements, available space and future needs.
              </p>
              <p>
                Sashti Construction is ready to discuss your commercial building plans, design preferences, project scope and budget expectations.
              </p>
              <p>
                If you are searching for a Commercial Construction Company in Salem, connect with our team to discuss your project and explore suitable construction solutions.
              </p>
              <p className="font-bold text-[#031A3E]">
                Let&apos;s plan a commercial space that works for your business.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact-us/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>REQUEST YOUR COMMERCIAL CONSTRUCTION QUOTATION</span>
                <ArrowRight className="w-4 h-4 text-[#F9AE2A] shrink-0" />
              </Link>

              <a
                href="tel:+918098030257"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-4 bg-white/85 hover:bg-white text-[#031A3E] font-bold text-xs sm:text-[13px] uppercase tracking-wider border border-[#031A3E]/25 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#031A3E] shrink-0" />
                <span>CALL SASHTI CONSTRUCTION TODAY</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenConsultation={() => setConsultationOpen(true)} />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService="Commercial Building Construction"
      />
    </div>
  );
}
