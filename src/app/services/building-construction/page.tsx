"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Home,
  Briefcase,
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
  Users,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import ServiceDetailRunnableCards from "@/components/ServiceDetailRunnableCards";

const buildingCapabilities = [
  {
    number: "01",
    title: "Independent Houses & Villas",
    tag: "Residential Buildings",
    icon: Home,
    image: "/images/realestate-villa.jpg",
    description:
      "Complete building construction for residential plots, independent family homes, duplex residences, and modern luxury villas tailored to family lifestyles and room arrangements.",
    points: [
      "Custom floor plans & Vastu layouts",
      "Cross-ventilation & natural daylight",
      "Moisture & anti-termite treatment",
    ],
  },
  {
    number: "02",
    title: "Commercial Complexes & Offices",
    tag: "Commercial Buildings",
    icon: Briefcase,
    image: "/images/hero-commercial.jpg",
    description:
      "Durable commercial building construction designed for offices, retail showrooms, shops, and business properties requiring practical accessibility and strong structural load capacity.",
    points: [
      "Purpose-driven space utilization",
      "Heavy-load RCC structural frames",
      "Customer-friendly layout circulation",
    ],
  },
  {
    number: "03",
    title: "Turnkey Plot-to-Handover Execution",
    tag: "New Plot Construction",
    icon: Building2,
    image: "/images/service-villa-luxury.jpg",
    description:
      "Whether constructing on an empty new plot or planning a building for future expansion, we manage layout planning, structural execution, MEP plumbing/electrical, and exterior finishing.",
    points: [
      "End-to-end civil & finishing coordination",
      "Material selection transparency",
      "Milestone-wise stage supervision",
    ],
  },
  {
    number: "04",
    title: "Structural Engineering & Site Works",
    tag: "Contracting & Stability",
    icon: HardHat,
    image: "/images/service-engineer-salem.jpg",
    description:
      "Strict attention to project specifications, foundation footing suited to local Salem soil conditions, steel reinforcement accuracy, concrete curing schedules, and workmanship verification.",
    points: [
      "Soil & foundation footing engineering",
      "Mill-tested TMT steel & 53-grade cement",
      "Dedicated on-site civil supervision",
    ],
  },
];

const specificationPillars = [
  {
    title: "Project Specifications & Scope Clarity",
    description:
      "Detailed alignment on built-up area, elevation design, foundation depth, and agreed work scope before excavation begins.",
    icon: ClipboardList,
  },
  {
    title: "Structural Requirements & Safety",
    description:
      "Earthquake-resistant RCC column, beam, and slab reinforcement engineered for multi-storey stability and long-term durability.",
    icon: ShieldCheck,
  },
  {
    title: "Optimal Space Utilization",
    description:
      "Smart room dimensions, natural light wells, cross-ventilation corridors, and practical furniture clearances across every floor.",
    icon: Ruler,
  },
  {
    title: "Quality Materials & Finishing Preferences",
    description:
      "Branded 53-grade certified cement, Fe-500D/550D TMT steel bars, cured brickwork, waterproofing, and preferred exterior finishes.",
    icon: Layers,
  },
];

const approachSteps = [
  {
    step: "01",
    title: "Understanding Your Requirements",
    description:
      "We begin by understanding your project goals, plot dimensions, budget expectations, design preferences, and intended building use.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Planning Your Project",
    description:
      "We discuss suitable floor layouts, structural specifications, Vastu principles, and the complete construction scope required for your plot.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Design and Coordination",
    description:
      "Architectural planning, 2D floor drawings, 3D elevation previews, and structural reinforcement details are finalized before site mobilization.",
    icon: DraftingCompass,
  },
  {
    step: "04",
    title: "Construction and Execution",
    description:
      "Excavation, foundation, RCC framing, masonry, electrical/plumbing rough-ins, and plastering are executed with daily engineering supervision.",
    icon: Hammer,
  },
  {
    step: "05",
    title: "Review and Finishing",
    description:
      "Flooring, waterproofing, painting, fixtures, and finishing preferences are inspected against agreed specifications prior to handover.",
    icon: CheckSquare,
  },
];

const whyChooseReasons = [
  {
    title: "Complete Construction & Design Under One Roof",
    description:
      "Seamless coordination between architectural plans, 2D/3D elevations, Vastu planning, interiors, and civil construction execution.",
    icon: Layers,
  },
  {
    title: "Customer-Focused Solutions",
    description:
      "Every building plan and material specification is discussed according to your property dimensions, lifestyle, and budget.",
    icon: Users,
  },
  {
    title: "Functional & Vastu-Ready Layouts",
    description:
      "Thoughtful layout utilization ensuring natural airflow, sunlight, accessibility, and Vastu alignment.",
    icon: Compass,
  },
  {
    title: "Clear Communication",
    description:
      "Transparent project discussions, milestone updates, and straightforward answers at every construction stage.",
    icon: MessageSquare,
  },
  {
    title: "Residential & Commercial Expertise",
    description:
      "Proven experience executing independent homes, luxury villas, retail showrooms, offices, and commercial buildings across Salem.",
    icon: Building2,
  },
  {
    title: "Strict Workmanship & Material Standards",
    description:
      "Focus on proper concrete curing cycles, structural alignment, waterproofing, and reliable building materials.",
    icon: ShieldCheck,
  },
];

const buildingFaqs = [
  {
    number: "01",
    question: "What does Sashti Construction's building construction service include?",
    answer:
      "Our building construction service covers residential and commercial construction from site marking, soil/foundation engineering, RCC framing, and masonry to plumbing, electrical work, flooring, painting, and final finishing.",
  },
  {
    number: "02",
    question: "Do you handle both residential houses and commercial buildings?",
    answer:
      "Yes. We construct independent homes, duplex houses, and villas as well as commercial offices, shops, showrooms, and multi-storey business properties across Salem.",
  },
  {
    number: "03",
    question: "Can I get architectural planning, 2D/3D elevation, and construction together?",
    answer:
      "Yes. Because we offer architectural planning, 2D floor plans, 3D elevation previews, Vastu planning, and interior designing under one roof, your design and construction stay fully aligned.",
  },
  {
    number: "04",
    question: "How are materials and construction quality managed?",
    answer:
      "We focus on IS-grade construction materials, proper concrete mixing ratios, steel reinforcement checks, and continuous water curing schedules supervised by our civil team.",
  },
  {
    number: "05",
    question: "Can Vastu planning be included before starting building construction?",
    answer:
      "Absolutely. During the planning stage, we discuss entrance orientation, kitchen placement, bedrooms, and room arrangements according to your plot dimensions and Vastu preferences.",
  },
  {
    number: "06",
    question: "How do I request a building construction quotation in Salem?",
    answer:
      "Click 'Enquire About Building Construction' or call +91 80980 30257 with your plot size, location in Salem, and building requirements. Our team will schedule a site discussion and share clear next steps.",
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

export default function BuildingConstructionPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      
      {/* 1. Navbar (Same as Homepage & Services Main Page) */}
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        
        {/* ========================================================
            2. HERO CAROUSEL SECTION (Matching Homepage Hero UI)
           ======================================================== */}
        <PageHero
          eyebrow="BUILDING CONSTRUCTION IN SALEM • COMPLETE CIVIL SOLUTIONS"
          titlePrefix="End-to-End"
          titleHighlight="Building Construction"
          description="Planning to build a new property? Our building construction services cover residential and commercial buildings — considering structural requirements, space utilization, quality materials, and finishing preferences."
          backgroundImage="/images/service-construction.jpg"
          imageAlt="Building Construction Services in Salem - Sashti Construction"
          slides={[
            { image: "/images/service-construction.jpg", title: "Structural Concrete Framing & Civil Building Construction in Salem" },
            { image: "/images/hero-new-1.jpg", title: "Turnkey Modern Residential Building Construction in Salem" },
            { image: "/images/service-commercial-modern.jpg", title: "Commercial Office & Multi-Storey Building Construction" },
            { image: "/images/hero-new-2.jpg", title: "Architectural Engineering & Complete Plot Development" },
          ]}
          primaryCtaLabel="Explore Construction Scope"
          primaryTargetId="construction-scope"
          secondaryCtaLabel="Get a Free Consultation"
          onSecondaryClick={() => setConsultationOpen(true)}
        />


        {/* ========================================================
            3. OVERVIEW SECTION: PLANNING TO BUILD A NEW PROPERTY?
           ======================================================== */}
        <section id="construction-scope" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Detailed Scope Copy */}
              <motion.div
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Overview • Building Construction</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Practical Building Execution From Empty Plot to Handover
                </h2>

                <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    Planning to build a new property? Our building construction services cover construction requirements for residential and commercial buildings. We consider project specifications, structural requirements, space utilization, materials and finishing preferences to help develop buildings suited to your requirements.
                  </p>
                  <p className="text-slate-600">
                    Whether you are constructing a new plot or planning a building for future use, we can discuss your project requirements and suitable construction solutions. Every construction project begins with understanding your goals, available space, budget, design preferences, and intended purpose.
                  </p>
                  <p className="text-slate-600">
                    We focus on practical planning, functionality, structural safety, and clear communication to make your construction journey in Salem organized from day one.
                  </p>
                </div>

                {/* Key Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    "Residential & Commercial Buildings",
                    "IS-Standard Steel & 53-Grade Cement",
                    "Optimal Plot & Space Utilization",
                    "Organized Project Supervision",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 p-3 bg-slate-50 border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-800">
                      <div className="w-5 h-5 bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex justify-center">
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0a1931] hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md"
                  >
                    <span>All Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Architectural Execution Photo */}
              <motion.div
                className="lg:col-span-6"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/hero-residential.jpg"
                    alt="Residential and Commercial Building Construction in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 bg-[#031A3E]/95 border border-white/15 backdrop-blur-md text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                      Registered Civil Contractors • Salem
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      Structural Strength, Quality Curing & Custom Architectural Finishes
                    </h4>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            4. CORE BUILDING CONSTRUCTION CATEGORIES (4 Visual Image Cards)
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
                <span>What We Build</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Comprehensive Building Types & Site Execution
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                From independent homes and luxury villas to offices, retail hubs, and complete contractor execution tailored to your plot specifications.
              </p>
            </motion.div>
          </div>

          <ServiceDetailRunnableCards
            items={buildingCapabilities}
            defaultCtaLabel="Discuss This Building Type"
            showCtaButton={false}
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>


        {/* ========================================================
            5. PROJECT SPECIFICATIONS, MATERIALS & QUALITY STANDARDS
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Image */}
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/hero-new-3.jpg"
                    alt="High Quality Construction Materials and Architectural Standards"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 bg-[#031A3E]/95 border border-white/15 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                      Structural Integrity
                    </span>
                    <p className="text-sm font-bold">
                      Built for Lasting Durability, Safety & Aesthetic Value
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: 4 Key Specification Pillars */}
              <motion.div
                className="lg:col-span-7 space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Engineering & Workmanship</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Focused on Specifications, Structural Strength & Materials
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Construction requires coordination, planning, and strict attention to project specifications. Every decision from foundation footing and steel framing to finishing preferences is carefully discussed so your property stands strong for decades.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {specificationPillars.map((pillar, idx) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={idx}
                        className="p-5 bg-slate-50 border border-slate-200/90 hover:border-amber-400 transition-all shadow-xs"
                      >
                        <div className="w-9 h-9 bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-3">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3
                          className="text-sm sm:text-base font-bold text-[#0a1931] mb-1.5"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            6. OUR 5-STEP BUILDING CONSTRUCTION APPROACH (With Images)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Workflow Heading & Dual Image */}
              <motion.div
                className="lg:col-span-5 space-y-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Compass className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Step-by-Step Execution</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Our Approach to Building Construction
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We believe every construction project deserves clear planning and step-by-step communication so you stay informed at each phase of construction.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-architectural.jpg"
                      alt="Architectural Blueprint Planning"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-elevation.jpg"
                      alt="2D and 3D Exterior Elevation Design"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Right Column: 5 Animated Steps */}
              <div className="lg:col-span-7 space-y-4">
                {approachSteps.map((item, sIdx) => {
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
            7. WHY CHOOSE SASHTI CONSTRUCTION FOR BUILDING CONSTRUCTION?
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold text-xs uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F9AE2A]" />
                <span>Why Choose Sashti Construction?</span>
              </div>
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Reliable Building Construction Partner in Salem
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Whether building on a new residential plot or developing a commercial facility, we ensure clarity, workmanship, and practical solutions at every stage.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* 6 Feature Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseReasons.map((reason, rIdx) => {
                  const Icon = reason.icon;
                  return (
                    <motion.div
                      key={rIdx}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: rIdx * 0.07 }}
                      className="p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/60 hover:bg-white/10 transition-all"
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
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {reason.description}
                      </p>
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
                    src="/images/service-interior-modular.jpg"
                    alt="Interior and Exterior Building Execution by Sashti Construction"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-5 bg-[#031A3E]/95 border border-[#F9AE2A]/35 backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#F9AE2A] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                        Complete coordination from soil footing and RCC framing to finished interiors and elevation aesthetics.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            8. SALEM SERVICE COVERAGE & BUILDING CONSTRUCTION FAQs
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <HelpCircle className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Building Construction FAQs & Salem Zones</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Answers to common questions about residential and commercial building construction in Salem.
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
                    alt="Sashti Construction Civil Site Execution in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block">
                      Salem City & Suburbs
                    </span>
                    <p className="text-sm font-bold">On-Site Plot Inspection Available</p>
                  </div>
                </div>

                {/* Salem Zones Card */}
                <div className="p-5 bg-slate-50 border border-slate-200">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0a1931] mb-3 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#e09210]" />
                    <span>Construction Locations Served in Salem</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {salemLocations.map((loc) => (
                      <span
                        key={loc}
                        className="px-2.5 py-1 bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Interactive Accordion */}
              <div className="lg:col-span-7 space-y-3.5">
                {buildingFaqs.map((faq, idx) => {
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
                          : "border-slate-200 bg-slate-50/50 hover:border-amber-300"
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
            9. FINAL CTA SECTION
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#F9AE2A] text-[#031A3E] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#031A3E]/10 border border-[#031A3E]/25 text-[#031A3E] font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#031A3E]" />
              <span>Start Building With Confidence</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl font-black text-[#031A3E] tracking-tight leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Let&apos;s Discuss Your Building Construction Project
            </h2>

            <p className="text-base sm:text-lg text-slate-950 font-medium max-w-2xl mx-auto leading-relaxed">
              Whether you are constructing a new plot or planning a residential or commercial building in Salem, Sashti Construction is ready to discuss your specifications and project timeline.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>ENQUIRE ABOUT BUILDING CONSTRUCTION</span>
                <ArrowRight className="w-4 h-4 text-[#F9AE2A] shrink-0" />
              </Link>

              <a
                href="tel:+918098030257"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-4 bg-white/85 hover:bg-white text-[#031A3E] font-bold text-xs sm:text-[13px] uppercase tracking-wider border border-[#031A3E]/25 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#031A3E] shrink-0" />
                <span>CALL +91 80980 30257</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* 10. Shared Footer */}
      <Footer onOpenConsultation={() => setConsultationOpen(true)} />

      {/* 11. Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService="Building Construction"
      />

    </div>
  );
}
