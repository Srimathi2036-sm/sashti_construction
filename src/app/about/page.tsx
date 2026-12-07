"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  Check, 
  ArrowRight, 
  ChevronLeft,
  ChevronRight,
  MapPin, 
  Award, 
  Target, 
  Eye, 
  Layers, 
  Users
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";

export default function AboutPage() {
  const servicesScrollRef = useRef<HTMLDivElement>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationDefaultService, setConsultationDefaultService] = useState("Residential Building Construction");

  const scrollServices = (direction: "left" | "right") => {
    const el = servicesScrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleOpenConsultation = (serviceName?: string) => {
    if (serviceName) setConsultationDefaultService(serviceName);
    setConsultationOpen(true);
  };

  const servicesList = [
    {
      title: "Building Construction",
      image: "/images/service-construction.jpg",
      href: "/services/building-construction",
    },
    {
      title: "Residential Construction",
      image: "/images/realestate-villa.jpg",
      href: "/services/residential-construction",
    },
    {
      title: "Commercial Construction",
      image: "/images/hero-commercial.jpg",
      href: "/services/commercial-construction",
    },
    {
      title: "Interior Designing",
      image: "/images/service-interior-modular.jpg",
      href: "/services/interior-designing",
    },
    {
      title: "Building Contractors",
      image: "/images/service-engineer-salem.jpg",
      href: "/services/building-contractors",
    },
    {
      title: "Architectural Planning",
      image: "/images/service-architectural.jpg",
      href: "/services/architectural-planning",
    },
    {
      title: "2D Planning",
      image: "/images/service-elevation.jpg",
      href: "/services/2d-planning",
    },
    {
      title: "3D Planning",
      image: "/images/hero-clarity-3.jpg",
      href: "/services/3d-planning",
    },
    {
      title: "Vastu Planning",
      image: "/images/service-villa-luxury.jpg",
      href: "/services/vastu-planning",
    },
  ];

  const pillarsList = [
    {
      title: "Comprehensive Services",
      description: "Multiple construction and design services to support your property requirements.",
      icon: Layers,
    },
    {
      title: "Customer-Focused Approach",
      description: "Solutions developed by understanding your ideas, preferences and expectations.",
      icon: Users,
    },
    {
      title: "Functional Planning",
      description: "Practical layouts that make effective use of available space.",
      icon: Compass,
    },
    {
      title: "Design Consideration",
      description: "Attention to architectural appearance and interior functionality.",
      icon: Sparkles,
    },
    {
      title: "Quality Commitment",
      description: "Focus on suitable materials, workmanship and construction standards.",
      icon: ShieldCheck,
    },
    {
      title: "Professional Support",
      description: "An organized approach to project discussions, planning and execution.",
      icon: Award,
    },
  ];

  const missionCommitments = [
    "Understanding customer expectations and project requirements.",
    "Providing practical residential and commercial construction solutions.",
    "Developing functional architectural plans and elevation designs.",
    "Creating attractive and comfortable interior spaces.",
    "Maintaining attention to construction quality and workmanship.",
    "Building long-term relationships through professional service and customer satisfaction.",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      
      {/* 1. Global Navbar */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      <main className="flex-1">
        
        {/* ========================================================
            2. HERO CAROUSEL SECTION (Matching Homepage Hero UI)
           ======================================================== */}
        <PageHero
          eyebrow="ABOUT SASHTI CONSTRUCTION • SALEM, TN"
          titlePrefix="Building Your Dreams with"
          titleHighlight="Quality, Trust & Commitment"
          description="Complete construction and design solutions for residential and commercial building projects in Salem, Tamil Nadu — built on proper planning, functional layouts, and lasting quality."
          backgroundImage="/images/hero-clarity-1.jpg"
          imageAlt="Sashti Construction Salem - Architectural Residence"
          slides={[
            { image: "/images/hero-clarity-1.jpg", title: "Luxury Contemporary Architectural Villa in Salem" },
            { image: "/images/hero-clarity-2.jpg", title: "Modern Commercial Corporate Tower and Business Center" },
            { image: "/images/hero-clarity-3.jpg", title: "Grand Residential Estate with Swimming Pool & Landscape" },
          ]}
          primaryCtaLabel="Explore Our Services"
          primaryTargetId="services"
          secondaryCtaLabel="Get a Free Consultation"
          onSecondaryClick={() => handleOpenConsultation()}
        />


        {/* ========================================================
            3. DEDICATED SEPARATE SECTION: ABOUT SASHTI CONSTRUCTION
               (The 3 detailed paragraphs placed in their own separate section right next to hero)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          
          {/* Subtle Ambient Glowing Background Orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: The 3 Detailed Paragraphs with Animated Entrance */}
              <motion.div 
                className="lg:col-span-7 space-y-6"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Section Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-[#f5a623]" />
                  <span>Who We Are • Salem, Tamil Nadu</span>
                </div>

                {/* H2 Title */}
                <h2 
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Complete Solutions for Residential and Commercial Building Projects
                </h2>

                {/* The 3 Paragraphs Provided by User */}
                <div className="space-y-4 text-base text-slate-700 leading-relaxed font-normal">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    <strong className="text-[#0a1931] font-bold">Sashti Construction</strong> is a construction and design service provider in Salem, offering complete solutions for residential and commercial building projects. We specialize in residential building construction, commercial building construction, interior designing, architectural planning, 2D elevation planning and 3D elevation planning.
                  </p>

                  <p>
                    We believe every successful construction project starts with proper planning, creative ideas and a clear understanding of customer requirements. Our approach focuses on combining functionality, attractive designs and quality-oriented construction to create spaces that meet individual expectations.
                  </p>

                  <p className="text-slate-600">
                    Whether you are planning your dream home, developing a commercial property or looking to improve your existing space, Sashti Construction aims to provide suitable solutions that bring your ideas to life. As a customer-focused <span className="text-[#0a1931] font-bold">Construction Company in Salem</span>, we are committed to making every project a valuable experience through thoughtful planning and attention to detail.
                  </p>
                </div>

                {/* 3 Quick Capability Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 bg-slate-50 border border-slate-200/80">
                    <span className="text-[11px] font-bold text-[#e09210] uppercase tracking-wider block">End-to-End</span>
                    <h4 className="text-sm font-bold text-[#0a1931] mt-0.5">Turnkey Execution</h4>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200/80">
                    <span className="text-[11px] font-bold text-[#e09210] uppercase tracking-wider block">Salem DTCP</span>
                    <h4 className="text-sm font-bold text-[#0a1931] mt-0.5">Plan Approvals</h4>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200/80">
                    <span className="text-[11px] font-bold text-[#e09210] uppercase tracking-wider block">Certified Materials</span>
                    <h4 className="text-sm font-bold text-[#0a1931] mt-0.5">IS-Code Quality</h4>
                  </div>
                </div>

              </motion.div>

              {/* Right Column: Architectural Image Layout with Animations */}
              <motion.div 
                className="lg:col-span-5 relative"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[4/5] w-full rounded-none overflow-hidden shadow-2xl border-2 border-slate-200 group bg-slate-900">
                  <Image
                    src="/images/realestate-villa.jpg"
                    alt="Sashti Construction - Salem Residential & Commercial Building Projects"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  {/* Floating Badges */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#031A3E]/95 text-[#F9AE2A] border border-[#F9AE2A]/35 text-xs font-bold shadow-md">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Government Registered Contractors</span>
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 bg-[#031A3E]/95 border border-white/15 backdrop-blur-md">
                    <p className="text-xs font-bold text-[#F9AE2A] uppercase tracking-wider mb-1">
                      Salem Headquarters • Seelanaickenpatty
                    </p>
                    <h4 className="text-sm font-bold text-white">
                      Civil Engineers & Architectural Planners
                    </h4>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

        </section>


        {/* ========================================================
            4. SECTION: OUR VISION (With High-Resolution Image & Animation)
           ======================================================== */}
        <section id="vision" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Vision Content */}
              <motion.div 
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider shadow-xs">
                  <Eye className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Our Vision</span>
                </div>

                <h2 
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Creating Better Spaces for a Better Future
                </h2>

                <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                  <p>
                    Our vision is to establish <strong className="text-slate-900 font-semibold">Sashti Construction</strong> as a recognized name in the construction and design industry by delivering quality residential and commercial spaces. We aspire to create buildings that combine modern architectural ideas, practical functionality and lasting value.
                  </p>
                  <p>
                    We aim to build strong relationships with our clients through consistent service quality, innovative design approaches and a commitment to their expectations.
                  </p>
                </div>

                {/* 3 Vision Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  <div className="p-4 bg-white border border-slate-200/80 hover:border-amber-300 transition-all">
                    <div className="w-8 h-8 bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-2.5">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-[#0a1931]">Modern Ideas</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">Contemporary architectural styles.</p>
                  </div>

                  <div className="p-4 bg-white border border-slate-200/80 hover:border-amber-300 transition-all">
                    <div className="w-8 h-8 bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-2.5">
                      <Compass className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-[#0a1931]">Functionality</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">Ergonomic and optimal airflow.</p>
                  </div>

                  <div className="p-4 bg-white border border-slate-200/80 hover:border-amber-300 transition-all">
                    <div className="w-8 h-8 bg-amber-500/15 text-[#e09210] flex items-center justify-center mb-2.5">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-[#0a1931]">Lasting Value</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">IS-code concrete & durable build.</p>
                  </div>
                </div>

              </motion.div>

              {/* Right Column: Vision Image with Animation */}
              <motion.div 
                className="lg:col-span-6"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[16/10] sm:aspect-[16/11] rounded-none overflow-hidden shadow-2xl border border-slate-200 group bg-slate-900">
                  <Image
                    src="/images/hero-clarity-2.jpg"
                    alt="Sashti Construction Vision - Corporate & Commercial Landmarks in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                      Visionary Commercial & Residential Landmarks
                    </span>
                    <p className="text-sm sm:text-base font-bold text-white drop-shadow">
                      Engineering Salem's Urban Future with Sustainable Craftsmanship
                    </p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

        </section>


        {/* ========================================================
            5. SECTION: OUR MISSION (With High-Resolution Image & Animation)
           ======================================================== */}
        <section id="mission" className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Mission Image with Animation */}
              <motion.div 
                className="lg:col-span-6 order-2 lg:order-1"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-none overflow-hidden shadow-2xl border border-slate-200 group bg-slate-900">
                  <Image
                    src="/images/service-construction.jpg"
                    alt="Sashti Construction Mission - High Precision Civil Site Execution in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/90 text-white text-[11px] font-bold mb-2 shadow-sm">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Zero-Defect Quality Standards</span>
                    </span>
                    <h4 className="text-base font-bold text-white drop-shadow">
                      Rigorous Curing, Soil Testing & Certified Materials
                    </h4>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Mission Content */}
              <motion.div 
                className="lg:col-span-6 order-1 lg:order-2 space-y-6"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider shadow-xs">
                  <Target className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Our Mission</span>
                </div>

                <h2 
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Turning Ideas into Well-Planned Spaces
                </h2>

                <p className="text-base text-slate-600 leading-relaxed">
                  Our mission is to provide reliable construction and design solutions that meet the unique requirements of every client. We focus on understanding project needs, developing practical plans and delivering solutions that balance quality, functionality and visual appeal.
                </p>

                {/* We are committed to: */}
                <div>
                  <h4 className="text-sm font-bold text-[#0a1931] uppercase tracking-wider mb-3.5">
                    We are committed to:
                  </h4>
                  
                  <div className="space-y-2.5">
                    {missionCommitments.map((commitment, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-colors">
                        <div className="w-5 h-5 bg-amber-500/20 text-[#e09210] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                          {commitment}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>

            </div>
          </div>

        </section>


        {/* ========================================================
            6. SECTION: OUR SERVICES (With Individual Images & Animations)
           ======================================================== */}
        <section id="services" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-3 shadow-xs">
                <Layers className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Our Services</span>
              </div>

              <h2 
                className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Complete Construction and Design Solutions Under One Roof
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
                At <strong className="text-slate-900 font-semibold">Sashti Construction</strong>, we offer a range of services to support different property development requirements.
              </p>
            </div>

            <div className="relative">
              {/* Left Scroll Arrow */}
              <button
                type="button"
                onClick={() => scrollServices("left")}
                aria-label="Scroll services left"
                className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#031A3E]/95 hover:bg-[#F9AE2A] text-white hover:text-slate-950 border border-white/25 shadow-xl flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Single-Line Horizontal Scrollable Services Track */}
              <div
                ref={servicesScrollRef}
                className="flex items-stretch gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 px-2 sm:px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {servicesList.map((service, sIdx) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: sIdx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    className="w-[270px] sm:w-[320px] lg:w-[350px] shrink-0 snap-start group"
                  >
                    <Link
                      href={service.href}
                      className="block relative aspect-[16/10] w-full overflow-hidden shadow-md hover:shadow-xl border border-slate-200 hover:border-[#F9AE2A] bg-slate-900 transition-all"
                    >
                      <Image
                        src={service.image}
                        alt={`${service.title} - Sashti Construction Salem`}
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-600 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 z-10">
                        <h3
                          className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#F9AE2A] transition-colors leading-snug drop-shadow"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {service.title}
                        </h3>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Right Scroll Arrow */}
              <button
                type="button"
                onClick={() => scrollServices("right")}
                aria-label="Scroll services right"
                className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#031A3E]/95 hover:bg-[#F9AE2A] text-white hover:text-slate-950 border border-white/25 shadow-xl flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </section>


        {/* ========================================================
            7. SECTION: WHY CHOOSE SASHTI CONSTRUCTION?
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#031A3E] text-white relative overflow-hidden">
          
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold text-xs uppercase tracking-wider mb-3 shadow-xs">
                <Award className="w-3.5 h-3.5 text-[#F9AE2A]" />
                <span>Why Choose Sashti Construction?</span>
              </div>

              <h2 
                className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Your Trusted Building Partner in Salem
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
                We understand that choosing the right construction partner is an important decision. Every project requires proper planning, clear communication and attention to detail. At Sashti Construction, we focus on providing solutions that align with client requirements and project expectations.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pillarsList.map((pillar, pIdx) => {
                  const Icon = pillar.icon;
                  return (
                    <motion.div
                      key={pIdx}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: pIdx * 0.07 }}
                      className="p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/50 hover:bg-white/10 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-9 h-9 bg-amber-500/20 text-[#F9AE2A] flex items-center justify-center mb-3">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 
                          className="text-sm sm:text-base font-bold text-white mb-1.5"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {pillar.title}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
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
                    src="/images/service-engineer-salem.jpg"
                    alt="Sashti Construction Civil Engineers - On-site Inspection in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  
                  <div className="absolute bottom-5 left-5 right-5 text-white p-4 bg-[#031A3E]/90 border border-white/15 backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-6 h-6 text-[#F9AE2A] shrink-0" />
                      <div>
                        <h4 className="text-sm font-bold text-white">Full On-Site Civil Supervision</h4>
                        <p className="text-[11px] text-slate-300">Continuous curing, alignment & strength verification</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

          </div>

        </section>


        {/* ========================================================
            8. SECTION: BUILDING A BETTER FUTURE IN SALEM
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              <motion.div 
                className="lg:col-span-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-none overflow-hidden shadow-2xl border border-slate-200 group bg-slate-900">
                  <Image
                    src="/images/service-villa-luxury.jpg"
                    alt="Sashti Construction - Modern Residential Architecture in Salem"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                      Salem, Tamil Nadu
                    </span>
                    <p className="text-sm font-bold text-white drop-shadow">
                      Serving Hasthampatti, Fairlands, Alagapuram, Suramangalam & Surrounding Areas
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider shadow-xs">
                  <MapPin className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Local Salem Presence</span>
                </div>

                <h2 
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Building a Better Future in Salem
                </h2>

                <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                  <p>
                    <strong className="text-slate-900 font-semibold">Sashti Construction</strong> aims to support residential and commercial property development requirements in Salem, Tamil Nadu. We understand the importance of creating spaces that are practical, comfortable and visually appealing.
                  </p>
                  <p>
                    From initial architectural concepts to building construction and interior design, we aim to provide solutions that make your project planning more convenient. If you are searching for a dependable Construction Company in Salem, we welcome you to discuss your ideas and requirements with Sashti Construction.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200/90 shadow-xs flex items-center gap-4">
                  <div className="w-10 h-10 bg-amber-500/15 text-[#e09210] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Seelanaickenpatty Office</h4>
                    <p className="text-[11px] text-slate-500">Seelanaickenpatty, Salem - 636201, Tamil Nadu</p>
                  </div>
                </div>

              </motion.div>

            </div>
          </div>

        </section>


        {/* ========================================================
            9. SECTION: LET'S BUILD YOUR DREAM TOGETHER (CTA)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#F9AE2A] text-[#031A3E] relative overflow-hidden">
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-[#031A3E]/10 border border-[#031A3E]/25 text-[#031A3E] font-bold text-xs uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#031A3E]" />
              <span>Start Your Journey</span>
            </div>

            <h2 
              className="text-3xl sm:text-5xl font-black text-[#031A3E] tracking-tight leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Let&apos;s Build Your Dream Together
            </h2>

            <div className="space-y-3 text-base sm:text-lg text-slate-950 font-medium max-w-2xl mx-auto leading-relaxed">
              <p>
                Every great building begins with an idea. With the right planning and construction approach, that idea can become a space you are proud of.
              </p>
              <p className="text-slate-900 text-sm sm:text-base font-normal">
                Connect with Sashti Construction for residential construction, commercial construction, architectural planning and interior designing services in Salem.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-center">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-none bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Contact Us Today to Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 text-[#F9AE2A]" />
              </Link>
            </div>

          </div>

        </section>

      </main>

      {/* 10. Global Footer (Exact same as home page) */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* 11. Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService={consultationDefaultService}
      />

    </div>
  );
}
