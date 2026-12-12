"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Palette,
  Home,
  Briefcase,
  Sparkles,
  Check,
  Compass,
  Layers,
  Phone,
  ChevronDown,
  ClipboardList,
  DraftingCompass,
  Ruler,
  MessageSquare,
  Users,
  CheckSquare,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import ServiceDetailRunnableCards, { DetailRunnableCardItem } from "@/components/ServiceDetailRunnableCards";

const residentialInteriorSolutions = [
  "Living room interior design",
  "Bedroom interior design",
  "Modular kitchen planning",
  "Dining area design",
  "Wardrobe and storage solutions",
  "False ceiling and lighting concepts",
  "Wall finishes and colour combinations",
  "Space-saving furniture arrangements",
];

const commercialInteriorSolutions = [
  "Office interior design",
  "Retail shop interiors",
  "Showroom interior design",
  "Reception and waiting areas",
  "Meeting rooms and workspaces",
  "Commercial space renovation",
  "Furniture and storage planning",
];

const specializedInteriorCards: DetailRunnableCardItem[] = [
  {
    number: "01",
    title: "Residential Interior Designers in Salem for Every Home",
    icon: Home,
    image: "/images/realestate-villa.jpg",
    paragraphs: [
      "Every home has its own layout and design requirements. Our residential interior design planning considers the available space, family needs and overall appearance of the property.",
      "Whether you own an individual house, apartment, duplex or villa, we help plan interiors that make better use of available space. We also consider practical details such as easy movement, storage access, lighting and material selection.",
      "From a simple interior update to a complete home interior project, the design is developed according to your requirements and budget.",
    ],
    points: [],
  },
  {
    number: "02",
    title: "Commercial Interior Designers in Salem for Business Spaces",
    icon: Briefcase,
    image: "/images/service-commercial-modern.jpg",
    paragraphs: [
      "A well-designed commercial space can create a positive impression on customers while providing a comfortable environment for employees. Sashti Construction plans commercial interiors with attention to functionality, brand identity and efficient use of space.",
      "We consider the nature of your business, employee requirements, customer movement and available space when developing the interior layout.",
      "Our commercial interior design planning can support:",
    ],
    points: commercialInteriorSolutions,
  },
  {
    number: "03",
    title: "House Interior Design in Salem That Matches Your Lifestyle",
    icon: Palette,
    image: "/images/service-villa-luxury.jpg",
    paragraphs: [
      "Good house interior design is not only about appearance. It should also make daily activities easier and help you use every part of your home effectively.",
      "When planning your house interiors, we consider your preferred colours, furniture requirements, storage needs, lighting and room functionality. We also help you understand suitable design options based on the available space and budget.",
      "Whether you prefer a simple and elegant look or a modern interior with detailed finishes, the design should match your lifestyle without making the space feel overcrowded.",
    ],
    points: [],
  },
];

const whyChooseInterior = [
  {
    title: "Design Based on Your Requirements",
    description:
      "We understand your preferences, lifestyle and expectations before developing the interior concept.",
    icon: Users,
  },
  {
    title: "Better Space Utilisation",
    description:
      "We focus on practical layouts that make effective use of available space, including smaller rooms and storage areas.",
    icon: Ruler,
  },
  {
    title: "Material and Finish Selection",
    description:
      "We help consider suitable materials, colours, textures and finishes based on the design and project budget.",
    icon: Layers,
  },
  {
    title: "Functional and Attractive Interiors",
    description:
      "We balance visual appeal with everyday usability so that your interiors look good and remain practical.",
    icon: Sparkles,
  },
  {
    title: "Clear Project Planning",
    description:
      "We discuss design requirements, scope and important details before moving towards execution.",
    icon: MessageSquare,
  },
];

const interiorDesignProcess = [
  {
    step: "01",
    title: "1. Understanding Your Requirements",
    description:
      "We discuss your property, design preferences, lifestyle or business needs and budget.",
    icon: ClipboardList,
  },
  {
    step: "02",
    title: "2. Space Assessment and Planning",
    description:
      "We review the available space, room dimensions, layout and functional requirements.",
    icon: Compass,
  },
  {
    step: "03",
    title: "3. Design Development",
    description:
      "We plan suitable design concepts, furniture arrangements, colour combinations, lighting and material options.",
    icon: DraftingCompass,
  },
  {
    step: "04",
    title: "4. Design Discussion and Finalisation",
    description:
      "We review the proposed design with you and make necessary adjustments based on your feedback.",
    icon: MessageSquare,
  },
  {
    step: "05",
    title: "5. Execution Planning",
    description:
      "Once the design and scope are agreed upon, the next steps are planned according to the project requirements.",
    icon: CheckSquare,
  },
];

const interiorFaqs = [
  {
    number: "01",
    question: "How much does interior design cost in Salem?",
    answer:
      "Interior design costs depend on the property size, number of rooms, design complexity, materials, furniture and finishing requirements. Contact us with your project details to discuss a suitable scope and quotation.",
  },
  {
    number: "02",
    question: "Do you provide interior design for individual houses and villas?",
    answer:
      "Yes. Interior design planning can be customized for individual houses, villas, apartments and other residential properties based on the available space and your preferences.",
  },
  {
    number: "03",
    question: "Can you plan interiors for offices and commercial properties?",
    answer:
      "Yes. We can discuss interior design requirements for offices, shops, showrooms and other commercial spaces.",
  },
  {
    number: "04",
    question: "Can I customize the interior design based on my budget?",
    answer:
      "Yes. Design choices, materials, finishes and project scope can be discussed according to your budget and priorities.",
  },
  {
    number: "05",
    question: "Do you help with modular kitchen and wardrobe design?",
    answer:
      "Yes. Kitchen layouts, wardrobes and storage solutions can be included in the residential interior design plan based on your requirements.",
  },
  {
    number: "06",
    question: "How long does an interior design project take?",
    answer:
      "The timeline depends on the property size, design scope, material availability and execution requirements. A more accurate schedule can be discussed after understanding your project.",
  },
];

export default function InteriorDesigningPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        {/* Hero */}
        <PageHero
          eyebrow="Create Beautiful and Functional Spaces with Thoughtful Interior Design"
          titlePrefix="Interior Design"
          titleHighlight="Company in Salem"
          description="Looking for an Interior Design Company in Salem to transform your home or commercial space? Sashti Construction provides interior design solutions that combine attractive designs, practical layouts and comfortable living. Whether you are planning a new home interior or renovating an existing property, we help you create spaces that reflect your preferences, lifestyle and budget."
          backgroundImage="/images/service-interior-modular.jpg"
          imageAlt="Interior Design Company in Salem - Sashti Construction"
          slides={[
            { image: "/images/service-interior-modular.jpg", title: "Interior Design Company in Salem" },
            { image: "/images/service-interior.jpg", title: "Home Interior Designers in Salem" },
            { image: "/images/hero-clarity-1.jpg", title: "Residential Interior Designers in Salem" },
            { image: "/images/realestate-villa.jpg", title: "House Interior Design in Salem" },
          ]}
        />

        {/* Overview & Discuss CTA */}
        <section id="interior-overview" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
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
                  Create Beautiful and Functional Spaces with Thoughtful Interior Design
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    Every space has different requirements. Our approach focuses on understanding how you use your space, the style you prefer and the functionality you expect before planning the design. From selecting suitable materials and colour combinations to arranging furniture and lighting, we consider the details that make an interior both beautiful and practical.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setConsultationOpen(true)}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#F9AE2A] hover:bg-[#e09210] text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Discuss Your Interior Design Requirements with Our Team</span>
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
                      src="/images/service-interior-modular.jpg"
                      alt="Interior Design Company in Salem"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/service-interior.jpg"
                        alt="Living and Dining Interior Design"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/hero-new-1.jpg"
                        alt="Residential Interior Design"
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

        {/* Home Interior Designers in Salem for Comfortable Living */}
        <section id="home-interior-designers" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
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
                  Home Interior Designers in Salem for Comfortable Living
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    Your home should reflect your personality while providing comfort for everyday life. Our home interior design approach focuses on creating organised, welcoming and functional spaces that suit your family&apos;s needs.
                  </p>
                  <p>
                    As experienced in planning residential interiors, we consider room dimensions, natural lighting, storage requirements, furniture placement and your preferred design style. Whether you like modern, contemporary, minimal or traditional interiors, the design can be planned around your expectations.
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#0a1931] mb-3">
                    Our residential interior design solutions can include:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {residentialInteriorSolutions.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-3.5 bg-white border border-slate-200/90 hover:border-amber-400 transition-colors shadow-xs"
                      >
                        <div className="w-5 h-5 bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85 }}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src="/images/service-interior.jpg"
                    alt="Home Interior Designers in Salem for Comfortable Living"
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

        {/* Specialized Residential & Commercial Interior Solutions (Runnable Cards) */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <ServiceDetailRunnableCards
            items={specializedInteriorCards}
            showCtaButton={false}
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>

        {/* Why Choose Sashti Construction for Interior Design? */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Why Choose Sashti Construction for Interior Design?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Choosing the right design team is important because interior decisions affect the appearance, comfort and functionality of your property.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseInterior.map((reason, rIdx) => {
                  const Icon = reason.icon;
                  return (
                    <motion.div
                      key={rIdx}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: rIdx * 0.07 }}
                      className={`p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/60 hover:bg-white/10 transition-all ${
                        rIdx === whyChooseInterior.length - 1 ? "sm:col-span-2" : ""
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
                    alt="Why Choose Sashti Construction for Interior Design"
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

        {/* Looking for the Best Interior Designers in Salem? */}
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
                    src="/images/service-architectural.jpg"
                    alt="Best Interior Designers in Salem"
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
                  Looking for the Best Interior Designers in Salem?
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    If you are comparing the Best Interior Designers in Salem, consider more than just attractive design images. Look at how well the designer understands your requirements, plans the available space, selects materials and communicates the project scope.
                  </p>
                  <p>
                    At Sashti Construction, we focus on understanding your expectations and developing interior design plans that suit your property. We encourage customers to discuss their ideas, budget and functional requirements before finalising the design.
                  </p>
                  <p>
                    If you are searching for Interior Designers Near Me, get in touch with our team to discuss your interior design project in Salem.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Interior Design Process */}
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
                  Our Interior Design Process
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-elevation.jpg"
                      alt="Interior Design Process"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/hero-clarity-3.jpg"
                      alt="Space Assessment and Planning"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </motion.div>

              <div className="lg:col-span-7 space-y-4">
                {interiorDesignProcess.map((item, sIdx) => {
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

        {/* Frequently Asked Questions */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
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
                    src="/images/service-interior.jpg"
                    alt="Interior Designing in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>

              <div className="lg:col-span-7 space-y-3.5">
                {interiorFaqs.map((faq, idx) => {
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
              Plan Your Dream Interiors with Sashti Construction
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-slate-950 font-medium max-w-3xl mx-auto leading-relaxed">
              <p>
                Ready to improve the appearance and functionality of your home or commercial property? Choose Sashti Construction to discuss your interior design requirements in Salem. Share your ideas, preferred style, property details and budget with our team so we can help you plan a space that suits your needs.
              </p>
              <p className="font-bold text-[#031A3E]">
                Contact Sashti Construction today to discuss your interior design project and request a quotation.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact-us/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>REQUEST AN INTERIOR DESIGN QUOTATION</span>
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

      <Footer onOpenConsultation={() => setConsultationOpen(true)} />

      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService="Interior Designing"
      />
    </div>
  );
}
