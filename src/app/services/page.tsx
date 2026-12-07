"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Home,
  Briefcase,
  HardHat,
  Palette,
  Compass,
  Layers,
  Box,
  Sun,
  CheckCircle2,
  ShieldCheck,
  Users,
  MessageSquare,
  Sparkles,
  Phone,
  MapPin,
  ChevronDown,
  HelpCircle,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import ServicesRunnableStage, { RunnableServiceCardItem } from "@/components/ServicesRunnableStage";
import SalemServiceMapVisual from "@/components/SalemServiceMapVisual";
import { ServiceItem } from "@/components/ServicesSection";
import type { ReadingScene, ReadingStat } from "@/components/ui/reading-morph-card";

interface DetailedServiceItem extends ServiceItem {
  number: string;
  buttonText: string;
  paragraphs: string[];
  badgeTag: string;
  iconComponent: React.ElementType;
  detailHref?: string;
}

const constructionServices: DetailedServiceItem[] = [
  {
    id: "building-construction",
    number: "01",
    title: "Building Construction",
    category: "construction",
    badgeTag: "End-to-End Civil Execution",
    iconComponent: Building2,
    image: "/images/service-construction.jpg",
    buttonLabel: "LEARN MORE ABOUT BUILDING CONSTRUCTION",
    buttonText: "LEARN MORE ABOUT BUILDING CONSTRUCTION",
    detailHref: "/services/building-construction",
    description:
      "Planning to build a new property? Our building construction services cover construction requirements for residential and commercial buildings. We consider project specifications, structural requirements, space utilization, materials and finishing preferences to help develop buildings suited to your requirements. Whether you are constructing a new plot or planning a building for future use, we can discuss your project requirements and suitable construction solutions.",
    paragraphs: [
      "Planning to build a new property? Our building construction services cover construction requirements for residential and commercial buildings. We consider project specifications, structural requirements, space utilization, materials and finishing preferences to help develop buildings suited to your requirements.",
      "Whether you are constructing a new plot or planning a building for future use, we can discuss your project requirements and suitable construction solutions.",
    ],
    highlights: [
      "Residential & Commercial Turnkey Buildings",
      "Structural Engineering & Space Utilization",
      "IS-Grade Certified Materials & Curing",
      "Customized Finishing Preferences",
    ],
  },
  {
    id: "residential-construction",
    number: "02",
    title: "Residential Construction",
    category: "construction",
    badgeTag: "Custom Homes & Villas",
    iconComponent: Home,
    image: "/images/realestate-villa.jpg",
    buttonLabel: "LEARN MORE ABOUT RESIDENTIAL CONSTRUCTION",
    buttonText: "LEARN MORE ABOUT RESIDENTIAL CONSTRUCTION",
    detailHref: "/services/residential-construction",
    description:
      "Build a home that reflects your lifestyle, preferences and family requirements. Our residential construction services cater to independent houses, villas and other residential properties. We consider layout planning, room arrangements, ventilation, natural lighting, space utilization and practical requirements to help create comfortable living spaces. From planning a new house to discussing construction requirements, we help you explore solutions suited to your expectations.",
    paragraphs: [
      "Build a home that reflects your lifestyle, preferences and family requirements. Our residential construction services cater to independent houses, villas and other residential properties.",
      "We consider layout planning, room arrangements, ventilation, natural lighting, space utilization and practical requirements to help create comfortable living spaces. From planning a new house to discussing construction requirements, we help you explore solutions suited to your expectations.",
    ],
    highlights: [
      "Independent Houses & Luxury Villas",
      "Cross-Ventilation & Natural Lighting",
      "Practical Room Arrangements & Space Use",
      "Family Lifestyle-Oriented Planning",
    ],
  },
  {
    id: "commercial-construction",
    number: "03",
    title: "Commercial Construction",
    category: "construction",
    badgeTag: "Offices, Shops & Hubs",
    iconComponent: Briefcase,
    image: "/images/service-commercial-modern.jpg",
    buttonLabel: "LEARN MORE ABOUT COMMERCIAL CONSTRUCTION",
    buttonText: "LEARN MORE ABOUT COMMERCIAL CONSTRUCTION",
    detailHref: "/services/commercial-construction",
    description:
      "Commercial spaces need to support business operations, customer accessibility and daily functionality. We provide commercial construction solutions for offices, shops and other business properties. Our approach considers the intended purpose of the building, layout requirements, available space and functional needs to help develop suitable commercial properties.",
    paragraphs: [
      "Commercial spaces need to support business operations, customer accessibility and daily functionality. We provide commercial construction solutions for offices, shops and other business properties.",
      "Our approach considers the intended purpose of the building, layout requirements, available space and functional needs to help develop suitable commercial properties.",
    ],
    highlights: [
      "Corporate Offices & Retail Shops",
      "Customer Accessibility & Functional Flow",
      "Heavy-Footfall Structural Planning",
      "Purpose-Built Commercial Layouts",
    ],
  },
  {
    id: "interior-designing",
    number: "04",
    title: "Interior Designing",
    category: "design",
    badgeTag: "Functional & Aesthetic",
    iconComponent: Palette,
    image: "/images/service-interior-modular.jpg",
    buttonLabel: "LEARN MORE ABOUT INTERIOR DESIGNING",
    buttonText: "LEARN MORE ABOUT INTERIOR DESIGNING",
    detailHref: "/services/interior-designing",
    description:
      "Create interiors that combine functionality, comfort and visual appeal. Our interior designing services cover residential and commercial spaces, with consideration for furniture arrangements, lighting, colour combinations, storage solutions and available space. Whether you are designing a new property or improving an existing space, we help you explore interior solutions that match your preferences and practical needs.",
    paragraphs: [
      "Create interiors that combine functionality, comfort and visual appeal. Our interior designing services cover residential and commercial spaces, with consideration for furniture arrangements, lighting, colour combinations, storage solutions and available space.",
      "Whether you are designing a new property or improving an existing space, we help you explore interior solutions that match your preferences and practical needs.",
    ],
    highlights: [
      "Furniture Arrangements & Smart Storage",
      "Lighting & Curated Colour Palettes",
      "Residential & Commercial Interiors",
      "Space-Maximizing Modular Styling",
    ],
  },
];

const designPlanningServices: DetailedServiceItem[] = [
  {
    id: "building-contractors",
    number: "05",
    title: "Building Contractors",
    category: "construction",
    badgeTag: "Execution & Supervision",
    iconComponent: HardHat,
    image: "/images/service-engineer-salem.jpg",
    buttonLabel: "LEARN MORE ABOUT BUILDING CONTRACTORS",
    buttonText: "LEARN MORE ABOUT BUILDING CONTRACTORS",
    detailHref: "/services/building-contractors",
    description:
      "Construction requires coordination, planning and attention to project specifications. Our building contractor services support construction requirements through project coordination, supervision, workmanship considerations and communication. We discuss the scope of work and project expectations to help customers understand the construction requirements and plan their building projects more effectively.",
    paragraphs: [
      "Construction requires coordination, planning and attention to project specifications. Our building contractor services support construction requirements through project coordination, supervision, workmanship considerations and communication.",
      "We discuss the scope of work and project expectations to help customers understand the construction requirements and plan their building projects more effectively.",
    ],
    highlights: [
      "Dedicated On-Site Supervision",
      "Clear Scope of Work & Coordination",
      "Quality Workmanship Considerations",
      "Transparent Progress Communication",
    ],
  },
  {
    id: "architectural-planning",
    number: "06",
    title: "Architectural Planning",
    category: "design",
    badgeTag: "Functional Floor Layouts",
    iconComponent: Compass,
    image: "/images/service-architectural.jpg",
    buttonLabel: "LEARN MORE ABOUT ARCHITECTURAL PLANNING",
    buttonText: "LEARN MORE ABOUT ARCHITECTURAL PLANNING",
    detailHref: "/",
    description:
      "Proper architectural planning helps establish a functional layout before construction begins. We consider plot dimensions, room arrangements, ventilation, natural lighting, accessibility and the intended use of the property. Our planning services help you explore layout possibilities and make informed decisions about your proposed building, ensuring your design considerations are discussed before construction.",
    paragraphs: [
      "Proper architectural planning helps establish a functional layout before construction begins. We consider plot dimensions, room arrangements, ventilation, natural lighting, accessibility and the intended use of the property.",
      "Our planning services help you explore layout possibilities and make informed decisions about your proposed building, ensuring your design considerations are discussed before construction.",
    ],
    highlights: [
      "Plot Dimension & Orientation Study",
      "Natural Ventilation & Daylighting",
      "Accessibility & Smooth Flow Planning",
      "Informed Layout Decision Making",
    ],
  },
  {
    id: "2d-planning",
    number: "07",
    title: "2D Planning",
    category: "elevation",
    badgeTag: "Detailed Floor Blueprints",
    iconComponent: Layers,
    image: "/images/service-elevation.jpg",
    buttonLabel: "LEARN MORE ABOUT 2D PLANNING",
    buttonText: "LEARN MORE ABOUT 2D PLANNING",
    detailHref: "/",
    description:
      "Understand your proposed building layout through 2D plans. Our 2D planning service helps visualise the arrangement of rooms, walls, doors, windows, dimensions and available space. Floor plans provide a practical reference for discussing layouts, reviewing space distribution and planning the next stages of your construction project.",
    paragraphs: [
      "Understand your proposed building layout through 2D plans. Our 2D planning service helps visualise the arrangement of rooms, walls, doors, windows, dimensions and available space.",
      "Floor plans provide a practical reference for discussing layouts, reviewing space distribution and planning the next stages of your construction project.",
    ],
    highlights: [
      "Accurate Room & Wall Dimensions",
      "Door & Window Placement Mapping",
      "Space Distribution & Scale Reference",
      "Pre-Construction Review Blueprints",
    ],
  },
  {
    id: "3d-planning",
    number: "08",
    title: "3D Planning",
    category: "elevation",
    badgeTag: "Exterior 3D Visualization",
    iconComponent: Box,
    image: "/images/hero-clarity-3.jpg",
    buttonLabel: "LEARN MORE ABOUT 3D PLANNING",
    buttonText: "LEARN MORE ABOUT 3D PLANNING",
    detailHref: "/",
    description:
      "Visualise your building design before construction through 3D planning. Three-dimensional views help you understand the proposed structure, exterior appearance, spatial arrangements and design possibilities. 3D visualisation makes it easier to review your ideas, understand design elements and discuss preferences before proceeding with your project.",
    paragraphs: [
      "Visualise your building design before construction through 3D planning. Three-dimensional views help you understand the proposed structure, exterior appearance, spatial arrangements and design possibilities.",
      "3D visualisation makes it easier to review your ideas, understand design elements and discuss preferences before proceeding with your project.",
    ],
    highlights: [
      "Realistic Exterior Visual Previews",
      "Spatial & Structural Clarity",
      "Facade Colors & Design Elements",
      "Confident Pre-Build Finalization",
    ],
  },
  {
    id: "vastu-planning",
    number: "09",
    title: "Vastu Planning",
    category: "design",
    badgeTag: "Harmony & Space Balance",
    iconComponent: Sun,
    image: "/images/service-villa-luxury.jpg",
    buttonLabel: "LEARN MORE ABOUT VASTU PLANNING",
    buttonText: "LEARN MORE ABOUT VASTU PLANNING",
    detailHref: "/",
    description:
      "Plan your home or commercial property with layouts that consider Vastu principles alongside practical space utilisation. Our Vastu planning service helps customers explore suitable room arrangements, entrance positioning, kitchen placement, bedrooms and other important spaces based on their property dimensions and preferences. Whether you are planning a new house, villa or commercial building, we help you discuss Vastu-related layout considerations during the planning stage, making it easier to review design options before construction begins.",
    paragraphs: [
      "Plan your home or commercial property with layouts that consider Vastu principles alongside practical space utilisation. Our Vastu planning service helps customers explore suitable room arrangements, entrance positioning, kitchen placement, bedrooms and other important spaces based on their property dimensions and preferences.",
      "Whether you are planning a new house, villa or commercial building, we help you discuss Vastu-related layout considerations during the planning stage, making it easier to review design options before construction begins.",
    ],
    highlights: [
      "Entrance, Kitchen & Bedroom Positioning",
      "Harmonized Residential & Commercial Plans",
      "Vastu Aligned with Plot Dimensions",
      "Practical Space Utilisation Balance",
    ],
  },
];

const approachSteps = [
  {
    step: "01",
    title: "Understanding Your Requirements",
    description:
      "We begin by understanding your project goals, property details, budget expectations, design preferences and intended use.",
    image: "/images/service-engineer-salem.jpg",
  },
  {
    step: "02",
    title: "Planning Your Project",
    description:
      "We discuss suitable layouts, design possibilities, construction requirements and the scope of services needed for your project.",
    image: "/images/service-architectural.jpg",
  },
  {
    step: "03",
    title: "Design and Coordination",
    description:
      "Depending on your requirements, we help you explore architectural planning, 2D plans, 3D visualisation and interior designing.",
    image: "/images/hero-clarity-3.jpg",
  },
  {
    step: "04",
    title: "Construction and Execution",
    description:
      "Construction work is planned according to the agreed scope, specifications and project requirements with attention to workmanship.",
    image: "/images/service-construction.jpg",
  },
  {
    step: "05",
    title: "Review and Finishing",
    description:
      "Project finishing requirements are reviewed according to the agreed specifications, helping ensure the work aligns with the planned scope.",
    image: "/images/service-interior-modular.jpg",
  },
];

const whyChooseItems = [
  {
    title: "Multiple Services Under One Roof",
    description:
      "Access building construction, residential construction, commercial construction, interior designing, architectural planning, 2D planning, 3D planning and Vastu planning services.",
    icon: Layers,
  },
  {
    title: "Customer-Focused Solutions",
    description:
      "Services discussed according to your requirements, property dimensions, preferences and budget.",
    icon: Users,
  },
  {
    title: "Functional Planning",
    description:
      "Attention to space utilisation, layout, ventilation, natural lighting and practical design considerations.",
    icon: Compass,
  },
  {
    title: "Clear Communication",
    description:
      "Project requirements, specifications and expectations discussed to support better coordination.",
    icon: MessageSquare,
  },
  {
    title: "Residential and Commercial Projects",
    description:
      "Solutions for different property types, building purposes and project requirements.",
    icon: Building2,
  },
  {
    title: "Design Support",
    description:
      "Architectural planning, 2D planning, 3D planning and Vastu planning to help you review and visualise your proposed property.",
    icon: Sparkles,
  },
];

const serviceFaqs = [
  {
    number: "01",
    question: "What services does Sashti Construction provide?",
    answer:
      "Sashti Construction provides building construction, residential construction, commercial construction, building contractor services, interior designing, architectural planning, 2D planning, 3D planning and Vastu planning.",
  },
  {
    number: "02",
    question: "Do you provide both residential and commercial construction?",
    answer:
      "Yes. We cater to residential construction requirements such as independent houses and villas, as well as commercial construction requirements such as offices, shops and business buildings.",
  },
  {
    number: "03",
    question: "Can I get construction and design services together?",
    answer:
      "Yes. Depending on your project requirements, you can enquire about construction, architectural planning, 2D planning, 3D planning, Vastu planning and interior designing services.",
  },
  {
    number: "04",
    question: "Do you provide 2D and 3D building plans?",
    answer:
      "Yes. Our 2D planning and 3D planning services help customers review floor layouts and visualise proposed building designs before construction decisions.",
  },
  {
    number: "05",
    question: "Do you provide Vastu planning for houses?",
    answer:
      "Yes. You can enquire about Vastu planning for residential properties, including houses and villas. Vastu considerations can be discussed alongside plot dimensions, layout requirements and your design preferences.",
  },
  {
    number: "06",
    question: "Can Vastu planning be incorporated into commercial buildings?",
    answer:
      "Vastu-related layout considerations can also be discussed for commercial properties depending on the building type, available space and project requirements.",
  },
  {
    number: "07",
    question: "How do I choose the right service for my project?",
    answer:
      "The right service depends on your property, project goals and requirements. Contact our team with your project details so we can discuss the suitable construction or design services.",
  },
  {
    number: "08",
    question: "How can I request a quotation?",
    answer:
      "Share your name, contact number, project location, service required and project details through our enquiry form. Our team can discuss your requirements and the next steps.",
  },
];

const serviceMorphMetadata: Record<
  string,
  { stats: ReadingStat[]; scenes: ReadingScene[]; ctaLabel?: string }
> = {
  "building-construction": {
    ctaLabel: "Explore",
    stats: [
      { value: "01", label: "Service" },
      { value: "Turnkey", label: "Execution" },
      { value: "IS-Grade", label: "Materials" },
      { value: "Salem", label: "Location", restOnly: true },
    ],
    scenes: [
      { src: "/images/service-construction.jpg", alt: "Building construction civil structure work" },
      { src: "/images/hero-clarity-1.jpg", alt: "Completed turnkey building construction" },
      { src: "/images/service-engineer-salem.jpg", alt: "On-site civil engineering supervision" },
      { src: "/images/hero-new-1.jpg", alt: "Modern residential and commercial elevation" },
    ],
  },
  "residential-construction": {
    ctaLabel: "Explore",
    stats: [
      { value: "02", label: "Service" },
      { value: "Villas", label: "Custom Homes" },
      { value: "Vastu", label: "Ready" },
      { value: "Salem", label: "Homes", restOnly: true },
    ],
    scenes: [
      { src: "/images/realestate-villa.jpg", alt: "Independent residential villa elevation" },
      { src: "/images/hero-residential.jpg", alt: "Custom modern house in Salem" },
      { src: "/images/service-villa-luxury.jpg", alt: "Luxury duplex villa exterior" },
      { src: "/images/hero-custom-1.jpg", alt: "Contemporary family home architecture" },
    ],
  },
  "commercial-construction": {
    ctaLabel: "Explore",
    stats: [
      { value: "03", label: "Service" },
      { value: "Offices", label: "Workspaces" },
      { value: "Retail", label: "Showrooms" },
      { value: "Heavy", label: "Footfall", restOnly: true },
    ],
    scenes: [
      { src: "/images/service-commercial-modern.jpg", alt: "Commercial building facade construction" },
      { src: "/images/hero-commercial.jpg", alt: "Multi-storey commercial complex" },
      { src: "/images/hero-clarity-2.jpg", alt: "Glass and structural commercial hub" },
      { src: "/images/hero-custom-2.jpg", alt: "Business and retail property development" },
    ],
  },
  "interior-designing": {
    ctaLabel: "Explore",
    stats: [
      { value: "04", label: "Service" },
      { value: "Modular", label: "Kitchens" },
      { value: "Lighting", label: "Styling" },
      { value: "Turnkey", label: "Interiors", restOnly: true },
    ],
    scenes: [
      { src: "/images/service-interior-modular.jpg", alt: "Modern modular home interior design" },
      { src: "/images/service-interior.jpg", alt: "Custom living room lighting and finishes" },
      { src: "/images/contact-luxury-bg.jpg", alt: "Warm contemporary interior space" },
      { src: "/images/hero-custom-3.jpg", alt: "Bespoke storage and interior craft" },
    ],
  },
  "building-contractors": {
    ctaLabel: "Explore",
    stats: [
      { value: "05", label: "Service" },
      { value: "On-Site", label: "Supervision" },
      { value: "Daily", label: "Quality Check" },
      { value: "Direct", label: "Contract", restOnly: true },
    ],
    scenes: [
      { src: "/images/service-engineer-salem.jpg", alt: "Site engineer supervising construction" },
      { src: "/images/service-construction.jpg", alt: "Structural concrete and steel reinforcement" },
      { src: "/images/hero-new-2.jpg", alt: "Coordinated building contractor work" },
      { src: "/images/hero-custom-4.jpg", alt: "Completed masonry and facade finishing" },
    ],
  },
  "architectural-planning": {
    ctaLabel: "Explore",
    stats: [
      { value: "06", label: "Service" },
      { value: "Plot", label: "Analysis" },
      { value: "Airflow", label: "Optimized" },
      { value: "Functional", label: "Design", restOnly: true },
    ],
    scenes: [
      { src: "/images/service-architectural.jpg", alt: "Architectural layout drafting and planning" },
      { src: "/images/hero-clarity-3.jpg", alt: "Architectural elevation concept" },
      { src: "/images/hero-new-3.jpg", alt: "Balanced exterior and spatial planning" },
      { src: "/images/service-elevation.jpg", alt: "Precision floor and elevation study" },
    ],
  },
  "2d-planning": {
    ctaLabel: "Explore",
    stats: [
      { value: "07", label: "Service" },
      { value: "Scaled", label: "Blueprints" },
      { value: "Exact", label: "Dimensions" },
      { value: "Pre-Build", label: "Clarity", restOnly: true },
    ],
    scenes: [
      { src: "/images/service-elevation.jpg", alt: "2D building floor plan blueprint" },
      { src: "/images/service-architectural.jpg", alt: "Detailed room dimension layout" },
      { src: "/images/hero-new-2.jpg", alt: "Architectural working drawings" },
      { src: "/images/service-construction.jpg", alt: "Plan translated into site execution" },
    ],
  },
  "3d-planning": {
    ctaLabel: "Explore",
    stats: [
      { value: "08", label: "Service" },
      { value: "3D View", label: "Elevation" },
      { value: "Facade", label: "Previews" },
      { value: "Realistic", label: "Visuals", restOnly: true },
    ],
    scenes: [
      { src: "/images/hero-clarity-3.jpg", alt: "3D architectural building visualization" },
      { src: "/images/hero-1.jpg", alt: "3D exterior lighting and material render" },
      { src: "/images/hero-new-1.jpg", alt: "Contemporary duplex 3D elevation" },
      { src: "/images/realestate-villa.jpg", alt: "Final home visual realization" },
    ],
  },
  "vastu-planning": {
    ctaLabel: "Explore",
    stats: [
      { value: "09", label: "Service" },
      { value: "Vastu", label: "Aligned" },
      { value: "Space", label: "Harmony" },
      { value: "Plot-Fit", label: "Layouts", restOnly: true },
    ],
    scenes: [
      { src: "/images/service-villa-luxury.jpg", alt: "Vastu-planned residential villa design" },
      { src: "/images/service-architectural.jpg", alt: "Room and entrance orientation planning" },
      { src: "/images/hero-residential.jpg", alt: "Sunlit Vastu-aligned family home" },
      { src: "/images/service-interior.jpg", alt: "Harmonious living space interiors" },
    ],
  },
};

export default function ServicesPage() {
  const router = useRouter();
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationDefaultService, setConsultationDefaultService] = useState("Building Construction");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeSalemZone, setActiveSalemZone] = useState("Seelanaickenpatti");
  const [isMapInteracting, setIsMapInteracting] = useState(false);

  const handleOpenConsultation = (serviceName?: string) => {
    if (serviceName) setConsultationDefaultService(serviceName);
    setConsultationOpen(true);
  };

  const allServices: DetailedServiceItem[] = [
    ...constructionServices,
    ...designPlanningServices,
  ];

  const bentoSpanClasses = [
    "md:col-span-2",
    "col-span-1",
    "col-span-1",
    "md:col-span-2",
    "col-span-1",
    "col-span-1",
    "col-span-1",
    "md:col-span-2",
    "col-span-1",
  ];

  const runnableServiceCards: RunnableServiceCardItem[] = allServices.map((service) => {
    const meta = serviceMorphMetadata[service.id];

    return {
      id: service.id,
      number: service.number,
      title: service.title,
      subtitle: `${service.number} • ${service.badgeTag}`,
      synopsis: service.description,
      stats: meta?.stats || [
        { value: service.number, label: "Service" },
        { value: "Salem", label: "Location" },
        { value: "Turnkey", label: "Support" },
      ],
      scenes: meta?.scenes || [
        { src: service.image, alt: `${service.title} - Sashti Construction Salem` },
      ],
      ctaLabel: meta?.ctaLabel || "Explore",
      onAction: () => {
        router.push(service.detailHref || `/services/${service.id}`);
      },
    };
  });

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      
      {/* 1. First Navbar (Same as Homepage) */}
      <Navbar onOpenConsultation={() => handleOpenConsultation()} />

      <main className="flex-1">
        
        {/* ========================================================
            2. HERO CAROUSEL SECTION (Matching Homepage Hero UI)
           ======================================================== */}
        <PageHero
          eyebrow="CONSTRUCTION AND DESIGN SERVICES IN SALEM"
          titlePrefix="Complete Construction Solutions for"
          titleHighlight="Your Dream Property"
          description="At Sashti Construction, we provide comprehensive construction and design services in Salem to help homeowners, property owners and businesses turn their ideas into functional, well-planned spaces."
          backgroundImage="/images/hero-clarity-2.jpg"
          imageAlt="Sashti Construction - Construction and Design Services in Salem"
          slides={[
            { image: "/images/hero-clarity-2.jpg", title: "Premier Commercial Complexes & Office Construction" },
            { image: "/images/hero-clarity-1.jpg", title: "Luxury Residential & Villa Construction in Salem" },
            { image: "/images/hero-clarity-3.jpg", title: "Architectural Planning, 2D/3D Elevations & Interior Design" },
          ]}
          primaryCtaLabel="Explore Our Services"
          primaryTargetId="our-construction-services"
          secondaryCtaLabel="Get a Free Consultation"
          onSecondaryClick={() => handleOpenConsultation()}
        />


        {/* ========================================================
            3. SERVICE OVERVIEW & QUICK JUMP DIRECTORY (Directly below Hero)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              
              {/* Left Column: Complete Intro Overview Copy */}
              <motion.div
                className="lg:col-span-6 space-y-5"
                initial={{ opacity: 0, x: -70 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Planning to Execution in Salem</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Organized Solutions From Planning to Execution
                </h2>

                <div className="space-y-4 text-base text-slate-700 leading-relaxed">
                  <p className="border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800">
                    Whether you are planning to build a new house, develop a commercial property, redesign your interiors or prepare architectural plans, our services are designed to support your project requirements from planning to execution.
                  </p>
                  <p className="text-slate-600">
                    Every construction project begins with a vision. Understanding your requirements, available space, budget, design preferences and intended purpose helps us discuss suitable solutions for your property. We focus on practical planning, functionality, design considerations and clear communication to make your construction journey more organized.
                  </p>
                </div>
              </motion.div>

              {/* Right Column: 3-Image Collage Showcase Layout */}
              <motion.div
                className="lg:col-span-6"
                initial={{ opacity: 0, x: 70 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-col gap-4 sm:gap-5">
                  
                  {/* 1. Top Wide Panoramic Showcase Card */}
                  <div className="relative aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border-2 border-slate-100 group bg-slate-900">
                    <Image
                      src="/images/hero-new-1.jpg"
                      alt="Sashti Construction - Comprehensive Construction and Design Services"
                      fill
                      quality={95}
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f5a623] text-slate-950 font-bold text-[11px] uppercase tracking-wider mb-1 shadow-sm">
                          9 Specialized Disciplines • Salem
                        </span>
                        <p className="text-sm font-bold text-white drop-shadow-md">
                          Civil Execution, Architecture, Interior &amp; Vastu Under One Roof
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 text-[#f5a623] hidden sm:block shrink-0">
                        <Home className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* 2. Bottom Row: 2 Cards Side-by-Side */}
                  <div className="grid grid-cols-2 gap-4 sm:gap-5">
                    
                    {/* Bottom Left: Architectural & 2D/3D Planning */}
                    <div className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-2 border-slate-100 group bg-slate-900">
                      <Image
                        src="/images/service-architectural.jpg"
                        alt="Architectural Planning, 2D and 3D Elevations in Salem"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-xs font-bold text-amber-300 drop-shadow block">
                          Architectural &amp; 2D/3D Plans
                        </span>
                        <span className="text-[11px] text-slate-200">Vastu &amp; Functional Layouts</span>
                      </div>
                    </div>

                    {/* Bottom Right: Interior & Turnkey Execution */}
                    <div className="relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border-2 border-slate-100 group bg-slate-900">
                      <Image
                        src="/images/service-interior-modular.jpg"
                        alt="Modern Interior Designing and Turnkey Execution in Salem"
                        fill
                        quality={95}
                        unoptimized
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-xs font-bold text-amber-300 drop-shadow block">
                          Turnkey Build &amp; Interiors
                        </span>
                        <span className="text-[11px] text-slate-200">Residential &amp; Commercial</span>
                      </div>
                    </div>

                  </div>

                </div>
              </motion.div>

            </div>

          </div>
        </section>


        {/* ========================================================
            3.5 ALL 9 SERVICES INTERACTIVE BENTO IMAGE SHOWCASE (Direct Links to Detailed Pages)
           ======================================================== */}
        <section
          className="py-16 sm:py-20 bg-white relative overflow-hidden border-b border-slate-200/80"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {allServices.map((srv, idx) => (
                <Link
                  key={srv.id}
                  href={srv.detailHref || `/services/${srv.id}`}
                  className={`${bentoSpanClasses[idx] || "col-span-1"} min-h-[260px] md:min-h-[300px] bg-slate-900 rounded-2xl relative overflow-hidden group shadow-md hover:shadow-2xl transition-all border border-slate-200 hover:border-amber-400 block`}
                >
                  <Image
                    src={srv.image}
                    alt={`${srv.title} - Sashti Construction Salem`}
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/10 z-10 flex flex-col justify-end p-5 sm:p-6 transition-all duration-300 group-hover:from-slate-950">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                      {srv.badgeTag}
                    </span>
                    <h3
                      className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {srv.title}
                    </h3>
                    <div className="inline-flex items-center gap-1.5 text-xs text-amber-300 font-semibold group-hover:translate-x-1.5 transition-transform">
                      <span>Click to view details</span>
                      <span className="text-amber-400 font-bold">→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>


        {/* ========================================================
            4. OUR CONSTRUCTION SERVICES (All 9 Services in Runnable Movement Stage with ReadingMorphCard)
           ======================================================== */}
        <section id="our-construction-services" className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <Building2 className="w-4 h-4 text-[#f5a623]" />
                <span>Core Structural & Civil Execution</span>
              </div>
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Our Construction Services
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Complete execution across all 9 construction, residential, commercial, contracting, interior, architectural, 2D/3D planning, and Vastu solutions in Salem.
              </p>
            </motion.div>
          </div>

          <div className="relative z-10">
            <ServicesRunnableStage items={runnableServiceCards} />
          </div>
        </section>


        {/* ========================================================
            6. OUR APPROACH TO CONSTRUCTION AND DESIGN
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            {/* Centered Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Structured Workflow</span>
              </div>

              <h2
                className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Our Approach to Construction and Design
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We believe every project deserves proper attention, planning and communication. Our approach is centred on understanding customer requirements and discussing practical solutions according to the project scope.
              </p>
            </motion.div>

            {/* Horizontal 5-Step Circular Workflow Row */}
            <div className="relative">
              {/* Connecting Horizontal Line on Desktop */}
              <div
                className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-amber-200/70 via-[#F9AE2A]/45 to-amber-200/70 pointer-events-none z-0"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-5 relative z-10">
                {approachSteps.map((item, sIdx) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: sIdx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Circular Photo + Top-Right Number Badge */}
                    <div className="relative w-32 h-32 rounded-full bg-white p-1.5 shadow-[0_12px_30px_rgba(10,25,49,0.1)] border border-slate-100 transition-transform duration-300 group-hover:scale-105">
                      <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          quality={95}
                          unoptimized
                          className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      <span className="absolute top-0 right-1 w-8 h-8 rounded-full bg-[#0a1931] text-white font-bold text-xs flex items-center justify-center shadow-md ring-2 ring-white z-20">
                        {sIdx + 1}
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3
                      className="mt-5 mb-2 text-base sm:text-[17px] font-extrabold text-[#0a1931] group-hover:text-[#e09210] transition-colors leading-snug"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {item.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-[235px]">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </section>


        {/* ========================================================
            7. WHY CHOOSE SASHTI CONSTRUCTION?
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
                Practical & Customer-Focused Building Solutions
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Choosing the right construction and design partner is an important decision. At Sashti Construction, we aim to provide a practical and customer-focused approach to building and design projects.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* 6 Feature Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseItems.map((item, wIdx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={wIdx}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: wIdx * 0.07 }}
                      className="p-5 bg-white/5 border border-white/10 hover:border-[#F9AE2A]/60 hover:bg-white/10 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-9 h-9 bg-amber-500/20 text-[#F9AE2A] flex items-center justify-center mb-3">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3
                          className="text-sm sm:text-base font-bold text-white mb-1.5"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Supporting Architectural Image + Goal Note */}
              <motion.div
                className="lg:col-span-5"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden border-2 border-white/15 shadow-2xl bg-slate-900 group">
                  <Image
                    src="/images/hero-new-3.jpg"
                    alt="Sashti Construction Quality Assurance and Modern Architecture"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-5 bg-[#031A3E]/95 border border-[#F9AE2A]/35 backdrop-blur-md">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#F9AE2A] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
                        Our goal is to help you approach your project with better clarity and suitable solutions for your building requirements.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

          </div>
        </section>


        {/* ========================================================
            8. CONSTRUCTION AND DESIGN SERVICES ACROSS SALEM
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Interactive Animated Salem Map & Connected Plot Network */}
              <motion.div
                className="lg:col-span-6"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <SalemServiceMapVisual
                  activeZone={activeSalemZone}
                  onSelectZone={setActiveSalemZone}
                  isInteracting={isMapInteracting}
                  onInteractingChange={setIsMapInteracting}
                />
              </motion.div>

              {/* Right Content */}
              <motion.div
                className="lg:col-span-6 space-y-6"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>Serving Salem & Nearby Regions</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Construction and Design Services Across Salem
                </h2>

                <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                  <p>
                    <strong className="text-slate-900 font-semibold">Sashti Construction</strong> serves customers looking for construction and design solutions in Salem and surrounding areas. Whether you are planning a residential house, commercial property, interior project, architectural layout, 2D or 3D plan, or Vastu-based building layout, our team can discuss your requirements and help you identify the services suitable for your project.
                  </p>
                  <p>
                    From initial ideas to planning and construction requirements, we aim to make your project discussions straightforward and customer-focused.
                  </p>
                </div>
              </motion.div>

            </div>

          </div>
        </section>


        {/* ========================================================
            9. FREQUENTLY ASKED QUESTIONS (All 8 Service FAQs + Image)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-slate-50 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <HelpCircle className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Service Inquiries & Clarity</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Frequently Asked Questions
              </h2>

              <p className="text-sm sm:text-base text-slate-600">
                Common questions about our construction, residential & commercial building, 2D/3D planning, Vastu, and quotation process in Salem.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              
              {/* Left Sticky Architectural Visual */}
              <motion.div
                className="lg:col-span-5 lg:sticky lg:top-28"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl border-2 border-white bg-slate-900 group">
                  <Image
                    src="/images/service-engineer-salem.jpg"
                    alt="Sashti Construction Salem Project Consultation"
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white p-4 bg-[#031A3E]/95 border border-white/15">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                      Have Specific Plot Questions?
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 mb-3">
                      Share your plot dimensions or design preferences with our engineering team.
                    </p>
                    <button
                      onClick={() => handleOpenConsultation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F9AE2A] hover:underline cursor-pointer"
                    >
                      <span>Request Free Site Evaluation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: 8 Interactive Accordion Questions */}
              <div className="lg:col-span-7 space-y-3.5">
                {serviceFaqs.map((faq, idx) => {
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
                              isOpen ? "bg-[#f5a623] text-slate-950" : "bg-slate-100 text-slate-600"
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
            10. LET'S DISCUSS YOUR CONSTRUCTION PROJECT (Final CTA Banner)
           ======================================================== */}
        <section className="py-16 sm:py-24 bg-[#F9AE2A] text-[#031A3E] relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#031A3E]/10 border border-[#031A3E]/25 text-[#031A3E] font-bold text-xs uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#031A3E]" />
              <span>Ready to Begin?</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl font-black text-[#031A3E] tracking-tight leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Let&apos;s Discuss Your Construction Project
            </h2>

            <div className="space-y-3 text-base sm:text-lg text-slate-950 font-medium max-w-2xl mx-auto leading-relaxed">
              <p>
                Whether you are planning a new house, commercial building, interior project, architectural plan, 2D or 3D design, or Vastu-based layout, Sashti Construction is ready to discuss your requirements.
              </p>
              <p className="text-slate-900 font-normal text-sm sm:text-base">
                Explore our services and find the right starting point for your project. Get in touch with our team to discuss your ideas, property details and expectations.
              </p>
              <p
                className="text-base sm:text-lg font-extrabold text-[#031A3E] pt-2 tracking-wide"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Sashti Construction – Construction and Design Solutions for Your Vision.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-xl transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
              >
                <span>ENQUIRE ABOUT OUR SERVICES</span>
                <ArrowRight className="w-4 h-4 text-[#F9AE2A] shrink-0" />
              </Link>

              <a
                href="tel:+918098030257"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-4 bg-white/85 hover:bg-white text-[#031A3E] font-bold text-xs sm:text-[13px] uppercase tracking-wider border border-[#031A3E]/25 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#031A3E] shrink-0" />
                <span>CALL US TODAY</span>
              </a>
            </div>
          </motion.div>
        </section>

      </main>

      {/* 11. Shared Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* 12. Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultService={consultationDefaultService}
      />

    </div>
  );
}
