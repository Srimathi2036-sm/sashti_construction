"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Home,
  Building2,
  ShieldCheck,
  Check,
  Compass,
  Phone,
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
import ServiceDetailRunnableCards, { DetailRunnableCardItem } from "@/components/ServiceDetailRunnableCards";

const residentialServicesCards: DetailRunnableCardItem[] = [
  {
    number: "01",
    title: "Individual House Construction in Salem",
    icon: Home,
    image: "/images/hero-residential.jpg",
    paragraphs: [
      "Planning to construct an individual house for your family? We help you discuss the construction requirements for independent houses based on your plot dimensions, lifestyle, preferred layout and budget.",
      "From ground-floor houses to multi-storey residential buildings, your requirements can be discussed to explore suitable planning and construction solutions. Our focus is on creating functional living spaces that consider your family's comfort and everyday needs.",
    ],
    points: [],
  },
  {
    number: "02",
    title: "Villa Construction in Salem",
    icon: Sparkles,
    image: "/images/service-villa-luxury.jpg",
    paragraphs: [
      "A villa offers the opportunity to create a home with personalised layouts, spacious rooms and distinctive design preferences. Our villa construction services help you discuss your requirements for modern residential spaces, including living areas, bedrooms, balconies, parking, outdoor spaces and other features.",
      "Whether you prefer a contemporary design or a traditional style, we consider your vision, property dimensions and functional requirements while discussing your villa project.",
    ],
    points: [],
  },
  {
    number: "03",
    title: "New Home Construction",
    icon: Building2,
    image: "/images/realestate-villa.jpg",
    paragraphs: [
      "Building a new home involves several important decisions, including floor planning, construction specifications, materials, finishing and budget. We help you understand these requirements and discuss suitable approaches for your proposed home.",
      "If you have recently purchased land or are planning to build on your existing plot, our team can discuss your project and help you identify the next steps.",
    ],
    points: [],
  },
];

const whyChooseResidential = [
  {
    title: "Home Designs Based on Your Requirements",
    description:
      "Your home should reflect your lifestyle. We discuss your family size, room requirements, preferences, property dimensions and budget expectations to explore suitable layouts and construction solutions.",
    icon: Users,
  },
  {
    title: "Functional Space Planning",
    description:
      "Proper space utilisation makes everyday living more comfortable. We consider room arrangements, circulation, ventilation, natural lighting and practical requirements to help you plan a functional home.",
    icon: Ruler,
  },
  {
    title: "Construction Planning and Specifications",
    description:
      "Understanding materials, construction specifications, finishing preferences and project requirements helps you make informed decisions before starting construction. We discuss these aspects based on your project scope.",
    icon: ShieldCheck,
  },
  {
    title: "Design and Planning Support",
    description:
      "Our services include architectural planning, 2D planning, 3D planning, interior designing and Vastu planning. You can discuss these requirements while planning your residential project to understand your proposed home more clearly.",
    icon: DraftingCompass,
  },
  {
    title: "Clear Communication",
    description:
      "We believe construction requirements and expectations should be discussed clearly. Our approach focuses on understanding your preferences, explaining project requirements and maintaining communication throughout the construction process.",
    icon: MessageSquare,
  },
];

const homeConstructionProcess = [
  {
    step: "01",
    title: "1. Understanding Your Requirements",
    description:
      "We discuss your family requirements, plot location, land dimensions, preferred house type, number of rooms, budget expectations and design preferences.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "2. Layout and Planning",
    description:
      "We explore suitable layouts and planning options based on your plot dimensions, available space, room requirements, ventilation and natural lighting.",
    icon: Compass,
  },
  {
    step: "03",
    title: "3. Design and Specifications",
    description:
      "Architectural planning, 2D plans, 3D visualisation and Vastu-related requirements can be discussed according to your preferences. Construction specifications and project scope are also considered.",
    icon: DraftingCompass,
  },
  {
    step: "04",
    title: "4. Construction Execution",
    description:
      "Construction work is carried out according to the agreed project scope and specifications, with attention to coordination, workmanship and construction requirements.",
    icon: Hammer,
  },
  {
    step: "05",
    title: "5. Finishing and Review",
    description:
      "Finishing requirements are reviewed according to the agreed project specifications to ensure the work aligns with your planned requirements.",
    icon: CheckSquare,
  },
];

const residentialHomeTypes = [
  "Independent houses",
  "Individual family homes",
  "Modern houses",
  "Villas",
  "Duplex houses",
  "Multi-storey residential buildings",
  "Homes planned on newly purchased plots",
  "Residential properties designed around specific family requirements",
];

const residentialFaqs = [
  {
    number: "01",
    question: "How much does house construction cost in Salem?",
    answer:
      "House construction cost depends on the built-up area, design, structural requirements, materials, labour, finishing specifications and project scope. Share your plot dimensions and construction requirements with Sashti Construction to discuss a project-specific estimate.",
  },
  {
    number: "02",
    question: "How long does it take to construct a residential house?",
    answer:
      "The timeline depends on the house size, number of floors, design complexity, materials, weather conditions and construction scope. Once we understand your requirements, we can discuss the expected construction timeline.",
  },
  {
    number: "03",
    question: "Do you construct individual houses in Salem?",
    answer:
      "Yes. You can contact Sashti Construction for individual house construction requirements. We discuss your plot dimensions, house layout, family requirements, design preferences and project scope.",
  },
  {
    number: "04",
    question: "Do you provide villa construction services?",
    answer:
      "Yes. You can enquire about villa construction in Salem based on your property, preferred design, layout, budget and construction requirements.",
  },
  {
    number: "05",
    question: "Can I customise my house plan according to my family needs?",
    answer:
      "Your house plan can be discussed according to your family requirements, plot dimensions, room preferences, lifestyle and intended use of available space.",
  },
  {
    number: "06",
    question: "Do you provide Vastu planning for residential houses?",
    answer:
      "Yes. Vastu planning can be discussed alongside your house layout, room arrangements, entrance positioning, kitchen placement and other design considerations based on your preferences.",
  },
  {
    number: "07",
    question: "How do I choose house builders in Salem?",
    answer:
      "When choosing House Builders in Salem, consider their understanding of your requirements, project specifications, communication, construction scope, completed project examples and customer feedback. Discuss your budget and expectations clearly before proceeding.",
  },
  {
    number: "08",
    question: "How can I get a quotation for home construction?",
    answer:
      "Share your name, contact number, plot location, plot dimensions, proposed built-up area, number of floors and construction requirements through our enquiry form. Our team can discuss your project and the next steps.",
  },
];

export default function ResidentialConstructionPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Build a Home That Reflects Your Lifestyle"
          titlePrefix="Residential Construction"
          titleHighlight="Company in Salem"
          description="Planning to build your dream home in Salem? Sashti Construction is a Residential Construction Company in Salem helping families plan and build homes according to their lifestyle, requirements, budget and design preferences. Whether you are planning an independent house, a modern villa or a family home on your own plot, we help you explore suitable construction solutions for your needs."
          backgroundImage="/images/realestate-villa.jpg"
          imageAlt="Residential Construction Company in Salem - Sashti Construction"
          slides={[
            { image: "/images/realestate-villa.jpg", title: "Residential Construction Company in Salem" },
            { image: "/images/hero-residential.jpg", title: "Individual House Construction in Salem" },
            { image: "/images/service-villa-luxury.jpg", title: "Villa Construction in Salem" },
            { image: "/images/hero-clarity-1.jpg", title: "New Home Construction" },
          ]}
        />

        {/* Overview & Quotation CTA */}
        <section id="residential-needs" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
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
                  Build a Home That Reflects Your Lifestyle
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    Building a home is one of the most important investments in your life. You want the right layout, comfortable living spaces, proper ventilation, natural lighting, quality materials and a construction plan that aligns with your expectations. Our approach begins by understanding your vision and discussing the practical requirements of your home before moving forward.
                  </p>
                  <p className="text-slate-600">
                    From initial planning and design discussions to construction requirements and finishing, we aim to make your home-building journey more organised and easier to understand.
                  </p>
                  <p className="text-base font-bold text-[#0a1931] pt-1">
                    Planning to build your dream home in Salem? Let&apos;s discuss your requirements.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setConsultationOpen(true)}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#F9AE2A] hover:bg-[#e09210] text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>GET A HOME CONSTRUCTION QUOTATION</span>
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
                      src="/images/hero-new-1.jpg"
                      alt="Residential Construction Company in Salem"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/service-interior-modular.jpg"
                        alt="Residential Living Spaces"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/service-duplex.jpg"
                        alt="Modern Residential House"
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

        {/* House Construction in Salem Based on Your Needs */}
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
                    src="/images/hero-residential.jpg"
                    alt="House Construction in Salem Based on Your Needs"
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
                  House Construction in Salem Based on Your Needs
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    Every family has a different idea of what makes a perfect home. Some prefer spacious living areas, while others prioritise functional kitchens, additional bedrooms, parking space, balconies or outdoor areas. Your available plot size, family requirements and budget also influence the design.
                  </p>
                  <p>
                    Our House Construction in Salem services focus on understanding these requirements and discussing suitable construction solutions for your property. We consider the layout, room arrangements, space utilisation, ventilation, natural lighting and practical aspects of everyday living.
                  </p>
                  <p>
                    Whether you are planning a compact family home or a spacious residential property, we help you explore designs that suit your needs and available space.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Residential Construction Services */}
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
                Our Residential Construction Services
              </h2>
            </motion.div>
          </div>

          <ServiceDetailRunnableCards
            items={residentialServicesCards}
            showCtaButton={false}
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>

        {/* Why Choose Sashti Construction for Your Home? */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Why Choose Sashti Construction for Your Home?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Choosing the right Home Construction Company in Salem is important when planning a home that meets your family&apos;s needs. You need a construction partner who understands your requirements, communicates clearly and helps you make informed decisions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseResidential.map((reason, rIdx) => {
                  const Icon = reason.icon;
                  return (
                    <motion.div
                      key={rIdx}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: rIdx * 0.07 }}
                      className={`p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/60 hover:bg-white/10 transition-all ${
                        rIdx === whyChooseResidential.length - 1 ? "sm:col-span-2" : ""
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
                    src="/images/hero-clarity-3.jpg"
                    alt="Sashti Construction Residential Villa in Salem"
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

        {/* Residential Building Contractors in Salem */}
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
                    alt="Residential Building Contractors in Salem"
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
                  Residential Building Contractors in Salem
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    If you are looking for Residential Building Contractors in Salem, choosing a team that understands your house construction requirements is an important step.
                  </p>
                  <p>
                    At Sashti Construction, we discuss your project requirements, construction scope, specifications, materials, design preferences and budget expectations. Whether you are planning a new independent house, a villa or a multi-storey residential building, we can help you explore suitable solutions based on your project.
                  </p>
                  <p>
                    Our goal is to make the construction process more organised by understanding your expectations and discussing the important aspects of your home before proceeding.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Home Construction Process */}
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
                  Our Home Construction Process
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-architectural.jpg"
                      alt="Residential Layout and Planning"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-vastu.jpg"
                      alt="Design and Specifications"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>

              <div className="lg:col-span-7 space-y-4">
                {homeConstructionProcess.map((item, sIdx) => {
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

        {/* Home Construction Services in Salem for Different Home Types */}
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
                  Home Construction Services in Salem for Different Home Types
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Our Home Construction Services in Salem cater to different residential requirements, including:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {residentialHomeTypes.map((type, idx) => (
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
                  Whether you are building your first home or planning a new residential property, we can discuss your requirements and explore the suitable construction services for your project.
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
                    src="/images/hero-clarity-1.jpg"
                    alt="Home Construction Services in Salem for Different Home Types"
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
                    alt="Residential Construction in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              <div className="lg:col-span-7 space-y-3.5">
                {residentialFaqs.map((faq, idx) => {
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
              Let&apos;s Build Your Dream Home with Sashti Construction
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-slate-950 font-medium max-w-3xl mx-auto leading-relaxed">
              <p>
                Your dream home begins with a clear plan and the right construction partner. Whether you are planning an individual house, a modern villa or a family home, Sashti Construction is ready to discuss your requirements.
              </p>
              <p>
                If you are searching for a Residential Construction Company in Salem, connect with our team to discuss your plot, home design, budget expectations and construction requirements.
              </p>
              <p className="font-bold text-[#031A3E]">
                Let&apos;s plan a home that reflects your vision, lifestyle and family&apos;s needs.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact-us/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>REQUEST YOUR HOME CONSTRUCTION QUOTATION</span>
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
        defaultService="Residential Building Construction"
      />
    </div>
  );
}
