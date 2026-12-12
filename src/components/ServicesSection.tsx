"use client";

import React from "react";
import Link from "next/link";
import { LayoutGrid, Card } from "@/components/ui/layout-grid";
import { ArrowRight } from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  category: "construction" | "design" | "elevation";
  description: string;
  buttonLabel: string;
  image: string;
  href?: string;
  icon?: React.ReactNode;
  highlights: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "building-construction",
    title: "Building Construction",
    category: "construction",
    description:
      "Planning to build a new property? Sashti Construction provides building construction solutions based on your project requirements. We consider structural needs, space utilisation, materials and finishing preferences to help create a functional building suited to your objectives.",
    buttonLabel: "Explore Building Construction",
    href: "/building-construction-company-salem/",
    image: "/images/service-construction.jpg",
    highlights: [],
  },
  {
    id: "residential-construction",
    title: "Residential Building Construction",
    category: "construction",
    description:
      "Build a home that suits your lifestyle and future needs. We focus on functional layouts, thoughtful planning and quality-driven construction for comfortable residential spaces.",
    buttonLabel: "Explore Residential Construction",
    href: "/residential-construction-company-salem/",
    image: "/images/realestate-villa.jpg",
    highlights: [],
  },
  {
    id: "commercial-construction",
    title: "Commercial Building Construction",
    category: "construction",
    description:
      "Develop practical and professionally designed commercial spaces that support your business operations, customer experience and long-term requirements.",
    buttonLabel: "Explore Commercial Construction",
    href: "/commercial-construction-company-salem/",
    image: "/images/hero-commercial.jpg",
    highlights: [],
  },
  {
    id: "interior-designing",
    title: "Interior Designing",
    category: "design",
    description:
      "Enhance your living and working environments with well-planned interiors. We focus on aesthetics, lighting, furniture placement and efficient space utilisation.",
    buttonLabel: "Explore Interior Designing",
    href: "/interior-design-construction-company-salem/",
    image: "/images/service-interior.jpg",
    highlights: [],
  },
  {
    id: "architectural-planning",
    title: "Architectural Planning",
    category: "design",
    description:
      "Give your project a strong foundation with carefully considered architectural plans. We focus on layouts, functionality, ventilation and effective use of available space.",
    buttonLabel: "Explore Architectural Planning",
    href: "/services/",
    image: "/images/service-architectural.jpg",
    highlights: [],
  },
  {
    id: "2d-elevation-planning",
    title: "2D Elevation Planning",
    category: "elevation",
    description:
      "Understand your building's exterior design through detailed 2D elevation drawings. Visualise proportions, structural arrangements and architectural elements before construction.",
    buttonLabel: "Explore 2D Elevation Planning",
    href: "/services/",
    image: "/images/service-elevation.jpg",
    highlights: [],
  },
  {
    id: "3d-elevation-planning",
    title: "3D Elevation Planning",
    category: "elevation",
    description:
      "Visualise your future building with detailed 3D elevation designs. Explore exterior colours, textures, architectural styles and design possibilities before finalising your project.",
    buttonLabel: "Explore 3D Elevation Planning",
    href: "/services/",
    image: "/images/hero-clarity-3.jpg",
    highlights: [],
  },
  {
    id: "vastu-plan-services",
    title: "Vastu Plan Services",
    category: "design",
    description:
      "Plan your home or commercial property with Vastu-based layout considerations. We help incorporate traditional Vastu principles into building layouts, including room positioning, entrance orientation and space arrangements, while considering practical requirements and architectural design.",
    buttonLabel: "Explore Vastu Planning",
    href: "/services/",
    image: "/images/service-villa-luxury.jpg",
    highlights: [],
  },
];

interface ServicesSectionProps {
  onSelectService?: (service: ServiceItem) => void;
}

export default function ServicesSection({}: ServicesSectionProps) {
  const renderDetailContent = (service: ServiceItem) => {
    return (
      <div className="space-y-4 p-4 sm:p-6 text-left">
        <h3
          className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {service.title}
        </h3>

        <p
          className="text-xs sm:text-sm text-slate-200 leading-relaxed"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {service.description}
        </p>

        <div className="pt-2">
          <Link
            href={service.href || "/services/"}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <span>{service.buttonLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-950 stroke-[3]" />
          </Link>
        </div>
      </div>
    );
  };

  const layoutCards: Card[] = [
    {
      id: 1,
      title: "Building Construction",
      category: "Turnkey Execution",
      className: "md:col-span-2",
      thumbnail: "/images/service-construction.jpg",
      content: renderDetailContent(servicesData[0]),
    },
    {
      id: 2,
      title: "Residential Building Construction",
      category: "Villas & Homes",
      className: "col-span-1",
      thumbnail: "/images/realestate-villa.jpg",
      content: renderDetailContent(servicesData[1]),
    },
    {
      id: 3,
      title: "Commercial Building Construction",
      category: "Retail & Offices",
      className: "col-span-1",
      thumbnail: "/images/hero-commercial.jpg",
      content: renderDetailContent(servicesData[2]),
    },
    {
      id: 4,
      title: "Interior Designing",
      category: "Modular & Aesthetics",
      className: "md:col-span-2",
      thumbnail: "/images/service-interior.jpg",
      content: renderDetailContent(servicesData[3]),
    },
    {
      id: 5,
      title: "Architectural Planning",
      category: "Layouts & Ventilation",
      className: "md:col-span-2",
      thumbnail: "/images/service-architectural.jpg",
      content: renderDetailContent(servicesData[4]),
    },
    {
      id: 6,
      title: "2D Elevation Planning",
      category: "Exterior Drawings",
      className: "col-span-1",
      thumbnail: "/images/service-elevation.jpg",
      content: renderDetailContent(servicesData[5]),
    },
    {
      id: 7,
      title: "3D Elevation Planning",
      category: "Photorealistic 3D",
      className: "col-span-1",
      thumbnail: "/images/hero-clarity-3.jpg",
      content: renderDetailContent(servicesData[6]),
    },
    {
      id: 8,
      title: "Vastu Plan Services",
      category: "Vastu & Layouts",
      className: "md:col-span-2",
      thumbnail: "/images/service-villa-luxury.jpg",
      content: renderDetailContent(servicesData[7]),
    },
  ];

  return (
    <section id="services" className="pt-20 lg:pt-28 pb-8 sm:pb-12 bg-slate-50 relative overflow-hidden">
      {/* Decorative background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0a1931 1px, transparent 1px), linear-gradient(90deg, #0a1931 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
            <span>Our Construction and Design Services</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#0a1931] tracking-tight leading-tight mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Complete Building Solutions Under One Roof
          </h2>

          <p
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            We offer a range of construction and design services to meet different property requirements. Our solutions focus on quality, functionality, design and effective space utilisation.
          </p>
        </div>

        {/* Interactive LayoutGrid Bento with all 8 Services */}
        <div className="w-full">
          <LayoutGrid cards={layoutCards} />
        </div>
      </div>
    </section>
  );
}
