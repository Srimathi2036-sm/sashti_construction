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
  ShieldCheck,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  Phone,
  MapPin,
  HelpCircle,
  ChevronDown,
  ClipboardList,
  DraftingCompass,
  Ruler,
  MessageSquare,
  Users,
  Award,
  CheckSquare,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import ServiceDetailRunnableCards from "@/components/ServiceDetailRunnableCards";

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

const specializedInteriorCards = [
  {
    number: "01",
    title: "Residential Interior Designers in Salem for Every Home",
    tag: "Individual Houses, Flats & Villas",
    icon: Home,
    image: "/images/realestate-villa.jpg",
    paragraphs: [
      "Every home has its own layout and design requirements. Our residential interior design planning considers the available space, family needs and overall appearance of the property.",
      "Whether you own an individual house, apartment, duplex or villa, we help plan interiors that make better use of available space. We also consider practical details such as easy movement, storage access, lighting and material selection.",
      "From a simple interior update to a complete home interior project, the design is developed according to your requirements and budget.",
    ],
    points: [
      "Individual houses, apartments & villas",
      "Easy movement & ergonomic storage access",
      "Simple updates to full home interiors",
    ],
  },
  {
    number: "02",
    title: "Commercial Interior Designers in Salem for Business Spaces",
    tag: "Offices, Retail & Showrooms",
    icon: Briefcase,
    image: "/images/service-commercial-modern.jpg",
    paragraphs: [
      "A well-designed commercial space can create a positive impression on customers while providing a comfortable environment for employees. Sashti Construction plans commercial interiors with attention to functionality, brand identity and efficient use of space.",
      "We consider the nature of your business, employee requirements, customer movement and available space when developing the interior layout.",
    ],
    points: commercialInteriorSolutions,
  },
  {
    number: "03",
    title: "House Interior Design in Salem That Matches Your Lifestyle",
    tag: "Comfortable Everyday Living",
    icon: Palette,
    image: "/images/service-villa-luxury.jpg",
    paragraphs: [
      "Good house interior design is not only about appearance. It should also make daily activities easier and help you use every part of your home effectively.",
      "When planning your house interiors, we consider your preferred colours, furniture requirements, storage needs, lighting and room functionality. We also help you understand suitable design options based on the available space and budget.",
      "Whether you prefer a simple and elegant look or a modern interior with detailed finishes, the design should match your lifestyle without making the space feel overcrowded.",
    ],
    points: [
      "Preferred colours, lighting & room ergonomics",
      "Uncluttered & balanced furniture proportions",
      "Simple elegant looks to modern finishes",
    ],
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

export default function InteriorDesigningPage() {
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
          eyebrow="INTERIOR DESIGN COMPANY IN SALEM"
          titlePrefix="Create Beautiful Spaces with"
          titleHighlight="Thoughtful Interior Design"
          description="Looking for an Interior Design Company in Salem to transform your home or commercial space? Attractive designs, practical layouts, and comfortable living tailored to your budget."
          backgroundImage="/images/service-interior-modular.jpg"
          imageAlt="Interior Design Company in Salem - Sashti Construction"
          slides={[
            { image: "/images/service-interior-modular.jpg", title: "Modular Living & Kitchen Interior Designing in Salem" },
            { image: "/images/service-interior.jpg", title: "Contemporary Home & Commercial Interior Solutions" },
            { image: "/images/hero-clarity-1.jpg", title: "Architectural Harmony & Thoughtful Space Planning" },
            { image: "/images/realestate-villa.jpg", title: "Luxury Villa Interiors Tailored to Your Lifestyle" },
          ]}
          primaryCtaLabel="Explore Interior Solutions"
          primaryTargetId="home-interior-designers"
          secondaryCtaLabel="Discuss Your Interior Requirements"
          onSecondaryClick={() => setConsultationOpen(true)}
        />


        {/* ========================================================
            3. OVERVIEW + HOME INTERIOR DESIGNERS IN SALEM FOR COMFORTABLE LIVING
           ======================================================== */}
        <section id="home-interior-designers" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Detailed Interior Design Philosophy + Residential Solutions List */}
              <motion.div
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Palette className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Home Interior Designers in Salem for Comfortable Living</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Interiors Combining Beauty, Practicality & Everyday Comfort
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    Every space has different requirements. Our approach focuses on understanding how you use your space, the style you prefer and the functionality you expect before planning the design. From selecting suitable materials and colour combinations to arranging furniture and lighting, we consider the details that make an interior both beautiful and practical.
                  </p>
                  <p className="text-slate-600">
                    Your home should reflect your personality while providing comfort for everyday life. Our home interior design approach focuses on creating organised, welcoming and functional spaces that suit your family's needs. As experienced in planning residential interiors, we consider room dimensions, natural lighting, storage requirements, furniture placement and your preferred design style — modern, contemporary, minimal or traditional.
                  </p>
                </div>

                {/* 8 Residential Interior Solutions Checklist */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0a1931] mb-3">
                    Our residential interior design solutions can include:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {residentialInteriorSolutions.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 p-3 bg-slate-50 border border-slate-200/80 text-xs sm:text-[13px] font-semibold text-slate-800"
                      >
                        <div className="w-5 h-5 bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => setConsultationOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0a1931] hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    <span>Discuss Your Interior Design Requirements</span>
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

              {/* Right Column: Dual Interior Design Showcase Photos */}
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
                      alt="Modular Kitchen and Living Interior Design in Salem"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-0.5">
                        Residential & Commercial Interiors
                      </span>
                      <p className="text-sm sm:text-base font-bold">
                        Custom Modular Storage, False Ceilings & Ambient Lighting
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/service-interior.jpg"
                        alt="Contemporary Living Room Interior"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                      <Image
                        src="/images/hero-new-1.jpg"
                        alt="Luxury Residence Interior & Lighting"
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
            4. SPECIALIZED INTERIOR DESIGN SERVICES (Residential, Commercial, House Interiors)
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
                <span>Residential & Commercial Interiors</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Tailored Interior Designing Across Property Types
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Dedicated interior design solutions for independent homes, apartments, villas, offices, retail shops, and commercial showrooms in Salem.
              </p>
            </motion.div>
          </div>

          <ServiceDetailRunnableCards
            items={specializedInteriorCards}
            defaultCtaLabel="Enquire Now"
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>


        {/* ========================================================
            5. WHY CHOOSE SASHTI CONSTRUCTION FOR INTERIOR DESIGN? (Navy Showcase)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold text-xs uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F9AE2A]" />
                <span>Why Choose Us for Interiors</span>
              </div>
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
              
              {/* 5 Detailed Interior Pillars */}
              <div className="lg:col-span-7 space-y-4">
                {whyChooseInterior.map((item, wIdx) => {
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

              {/* Supporting Interior Showcase Image */}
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
                    alt="Modular Interior Finishing and Space Utilisation in Salem"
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
                          Style Meets Functionality
                        </span>
                        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                          Practical room circulation, smart cabinetry, curated textures, and durable interior materials aligned to your budget.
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
            6. LOOKING FOR THE BEST INTERIOR DESIGNERS IN SALEM?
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
                    src="/images/service-architectural.jpg"
                    alt="Best Interior Designers in Salem - Space Planning & Materials"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-0.5">
                      Thoughtful Material & Layout Selection
                    </span>
                    <p className="text-sm sm:text-base font-bold">
                      Personalized Interior Consultation in Salem, Tamil Nadu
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
                  <Award className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Best Interior Designers in Salem</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Looking for the Best Interior Designers in Salem?
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <p>
                    If you are comparing the <strong className="text-slate-900">Best Interior Designers in Salem</strong>, consider more than just attractive design images. Look at how well the designer understands your requirements, plans the available space, selects materials and communicates the project scope.
                  </p>
                  <p>
                    At Sashti Construction, we focus on understanding your expectations and developing interior design plans that suit your property. We encourage customers to discuss their ideas, budget and functional requirements before finalising the design.
                  </p>
                  <p className="font-medium text-slate-800">
                    If you are searching for <strong className="text-[#0a1931]">Interior Designers Near Me</strong>, get in touch with our team to discuss your interior design project in Salem.
                  </p>
                </div>

                <button
                  onClick={() => setConsultationOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0a1931] hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md cursor-pointer"
                >
                  <span>Discuss Your Interior Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>

            </div>
          </div>
        </section>


        {/* ========================================================
            7. OUR INTERIOR DESIGN PROCESS (5 Steps + Dual Images)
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
                  <span>5-Stage Design Workflow</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Our Interior Design Process
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  An organised design journey from initial space review and concept selection to finalization and execution planning.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/service-elevation.jpg"
                      alt="Interior Concept and Layout Planning"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                    <Image
                      src="/images/hero-clarity-3.jpg"
                      alt="Luxury Home Interiors Execution"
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
            8. FREQUENTLY ASKED QUESTIONS (6 Interior FAQs + Salem Coverage)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <HelpCircle className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Interior Designing FAQs</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Answers to common questions about interior design pricing, home & commercial customization, modular kitchens, and project timelines in Salem.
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
                    src="/images/service-interior.jpg"
                    alt="Interior Design Consultation in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block">
                      On-Site Space Assessment
                    </span>
                    <p className="text-sm font-bold">Custom Residential & Commercial Interiors Across Salem</p>
                  </div>
                </div>

                {/* Salem Zones Card */}
                <div className="p-5 bg-slate-50 border border-slate-200 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0a1931] mb-3 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#e09210]" />
                    <span>Interior Design Service Areas in Salem</span>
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

              {/* Right Column: 6 Interactive Accordion Questions */}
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
            9. FINAL CTA SECTION: PLAN YOUR DREAM INTERIORS WITH SASHTI CONSTRUCTION
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#F9AE2A] text-[#031A3E] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#031A3E]/10 border border-[#031A3E]/25 text-[#031A3E] font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#031A3E]" />
              <span>Ready to Transform Your Space?</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl font-black text-[#031A3E] tracking-tight leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Plan Your Dream Interiors with Sashti Construction
            </h2>

            <div className="space-y-3 text-base sm:text-lg text-slate-950 font-medium max-w-2xl mx-auto leading-relaxed">
              <p>
                Ready to improve the appearance and functionality of your home or commercial property? Choose Sashti Construction to discuss your interior design requirements in Salem. Share your ideas, preferred style, property details and budget with our team so we can help you plan a space that suits your needs.
              </p>
              <p className="text-slate-900 font-normal text-sm sm:text-base">
                Contact Sashti Construction today to discuss your interior design project and request a quotation.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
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

      {/* 10. Shared Footer */}
      <Footer onOpenConsultation={() => setConsultationOpen(true)} />

      {/* 11. Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService="Interior Designing"
      />

    </div>
  );
}
