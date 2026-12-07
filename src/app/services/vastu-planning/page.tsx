"use client";

import React from "react";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export default function VastuPlanningPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceName: "Vastu Planning",
        heroEyebrow: "VASTU PLANNING SERVICES IN SALEM",
        heroTitlePrefix: "Balanced Layouts Blending Vastu",
        heroTitleHighlight: "With Practical Modern Living",
        heroDescription:
          "Plan your home or commercial property with thoughtful layouts that respect Vastu principles alongside natural daylight, airflow and smart space utilisation in Salem.",
        heroImage: "/images/service-villa-luxury.jpg",
        heroSlides: [
          {
            image: "/images/service-villa-luxury.jpg",
            title: "Vastu-Compliant Residential Homes & Villas in Salem",
          },
          {
            image: "/images/service-architectural.jpg",
            title: "Harmonized Entrance, Kitchen & Room Orientation",
          },
          {
            image: "/images/hero-residential.jpg",
            title: "Practical Plot-Fit Layouts Without Compromising Comfort",
          },
        ],
        heroPrimaryLabel: "Explore Vastu Planning",
        overviewBadge: "Harmony & Space Balance",
        overviewTitle: "Practical Vastu Planning for Homes & Businesses",
        overviewParagraphs: [
          "Plan your home or commercial property with layouts that consider Vastu principles alongside practical space utilisation. Our Vastu planning service helps customers explore suitable room arrangements, entrance positioning, kitchen placement, bedrooms and key functional spaces based on plot dimensions and facing direction.",
          "Whether planning a new house, duplex villa or commercial building in Salem, we integrate Vastu considerations during the earliest planning stage so structural comfort, natural light and positive orientation work together effortlessly.",
          "Rather than rigid templates, every plan is carefully customized to your real plot facing, road alignment and family lifestyle.",
        ],
        overviewImage: "/images/service-villa-luxury.jpg",
        overviewImageLabel: "Oriented For Peace & Comfort",
        overviewImageTitle: "Custom East, North, West & South Facing Plans",
        inclusionsTitle: "Key Vastu Planning Aspects:",
        inclusions: [
          "Plot facing & main entrance orientation",
          "Kitchen & Agni-corner directional placement",
          "Master bedroom & family room zoning",
          "Pooja room, living & dining balance",
          "Staircase clockwise rotation & placement",
          "Underground sump, borewell & septic tank zones",
          "Overlapping sunlight & cross-ventilation flow",
          "Vastu-aligned layouts for shops & offices",
        ],
        cardsEyebrow: "Balanced Spatial Zoning",
        cardsTitle: "Vastu Principles Applied Practically",
        cardsSubtitle:
          "Thoughtful orientation across residential plots of every facing direction and commercial layouts.",
        cards: [
          {
            number: "01",
            title: "Residential Vastu Floor Planning",
            tag: "Houses & Villas",
            image: "/images/hero-residential.jpg",
            paragraphs: [
              "Arrange main doors, kitchen platforms, pooja rooms, master bedrooms, children's rooms and bathrooms harmoniously.",
              "Tailored for North, East, South and West facing Salem plots.",
            ],
            points: [
              "Auspicious entrance & compound gate zones",
              "Clean separation of wet & dry zones",
              "Sump, septic & overhead tank planning",
            ],
          },
          {
            number: "02",
            title: "Commercial Vastu Layouts",
            tag: "Offices & Shops",
            image: "/images/hero-commercial.jpg",
            paragraphs: [
              "Plan reception counters, owner cabins, cash desks, workstations and storage spaces to support smooth business operations.",
              "Welcoming entry flow paired with practical customer accessibility.",
            ],
            points: [
              "Welcoming main entry & showroom flow",
              "Owner cabin & billing counter orientation",
              "Pantry, electrical & utility placement",
            ],
          },
          {
            number: "03",
            title: "Architecture & Vastu Together",
            tag: "No Compromises",
            image: "/images/service-architectural.jpg",
            paragraphs: [
              "Many homeowners worry that following Vastu will mean cramped rooms or dark hallways. We balance both seamlessly.",
              "Every Vastu plan is drafted alongside proper ventilation, natural light and clean proportions.",
            ],
            points: [
              "Zero awkward corners or dark passages",
              "Full integration with 2D & 3D elevations",
              "Practical column framing & plumbing alignment",
            ],
          },
        ],
        whyEyebrow: "Why Sashti Vastu Planning",
        whyTitle: "Harmony Without Sacrificing Modern Comfort",
        whyItems: [
          {
            title: "Plot-Specific Custom Layouts",
            description:
              "Adapted thoughtfully to your exact site dimensions, road frontage and compass reading.",
          },
          {
            title: "All-Facing Plot Expertise",
            description:
              "Smart layout solutions whether your site faces North, East, South or West.",
          },
          {
            title: "Integrated Utilities Placement",
            description:
              "Water sumps, borewells, septic tanks, electrical boards and staircases planned cleanly upfront.",
          },
          {
            title: "Natural Airflow & Daylight Synergy",
            description:
              "Traditional directional placement naturally boosts morning sunlight and cross-breezes.",
          },
          {
            title: "Direct Build-Ready Documentation",
            description:
              "Layouts convert straight into scaled 2D construction drawings and 3D home visuals.",
          },
        ],
        processEyebrow: "Vastu Design Flow",
        processTitle: "Our Vastu Planning Process",
        processSteps: [
          {
            step: "01",
            title: "Compass Direction & Plot Survey",
            description:
              "Verify exact plot facing, angles, road layout and neighboring context.",
          },
          {
            step: "02",
            title: "Requirement & Preference Discussion",
            description:
              "Understand bedroom count, kitchen style, pooja preference and parking needs.",
          },
          {
            step: "03",
            title: "Vastu Grid & Room Zoning",
            description:
              "Map entrances, rooms, utilities and stairways onto a practical Vastu-balanced grid.",
          },
          {
            step: "04",
            title: "Review & Comfort Optimization",
            description:
              "Refine sizes, lighting, furniture fit and circulation with your family.",
          },
          {
            step: "05",
            title: "Final Blueprints & Execution Support",
            description:
              "Proceed confidently to 2D blueprints, 3D elevation design and site construction.",
          },
        ],
        faqsTitle: "Vastu Planning FAQs",
        faqs: [
          {
            number: "01",
            question: "Can you plan a comfortable Vastu home on a South or West facing plot?",
            answer:
              "Yes. With proper entrance positioning and room zoning, South and West facing plots can be planned with comfortable layouts and Vastu harmony.",
          },
          {
            number: "02",
            question: "Do Vastu plans cover sump, borewell and septic tank placement?",
            answer:
              "Yes. Along with interior rooms, outdoor elements such as compound gates, sumps, septic tanks and staircases are planned carefully.",
          },
          {
            number: "03",
            question: "Will Vastu planning affect the modern appearance of my house?",
            answer:
              "Not at all. A Vastu-aligned floor plan pairs effortlessly with modern 3D exterior elevations and contemporary interiors.",
          },
          {
            number: "04",
            question: "Do you offer Vastu planning for commercial shops and offices?",
            answer:
              "Yes. We prepare Vastu-aware commercial plans covering entrances, reception, workstations, cabins and utilities.",
          },
          {
            number: "05",
            question: "Can you review an existing plan for Vastu improvements?",
            answer:
              "Yes. Share your draft floor plan or plot measurements and we can discuss practical layout refinements before construction.",
          },
          {
            number: "06",
            question: "How do I book a Vastu planning consultation in Salem?",
            answer:
              "Request a consultation online or call +91 80980 30257 to share your plot location, facing direction and requirements.",
          },
        ],
        ctaBadge: "Harmonious Living",
        ctaTitle: "Plan Your Vastu-Aligned Property Today",
        ctaDescription:
          "Discuss your plot facing and layout goals with Sashti Construction in Salem for balanced Vastu and functional design.",
        ctaButtonLabel: "BOOK VASTU PLANNING CONSULTATION",
      }}
    />
  );
}
