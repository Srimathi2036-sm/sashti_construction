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
  ShieldCheck,
  Compass,
  Layers,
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

const buildingRequirementsCards: DetailRunnableCardItem[] = [
  {
    number: "01",
    title: "Residential Building Construction",
    icon: Home,
    image: "/images/realestate-villa.jpg",
    paragraphs: [
      "Building your own home is an important milestone. We support residential construction requirements for independent houses, villas and family homes.",
      "From room arrangements and living spaces to ventilation, natural lighting and practical layouts, we consider the aspects that contribute to a comfortable home. Your requirements, lifestyle and budget expectations help guide the construction discussions.",
    ],
    points: [],
  },
  {
    number: "02",
    title: "Commercial Building Construction",
    icon: Briefcase,
    image: "/images/hero-commercial.jpg",
    paragraphs: [
      "Planning an office, shop or commercial property? Commercial buildings require layouts that support business activities, functionality and accessibility.",
      "We discuss the intended use of your property, available space, layout requirements and project specifications to help you plan a building suited to your business needs.",
    ],
    points: [],
  },
  {
    number: "03",
    title: "New Building Construction",
    icon: Building2,
    image: "/images/service-villa-luxury.jpg",
    paragraphs: [
      "Starting construction on a new plot requires proper planning before work begins. Understanding the site, dimensions, proposed layout, design requirements and construction scope helps you make informed decisions.",
      "Our team can discuss your new building requirements and the construction solutions suitable for your property.",
    ],
    points: [],
  },
];

const whyChooseReasons = [
  {
    title: "Construction Planning Based on Your Needs",
    description:
      "We understand your project requirements, preferred building design, available space and budget expectations before discussing suitable construction solutions.",
    icon: ClipboardList,
  },
  {
    title: "Practical Design and Space Utilisation",
    description:
      "A well-planned building should make effective use of available space. We consider layout, room arrangements, ventilation, natural lighting and functionality to help you explore practical design possibilities.",
    icon: Ruler,
  },
  {
    title: "Material and Construction Requirements",
    description:
      "Construction materials and specifications influence the overall building, finishing and project budget. We discuss project requirements and suitable specifications so you can make informed decisions.",
    icon: ShieldCheck,
  },
  {
    title: "Clear Project Communication",
    description:
      "Understanding the construction scope, specifications and project requirements is important. We focus on clear communication to help customers understand the work involved and discuss their expectations.",
    icon: MessageSquare,
  },
  {
    title: "Construction and Design Support",
    description:
      "With services including architectural planning, 2D planning, 3D planning, interior designing and Vastu planning, you can discuss different aspects of your building project with our team.",
    icon: Layers,
  },
];

const approachSteps = [
  {
    step: "01",
    title: "Requirement Discussion",
    description:
      "We understand your project, property location, plot dimensions, building type, budget expectations and design preferences.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "Planning and Design",
    description:
      "We discuss suitable layouts, architectural planning, 2D plans, 3D visualisation and Vastu-related requirements based on your preferences.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Project Scope and Specifications",
    description:
      "Construction requirements, materials, specifications, finishing preferences and the scope of work are discussed to help establish a clear project plan.",
    icon: DraftingCompass,
  },
  {
    step: "04",
    title: "Construction Execution",
    description:
      "Construction activities are carried out according to the agreed project requirements, with attention to coordination, specifications and workmanship.",
    icon: Hammer,
  },
  {
    step: "05",
    title: "Finishing and Review",
    description:
      "Finishing requirements are reviewed according to the project scope, helping ensure the completed work aligns with the agreed specifications.",
    icon: CheckSquare,
  },
];

const buildingFaqs = [
  {
    number: "01",
    question: "What is the cost of building a house in Salem?",
    answer:
      "Construction cost depends on the built-up area, structural design, soil conditions, materials, labour, finishing specifications and project scope. Share your property details with us to discuss a project-specific construction estimate.",
  },
  {
    number: "02",
    question: "How long does building construction take?",
    answer:
      "The timeline depends on building size, design complexity, approvals, materials, weather conditions and construction scope. Once we understand your project, we can discuss the expected timeline.",
  },
  {
    number: "03",
    question: "How do I find a Building Construction Company in Salem?",
    answer:
      "Look for a company that understands your requirements, explains the construction scope, discusses material specifications, provides clarity about project costs and communicates properly. Reviewing completed projects and genuine customer feedback can also help you make a decision.",
  },
  {
    number: "04",
    question: "Do you provide construction services for independent houses and villas?",
    answer:
      "Yes. You can contact Sashti Construction to discuss independent houses, villas, residential buildings and other construction requirements based on your property and project scope.",
  },
  {
    number: "05",
    question: "Can I get architectural planning before starting construction?",
    answer:
      "Yes. We also provide architectural planning, 2D planning, 3D planning and Vastu planning services to help you review your proposed layout and design requirements before construction.",
  },
  {
    number: "06",
    question: "How can I find Building Construction Near Me?",
    answer:
      "If you are searching for Building Construction Near Me in Salem, contact Sashti Construction with your project location, plot details and construction requirements. Our team can discuss the services available for your project.",
  },
];

export default function BuildingConstructionPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Build Your Dream Home with the Right Construction Partner"
          titlePrefix="Building Construction"
          titleHighlight="Company in Salem"
          description="Planning to build your dream home, villa or commercial property? Sashti Construction is a Building Construction Company in Salem helping customers plan their construction projects based on their requirements, budget, property dimensions and design preferences. From understanding your building needs to planning the construction work, we focus on creating functional spaces with careful attention to project requirements."
          backgroundImage="/images/service-construction.jpg"
          imageAlt="Building Construction Company in Salem - Sashti Construction"
          slides={[
            { image: "/images/service-construction.jpg", title: "Building Construction Company in Salem" },
            { image: "/images/hero-new-1.jpg", title: "Residential Building Construction in Salem" },
            { image: "/images/service-commercial-modern.jpg", title: "Commercial Building Construction in Salem" },
            { image: "/images/hero-new-2.jpg", title: "New Building Construction in Salem" },
          ]}
        />

        {/* Overview & Consultation CTA */}
        <section id="construction-scope" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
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
                  Build Your Dream Home with the Right Construction Partner
                </h2>

                <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    Building a property is a major investment. You need clarity about construction costs, floor plans, materials, space utilisation and the overall process before starting work. Our team helps you understand your requirements and explore suitable construction solutions, making it easier to plan your project with confidence.
                  </p>
                  <p className="text-slate-600">
                    Whether you have purchased a new plot or are planning to develop your existing property, we are here to discuss your ideas and help you take the next step.
                  </p>
                  <p className="text-base font-bold text-[#0a1931] pt-1">
                    Planning to build in Salem? Let&apos;s discuss your project.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setConsultationOpen(true)}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#F9AE2A] hover:bg-[#e09210] text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>GET A CONSTRUCTION QUOTATION</span>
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
                <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/hero-residential.jpg"
                    alt="Building Construction Services in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Building Construction Services in Salem for Your Requirements */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 space-y-4"
            >
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Building Construction Services in Salem for Your Requirements
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every building project is different. A family planning an independent house may have different requirements from someone constructing a commercial property or investment building. Our building construction services in Salem are planned around the intended use of the property, available space, design preferences and project scope.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We help customers explore construction solutions for new buildings while considering practical layouts, structural requirements, material selection and finishing preferences. Our focus is to understand what you need and discuss suitable options for your project.
              </p>
            </motion.div>
          </div>

          <ServiceDetailRunnableCards
            items={buildingRequirementsCards}
            showCtaButton={false}
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>

        {/* Why Choose Sashti Construction? */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Why Choose Sashti Construction?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Choosing the right Building Construction Company in Salem involves more than comparing construction prices. You need a team that understands your requirements, communicates clearly and considers the details involved in your project.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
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
                      className={`p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/60 hover:bg-white/10 transition-all ${
                        rIdx === whyChooseReasons.length - 1 ? "sm:col-span-2" : ""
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
                    src="/images/service-interior-modular.jpg"
                    alt="Sashti Construction Building Construction Services"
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

        {/* Our Building Construction Process */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                className="lg:col-span-5 space-y-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Our Building Construction Process
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We follow a requirement-focused approach to help customers understand the important stages of their building project.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-architectural.jpg"
                      alt="Architectural Planning"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-elevation.jpg"
                      alt="2D and 3D Planning"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>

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
                      <div className="w-11 h-11 bg-[#031A3E] group-hover:bg-[#F9AE2A] text-[#F9AE2A] group-hover:text-slate-950 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3
                          className="text-base sm:text-lg font-bold text-[#0a1931] group-hover:text-[#e09210] transition-colors mb-1"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {sIdx + 1}. {item.title}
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

        {/* Looking for Building Contractors in Salem? */}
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
                <div className="relative aspect-[4/3] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/hero-new-3.jpg"
                    alt="Building Contractors in Salem - Sashti Construction"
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
                  Looking for Building Contractors in Salem?
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    If you are searching for Building Contractors in Salem, it is important to understand the construction scope, work specifications, materials, coordination and expected project requirements before choosing a contractor.
                  </p>
                  <p>
                    At Sashti Construction, we encourage customers to discuss their project details, expectations and budget before proceeding. Whether you are planning a residential house or commercial building, our team can help you explore the construction requirements and suitable next steps.
                  </p>
                  <p>
                    If you are comparing a Turnkey Construction Company in Salem, you can also discuss your project scope and the services you require from planning through construction and finishing. The scope of turnkey services can be confirmed based on your specific project requirements.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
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
                    alt="Sashti Construction Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>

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
              Start Your Construction Project with Sashti Construction
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-slate-950 font-medium max-w-3xl mx-auto leading-relaxed">
              <p>
                Looking for the Best Construction Company in Salem to build your dream home or commercial property? Your project deserves proper planning, clear communication and construction solutions based on your requirements.
              </p>
              <p>
                Sashti Construction is ready to discuss your building plans, design preferences, budget expectations and project requirements. Whether you are starting with a new plot or planning your next building project, get in touch with our team to explore suitable solutions.
              </p>
              <p className="font-bold text-[#031A3E]">
                Choose Sashti Construction as your Building Construction Company in Salem and take the first step towards planning your dream property.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>REQUEST YOUR CONSTRUCTION QUOTATION</span>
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
        defaultService="Building Construction"
      />
    </div>
  );
}
