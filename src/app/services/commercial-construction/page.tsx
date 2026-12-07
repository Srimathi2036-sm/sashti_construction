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
  HardHat,
  ShieldCheck,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  Phone,
  MapPin,
  HelpCircle,
  ChevronDown,
  Sparkles,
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
import ServiceDetailRunnableCards from "@/components/ServiceDetailRunnableCards";

const commercialServicesCards = [
  {
    number: "01",
    title: "Office Construction in Salem",
    tag: "Workspaces & Corporate Hubs",
    icon: Briefcase,
    image: "/images/hero-commercial.jpg",
    paragraphs: [
      "Planning a new office for your company? Office construction requires thoughtful planning to accommodate employees, meetings, customer interactions and daily business operations.",
      "We discuss office layout requirements, workspaces, meeting rooms, reception areas, accessibility and functional design considerations based on your business needs.",
      "Whether you are planning a small office, corporate workspace or a commercial office building, we can discuss suitable construction solutions according to your project scope.",
    ],
    points: [
      "Workstations, meeting rooms & reception areas",
      "Employee comfort & accessibility planning",
      "Small offices to corporate buildings",
    ],
  },
  {
    number: "02",
    title: "Shop Construction in Salem",
    tag: "Retail Stores & Showrooms",
    icon: Store,
    image: "/images/service-commercial-modern.jpg",
    paragraphs: [
      "A well-planned shop should provide a comfortable shopping experience while supporting your business operations. Shop construction requirements may include customer areas, product display spaces, storage, counters, circulation and access.",
      "We help you discuss your shop layout, building requirements, available space and intended business use to explore suitable construction solutions.",
      "Whether you are opening a retail store, showroom or independent commercial shop, proper planning helps you make better use of your property.",
    ],
    points: [
      "Product display spaces & billing counters",
      "Smooth customer circulation & access",
      "Retail stores, showrooms & shops",
    ],
  },
  {
    number: "03",
    title: "Commercial Building Construction",
    tag: "Custom Business Properties",
    icon: Building2,
    image: "/images/hero-clarity-2.jpg",
    paragraphs: [
      "Commercial buildings can serve different purposes, including offices, retail spaces, business establishments and other commercial activities.",
      "Our commercial building construction approach considers your intended building use, property dimensions, layout requirements, project specifications and budget expectations. We help you discuss the construction scope and practical requirements before proceeding.",
    ],
    points: [
      "Tailored to intended business purpose",
      "Optimized property dimensions & scope",
      "Clear specifications & budget alignment",
    ],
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

const commercialConstructionProcess = [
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

const salemLocations = [
  "Hasthampatti",
  "Fairlands",
  "Alagapuram",
  "Suramangalam",
  "Meyyanur",
  "Omalur Road",
  "Ammapet",
  "Shevapet",
  "Kandhampatti",
  "Gorimedu",
  "Attur Bypass",
  "Seelanaickenpatti",
];

export default function CommercialConstructionPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      
      {/* 1. Global Navbar (Same as Homepage & Services Pages) */}
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        
        {/* ========================================================
            2. HERO CAROUSEL SECTION (Matching Homepage Hero UI)
           ======================================================== */}
        <PageHero
          eyebrow="COMMERCIAL CONSTRUCTION COMPANY IN SALEM"
          titlePrefix="Build a Commercial Space That"
          titleHighlight="Supports Your Business"
          description="Planning to construct an office, shop, showroom or commercial property in Salem? Practical commercial solutions built for business operations, accessibility, and lasting value."
          backgroundImage="/images/service-commercial-modern.jpg"
          imageAlt="Commercial Construction Company in Salem - Sashti Construction"
          slides={[
            { image: "/images/service-commercial-modern.jpg", title: "Modern Commercial Corporate Building Construction in Salem" },
            { image: "/images/hero-commercial.jpg", title: "Multi-Storey Business Towers & Commercial Complexes" },
            { image: "/images/hero-clarity-2.jpg", title: "Glass Facade Commercial Hubs & Retail Spaces" },
            { image: "/images/hero-new-2.jpg", title: "Turnkey Commercial Architecture & Office Execution" },
          ]}
          primaryCtaLabel="Explore Commercial Solutions"
          primaryTargetId="commercial-overview"
          secondaryCtaLabel="Request a Commercial Quotation"
          onSecondaryClick={() => setConsultationOpen(true)}
        />


        {/* ========================================================
            3. OVERVIEW SECTION: COMMERCIAL BUILDING CONSTRUCTION IN SALEM FOR YOUR BUSINESS REQUIREMENTS
           ======================================================== */}
        <section id="commercial-overview" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Detailed Commercial Overview */}
              <motion.div
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Briefcase className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Commercial Building Construction in Salem for Your Business Requirements</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Practical Spaces Built for Daily Operations & Growth
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    A commercial building should do more than look good. It needs to support daily operations, customer accessibility, employee comfort, efficient space utilisation and the future requirements of your business. Understanding these factors before construction begins helps you make better decisions about your property.
                  </p>
                  <p className="text-slate-600">
                    At Sashti Construction, we focus on understanding your commercial project requirements and discussing practical construction solutions to help you plan your building more effectively. Every business requires a different type of commercial space — an office may need workstations, meeting rooms and employee facilities, while a retail shop may require customer circulation, display areas, storage and convenient access.
                  </p>
                  <p className="text-slate-600">
                    Our <strong className="text-[#0a1931]">Commercial Building Construction in Salem</strong> services focus on understanding the intended use of your property, building layouts, available space, project specifications, functional requirements and finishing preferences. Whether you are starting a new business, expanding existing operations or investing in a commercial property, get in touch with our team.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => setConsultationOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0a1931] hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    <span>REQUEST A COMMERCIAL CONSTRUCTION QUOTATION</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-5 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors"
                  >
                    <span>All Services</span>
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Commercial Building Photography Stack */}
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
                      alt="Modern Commercial Building in Salem"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-0.5">
                        Commercial Infrastructure • Salem
                      </span>
                      <p className="text-sm sm:text-base font-bold">
                        Customer Accessibility, Efficient Circulation & Lasting Value
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/hero-commercial.jpg"
                        alt="Corporate Office Building"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/hero-clarity-2.jpg"
                        alt="Commercial Glass Facade Hub"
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


        {/* ========================================================
            4. OUR COMMERCIAL CONSTRUCTION SERVICES (3 Core Cards with Images)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <Layers className="w-4 h-4 text-[#f5a623]" />
                <span>Business-Focused Building Solutions</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Our Commercial Construction Services
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Dedicated construction solutions for offices, retail shops, showrooms, and multipurpose commercial complexes across Salem.
              </p>
            </motion.div>
          </div>

          <ServiceDetailRunnableCards
            items={commercialServicesCards}
            defaultCtaLabel="Enquire Now"
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>


        {/* ========================================================
            5. WHY CHOOSE SASHTI CONSTRUCTION FOR COMMERCIAL CONSTRUCTION? (Navy Showcase)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold text-xs uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F9AE2A]" />
                <span>Commercial Construction Company in Salem</span>
              </div>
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
              
              {/* 5 Detailed Pillars */}
              <div className="lg:col-span-7 space-y-4">
                {whyChooseCommercial.map((item, wIdx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={wIdx}
                      initial={{ opacity: 0, x: -35 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: wIdx * 0.07 }}
                      className="p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/60 hover:bg-white/10 transition-all flex items-start gap-4"
                    >
                      <div className="w-10 h-10 bg-amber-500/20 text-[#F9AE2A] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3
                          className="text-sm sm:text-base font-bold text-white mb-1"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Supporting Architectural Image */}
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
                    alt="Sashti Construction Commercial Architecture and Planning"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-5 bg-[#031A3E]/95 border border-[#F9AE2A]/35 backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#F9AE2A] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                          Architectural & Visualization Support
                        </span>
                        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                          Includes 2D commercial floor layouts & 3D exterior visualization to finalize your business property before site mobilization.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            6. COMMERCIAL BUILDING CONTRACTORS IN SALEM (Split Image Showcase)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Image */}
              <motion.div
                className="lg:col-span-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/service-engineer-salem.jpg"
                    alt="Commercial Building Contractors in Salem - Sashti Construction"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-0.5">
                      Organized Commercial Contracting
                    </span>
                    <p className="text-sm sm:text-base font-bold">
                      Dedicated On-Site Engineering & Specification Clarity in Salem
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right Copy */}
              <motion.div
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <HardHat className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Commercial Project Execution</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Commercial Building Contractors in Salem
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    If you are searching for <strong className="text-slate-900">Commercial Building Contractors in Salem</strong>, it is important to select a construction partner who understands your business requirements and the functional needs of your property.
                  </p>
                  <p>
                    At Sashti Construction, we discuss your building purpose, layout preferences, project specifications, construction requirements and budget expectations. Whether you are planning an office, shop, showroom or commercial building, we can help you explore suitable construction solutions.
                  </p>
                  <p>
                    Our focus is on understanding your project and discussing the important details before proceeding with the construction work.
                  </p>
                </div>

                <button
                  onClick={() => setConsultationOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0a1931] hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md cursor-pointer"
                >
                  <span>Discuss Your Commercial Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            7. OUR COMMERCIAL CONSTRUCTION PROCESS (5 Steps + Dual Images)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Workflow Heading & Dual Images */}
              <motion.div
                className="lg:col-span-5 space-y-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Compass className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>5-Stage Commercial Process</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Our Commercial Construction Process
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  From business requirement discussions and architectural visualization to structured execution and finishing review.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-architectural.jpg"
                      alt="Commercial Building Floor Plan"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-elevation.jpg"
                      alt="3D Commercial Exterior Elevation"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Right Column: 5 Animated Process Steps */}
              <div className="lg:col-span-7 space-y-4">
                {commercialConstructionProcess.map((item, sIdx) => {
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
                      <div className="flex flex-col items-center shrink-0">
                        <div className="w-11 h-11 bg-[#031A3E] group-hover:bg-[#F9AE2A] text-[#F9AE2A] group-hover:text-slate-950 flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 mt-1.5 tracking-widest">
                          STEP {item.step}
                        </span>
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


        {/* ========================================================
            8. COMMERCIAL CONSTRUCTION SERVICES IN SALEM FOR DIFFERENT BUSINESSES
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: 8 Commercial Business Property Types Checklist */}
              <motion.div
                className="lg:col-span-7 space-y-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Commercial Property Types</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Commercial Construction Services in Salem for Different Businesses
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Our Commercial Construction Services in Salem cater to various commercial property requirements, including:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {commercialPropertyTypes.map((bizType, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="flex items-start gap-3 p-4 bg-slate-50 border border-slate-200/90 hover:border-amber-400 transition-colors shadow-xs"
                    >
                      <div className="w-5 h-5 bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-[#0a1931] leading-snug">
                        {bizType}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                  Whether you are constructing a commercial property for your own business or developing a building for rental or investment purposes, we can discuss the construction requirements according to your project.
                </p>
              </motion.div>

              {/* Right Column: Commercial Showcase Photo */}
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/hero-commercial.jpg"
                    alt="Commercial Property Investment and Business Complexes in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 bg-[#031A3E]/95 border border-white/15 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                      Business & Investment Builds
                    </span>
                    <p className="text-sm font-bold">
                      Offices, Retail Showrooms & Multi-Unit Commercial Complexes
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            9. FREQUENTLY ASKED QUESTIONS (7 Commercial FAQs + Salem Coverage)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <HelpCircle className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Commercial Construction FAQs</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Answers to common questions about commercial construction cost, timelines, office & showroom builds, and planning services in Salem.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              
              {/* Left Sticky Column: Photo + Salem Zones */}
              <motion.div
                className="lg:col-span-5 lg:sticky lg:top-28 space-y-6"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/service-construction.jpg"
                    alt="Commercial Construction Site Inspection in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block">
                      Commercial Plot Evaluation
                    </span>
                    <p className="text-sm font-bold">On-Site Assessment Across Salem Commercial Zones</p>
                  </div>
                </div>

                {/* Salem Zones Card */}
                <div className="p-5 bg-white border border-slate-200 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0a1931] mb-3 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#e09210]" />
                    <span>Commercial Zones Covered in Salem</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {salemLocations.map((loc) => (
                      <span
                        key={loc}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right Column: 7 Interactive Accordion Questions */}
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
                          : "border-slate-200 bg-white hover:border-amber-300"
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
                            {faq.number}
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


        {/* ========================================================
            10. FINAL CTA SECTION: BUILD YOUR COMMERCIAL PROPERTY WITH SASHTI CONSTRUCTION
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#F9AE2A] text-[#031A3E] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#031A3E]/10 border border-[#031A3E]/25 text-[#031A3E] font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#031A3E]" />
              <span>Commercial Development in Salem</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl font-black text-[#031A3E] tracking-tight leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Build Your Commercial Property with Sashti Construction
            </h2>

            <div className="space-y-3 text-base sm:text-lg text-slate-950 font-medium max-w-2xl mx-auto leading-relaxed">
              <p>
                Planning to construct an office, shop, showroom or commercial building? Your business deserves a property planned around its functional requirements, available space and future needs.
              </p>
              <p className="text-slate-900 font-normal text-sm sm:text-base">
                Sashti Construction is ready to discuss your commercial building plans, design preferences, project scope and budget expectations. If you are searching for a Commercial Construction Company in Salem, connect with our team to discuss your project and explore suitable construction solutions. Let&apos;s plan a commercial space that works for your business.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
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

      {/* 11. Shared Footer */}
      <Footer onOpenConsultation={() => setConsultationOpen(true)} />

      {/* 12. Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService="Commercial Building Construction"
      />

    </div>
  );
}
