"use client";

import React from "react";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export default function ArchitecturalPlanningPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceName: "Architectural Planning",
        heroEyebrow: "ARCHITECTURAL PLANNING SERVICES IN SALEM",
        heroTitlePrefix: "Thoughtful Layouts Designed Before",
        heroTitleHighlight: "Construction Begins",
        heroDescription:
          "Proper architectural planning establishes a functional, airy and efficient building layout before the first brick is laid. We consider plot dimensions, sunlight, ventilation, accessibility and long-term usability across Salem.",
        heroImage: "/images/service-architectural.jpg",
        heroSlides: [
          {
            image: "/images/service-architectural.jpg",
            title: "Precision Architectural Floor Planning in Salem",
          },
          {
            image: "/images/hero-clarity-3.jpg",
            title: "Optimized Daylight, Airflow & Space Utilisation",
          },
          {
            image: "/images/hero-new-3.jpg",
            title: "Custom Plans for Villas, Homes & Commercial Spaces",
          },
        ],
        heroPrimaryLabel: "Explore Architectural Planning",
        overviewBadge: "Functional Floor Layouts",
        overviewTitle: "Smart Architectural Planning Tailored to Your Plot",
        overviewParagraphs: [
          "Proper architectural planning helps establish a functional layout before construction begins. We consider plot dimensions, room arrangements, ventilation, natural lighting, accessibility and the intended use of the property.",
          "Our planning services help you explore layout possibilities and make informed decisions about your proposed building, ensuring every practical requirement and design consideration is resolved cleanly before construction.",
          "Whether designing a compact city plot or a spacious villa or commercial complex, thoughtful architecture saves space, improves comfort and optimizes structural efficiency.",
        ],
        overviewImage: "/images/service-architectural.jpg",
        overviewImageLabel: "Site-Responsive Architecture",
        overviewImageTitle: "Balanced Proportions, Light & Smooth Circulation",
        inclusionsTitle: "Architectural Planning Considerations:",
        inclusions: [
          "Plot dimension & setback analysis",
          "Room zoning & practical furniture clearances",
          "Natural daylighting & cross-ventilation flow",
          "Staircase, parking & circulation ergonomics",
          "Residential & commercial building layouts",
          "Future expansion & multi-floor flexibility",
          "Vastu-compatible spatial orientation",
          "Coordinated structural column grid alignment",
        ],
        cardsEyebrow: "Planning Disciplines",
        cardsTitle: "Architecture That Maximizes Every Square Foot",
        cardsSubtitle:
          "Practical spatial planning tailored to Salem plot sizes, climate and everyday living.",
        cards: [
          {
            number: "01",
            title: "Plot & Orientation Study",
            tag: "Site Analysis",
            image: "/images/service-architectural.jpg",
            paragraphs: [
              "Every plot has unique dimensions, road frontage, solar paths and airflow patterns. We analyze these factors before arranging rooms.",
              "Thoughtful orientation keeps living areas brighter and naturally cooler throughout the year.",
            ],
            points: [
              "Sun-path & prevailing wind alignment",
              "Road width, setback & entry optimization",
              "Smart utilization of narrow or corner plots",
            ],
          },
          {
            number: "02",
            title: "Functional Room Zoning",
            tag: "Living & Work Flow",
            image: "/images/service-elevation.jpg",
            paragraphs: [
              "Clear separation between public reception spaces, semi-private dining areas and quiet bedrooms or private cabins.",
              "Every corridor and utility zone is minimized to reduce wasted space.",
            ],
            points: [
              "Smooth movement between kitchen, dining & hall",
              "Privacy-focused bedroom placement",
              "Dedicated parking, utility & storage bays",
            ],
          },
          {
            number: "03",
            title: "Build-Ready Structural Synergy",
            tag: "Engineering Alignment",
            image: "/images/hero-new-2.jpg",
            paragraphs: [
              "Architectural layouts are aligned seamlessly with practical column grids and structural framing so execution remains cost-efficient.",
              "Smooth transition into 2D blueprints, 3D elevation renders and site execution.",
            ],
            points: [
              "Efficient structural span planning",
              "Aligned upper-floor plumbing & staircases",
              "Ready for 2D, 3D & Vastu refinements",
            ],
          },
        ],
        whyEyebrow: "Why Architectural Planning First",
        whyTitle: "Benefits of Pre-Build Architectural Clarity",
        whyItems: [
          {
            title: "Zero Wasted Carpet Area",
            description:
              "Smart room sizing and circulation design maximize usable living or commercial space on your plot.",
          },
          {
            title: "Natural Ventilation & Light",
            description:
              "Strategic window, shaft and balcony placements brighten rooms and reduce daytime heat.",
          },
          {
            title: "Prevent Costly On-Site Changes",
            description:
              "Finalizing layouts early avoids expensive wall breaking or layout revisions mid-construction.",
          },
          {
            title: "Integrated Vastu Compatibility",
            description:
              "Room zoning can effortlessly align with Vastu principles alongside practical comfort.",
          },
          {
            title: "Future-Ready Expandability",
            description:
              "Plan single-floor builds with structural stairs and provisions ready for upper floors later.",
          },
        ],
        processEyebrow: "Design Workflow",
        processTitle: "Our Architectural Planning Process",
        processSteps: [
          {
            step: "01",
            title: "Plot & Requirement Brief",
            description:
              "Understand plot measurements, facing direction, family or business needs and budget expectations.",
          },
          {
            step: "02",
            title: "Concept Zoning & Flow",
            description:
              "Explore preliminary room relationships, entry options, staircase placement and ventilation paths.",
          },
          {
            step: "03",
            title: "Layout Refinement",
            description:
              "Iterate and refine dimensions, doors, windows and Vastu preferences until the layout feels right.",
          },
          {
            step: "04",
            title: "Detailed Architectural Drawings",
            description:
              "Deliver clear floor plans integrated with 2D dimensions and 3D exterior planning options.",
          },
          {
            step: "05",
            title: "Execution Alignment",
            description:
              "Support handover into structural design, quotation estimation and site construction.",
          },
        ],
        faqsTitle: "Architectural Planning FAQs",
        faqs: [
          {
            number: "01",
            question: "What details do I need to start architectural planning?",
            answer:
              "Share your plot dimensions (length, width, road facing), location in Salem, number of floors planned and room requirements.",
          },
          {
            number: "02",
            question: "Can architectural plans follow Vastu principles?",
            answer:
              "Yes. Entrance, kitchen, pooja, master bedroom, staircase and utility placements can all be designed in harmony with Vastu guidelines.",
          },
          {
            number: "03",
            question: "Do you plan both residential and commercial buildings?",
            answer:
              "Yes. We prepare architectural floor plans for individual houses, duplex villas, rentals, offices and retail showrooms.",
          },
          {
            number: "04",
            question: "Can I request layout revisions before finalizing?",
            answer:
              "Yes. We review concepts together and refine room dimensions and flow before moving to final 2D/3D and construction stages.",
          },
          {
            number: "05",
            question: "How long does architectural planning take?",
            answer:
              "Initial layout concepts are typically ready within a few days after reviewing plot specifications and requirements.",
          },
          {
            number: "06",
            question: "Can Sashti Construction also build the planned design?",
            answer:
              "Yes. We provide complete planning-to-execution services in Salem so your design translates seamlessly on site.",
          },
        ],
        ctaBadge: "Plan With Clarity",
        ctaTitle: "Start Your Architectural Plan With Confidence",
        ctaDescription:
          "Discuss your plot size, layout ideas and space goals with Sashti Construction's planning team in Salem.",
        ctaButtonLabel: "BOOK ARCHITECTURAL PLANNING CALL",
      }}
    />
  );
}
