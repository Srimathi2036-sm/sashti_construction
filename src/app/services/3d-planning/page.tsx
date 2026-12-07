"use client";

import React from "react";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export default function ThreeDPlanningPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceName: "3D Planning",
        heroEyebrow: "3D ELEVATION & VISUALIZATION IN SALEM",
        heroTitlePrefix: "Visualise Your Dream Building",
        heroTitleHighlight: "Before Pouring Concrete",
        heroDescription:
          "See your building's architectural look, materials, balcony projections, colour palette and lighting in realistic 3D visualization before construction begins.",
        heroImage: "/images/hero-clarity-3.jpg",
        heroSlides: [
          {
            image: "/images/hero-clarity-3.jpg",
            title: "Photorealistic 3D Exterior Elevations in Salem",
          },
          {
            image: "/images/hero-1.jpg",
            title: "Day & Evening Lighting Architectural Renders",
          },
          {
            image: "/images/realestate-villa.jpg",
            title: "Contemporary Duplex & Commercial Facade Design",
          },
        ],
        heroPrimaryLabel: "Explore 3D Visualization",
        overviewBadge: "Exterior 3D Visualization",
        overviewTitle: "See Every Angle & Material Detail Through 3D Planning",
        overviewParagraphs: [
          "Visualise your building design before construction through 3D planning. Three-dimensional architectural views help you clearly understand the proposed structure, exterior appearance, spatial balance and design possibilities.",
          "Instead of guessing how a facade, balcony railing, cladding stone or exterior paint palette will look once built, realistic 3D renders let you review every design element and refine preferences early.",
          "Whether planning a contemporary villa, duplex home or modern commercial complex in Salem, 3D clarity ensures complete confidence prior to construction.",
        ],
        overviewImage: "/images/hero-clarity-3.jpg",
        overviewImageLabel: "Photorealistic Previews",
        overviewImageTitle: "Exterior Lighting, Textures & Depth Clarity",
        inclusionsTitle: "3D Planning Highlights:",
        inclusions: [
          "Realistic 3D front & perspective exterior views",
          "Modern, contemporary & classic elevation styles",
          "Exterior texture, stone & wood cladding options",
          "Balcony glass, MS railing & pergola detailing",
          "Compound wall & main gate facade styling",
          "Architectural colour palette comparisons",
          "Evening warm profile & facade lighting preview",
          "Matched accurately to approved 2D floor plans",
        ],
        cardsEyebrow: "3D Design Styles",
        cardsTitle: "Confident Exterior Decisions Before Site Work",
        cardsSubtitle:
          "Tailored 3D visualizations across residential villas, duplex homes and commercial storefronts.",
        cards: [
          {
            number: "01",
            title: "Residential Villa & Duplex 3D Views",
            tag: "Home Exteriors",
            image: "/images/realestate-villa.jpg",
            paragraphs: [
              "Preview porch depth, sit-out canopies, upper-floor balconies, louvres and double-height glazing in true perspective.",
              "Balance beauty with durable exterior finishes suited for Salem's climate.",
            ],
            points: [
              "Modern box, sloped-roof & fusion styles",
              "Terrace garden & sit-out elevation integration",
              "Balanced front compound & gate proportions",
            ],
          },
          {
            number: "02",
            title: "Commercial Building 3D Facades",
            tag: "Showrooms & Offices",
            image: "/images/service-commercial-modern.jpg",
            paragraphs: [
              "Showcase curtain glazing, ACP cladding, signage placement zones and welcoming entry lobbies to attract customers.",
              "Designed for high street visibility and practical maintenance.",
            ],
            points: [
              "Glass, ACP & modern facade composition",
              "Dedicated signage & brand display zones",
              "Street-level entry & parking clarity",
            ],
          },
          {
            number: "03",
            title: "Textures, Colours & Lighting Preview",
            tag: "Material Clarity",
            image: "/images/hero-1.jpg",
            paragraphs: [
              "Test paint combinations, stone cladding, wood soffits and exterior warm architectural lighting before buying materials.",
              "Avoid mismatched facade finishes during painting stage.",
            ],
            points: [
              "Realistic material & finish comparison",
              "Daytime & evening illuminated perspectives",
              "Clear execution reference for site masons",
            ],
          },
        ],
        whyEyebrow: "Why 3D Visualization",
        whyTitle: "Make Design Choices Without Guesswork",
        whyItems: [
          {
            title: "Instant Family & Stakeholder Clarity",
            description:
              "Everyone can understand a 3D render effortlessly compared to reading flat technical blueprints alone.",
          },
          {
            title: "Save Money on Material Trial & Error",
            description:
              "Preview tile cladding, exterior paint shades and railings digitally before purchasing on site.",
          },
          {
            title: "Matched to Your Real Plot & Budget",
            description:
              "Elevations are designed practically around actual slab lines and cost-effective construction detailing.",
          },
          {
            title: "Clear Guidance for Site Execution",
            description:
              "Contractors and plastering teams receive exact proportions, band depths and groove alignments.",
          },
          {
            title: "Cohesive Exterior-to-Interior Look",
            description:
              "Align exterior architectural character seamlessly with your planned interior styling.",
          },
        ],
        processEyebrow: "3D Workflow",
        processTitle: "Our 3D Planning Process",
        processSteps: [
          {
            step: "01",
            title: "2D Plan & Style Reference Review",
            description:
              "Review your floor plans along with your preferred architectural styles and budget.",
          },
          {
            step: "02",
            title: "3D Structural Massing",
            description:
              "Build accurate 3D geometry matching slab levels, window openings and balconies.",
          },
          {
            step: "03",
            title: "Facade Detailing & Textures",
            description:
              "Apply architectural elements, louvers, railings, textures and colour combinations.",
          },
          {
            step: "04",
            title: "Review & Design Refinements",
            description:
              "Share realistic previews, gather your feedback and fine-tune exterior details.",
          },
          {
            step: "05",
            title: "Final High-Resolution Renders",
            description:
              "Deliver final 3D elevation visuals with working alignment for smooth execution.",
          },
        ],
        faqsTitle: "3D Planning FAQs",
        faqs: [
          {
            number: "01",
            question: "Do I need a 2D floor plan before ordering a 3D elevation?",
            answer:
              "Yes, a 2D layout helps make sure the 3D exterior matches your exact room windows, staircases and slab heights. If needed, we prepare both.",
          },
          {
            number: "02",
            question: "Can I see different colour options in 3D?",
            answer:
              "Yes. We can discuss exterior paint shades, stone textures and wood accents to find the look you prefer.",
          },
          {
            number: "03",
            question: "Are the 3D elevation elements practical to construct on site?",
            answer:
              "Yes. Our civil and design teams plan practical cantilevered bands, grooves and claddings that stay clean and durable over time.",
          },
          {
            number: "04",
            question: "Do you offer 3D planning for commercial shops and offices?",
            answer:
              "Yes. We create 3D exterior elevations for retail shops, commercial complexes, showrooms and office buildings.",
          },
          {
            number: "05",
            question: "Can an existing building's front elevation be remodeled in 3D?",
            answer:
              "Yes. We can prepare 3D renovation elevation views for upgrading existing houses and commercial fronts in Salem.",
          },
          {
            number: "06",
            question: "How do I get started with 3D planning?",
            answer:
              "Book a consultation or call +91 80980 30257 and share your 2D plan or plot dimensions.",
          },
        ],
        ctaBadge: "See Before You Build",
        ctaTitle: "Bring Your Building Vision to Life in 3D",
        ctaDescription:
          "Request photorealistic 3D architectural visualization from Sashti Construction in Salem to finalize your exterior design confidently.",
        ctaButtonLabel: "REQUEST 3D PLANNING QUOTATION",
      }}
    />
  );
}
