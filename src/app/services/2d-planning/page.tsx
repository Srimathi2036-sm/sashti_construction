"use client";

import React from "react";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export default function TwoDPlanningPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceName: "2D Planning",
        heroEyebrow: "2D FLOOR & ELEVATION PLANNING IN SALEM",
        heroTitlePrefix: "Precision 2D Blueprints for",
        heroTitleHighlight: "Clear Spatial Understanding",
        heroDescription:
          "Understand every wall, room dimension, door swing, window placement and furniture proportion clearly through detailed 2D building plans before construction begins.",
        heroImage: "/images/service-elevation.jpg",
        heroSlides: [
          {
            image: "/images/service-elevation.jpg",
            title: "Accurate 2D Floor & Dimension Drawings in Salem",
          },
          {
            image: "/images/service-architectural.jpg",
            title: "Scaled Spatial Blueprints for Homes & Commercial Builds",
          },
          {
            image: "/images/hero-new-2.jpg",
            title: "Clean Pre-Build Review & Working Drawings",
          },
        ],
        heroPrimaryLabel: "Explore 2D Planning",
        overviewBadge: "Detailed Floor Blueprints",
        overviewTitle: "Visualize Room Proportions Clearly With 2D Plans",
        overviewParagraphs: [
          "Understand your proposed building layout through accurate 2D plans. Our 2D planning service helps visualise the arrangement of rooms, walls, doors, windows, dimensions and available space.",
          "Scaled 2D floor plans provide a practical, unmistakable reference for discussing layouts with family or business partners, comparing furniture clearances, estimating quantities and planning the next stages of construction.",
          "With clear dimensional drawings on paper, site engineers and contractors can mark out foundations and walls with millimeter precision.",
        ],
        overviewImage: "/images/service-elevation.jpg",
        overviewImageLabel: "Dimensional Precision",
        overviewImageTitle: "Complete Scaled Room & Wall Layouts",
        inclusionsTitle: "What Our 2D Plans Cover:",
        inclusions: [
          "Complete floor-by-floor 2D layouts",
          "Exact internal & external room dimensions",
          "Door & window openings with sizes",
          "Furniture & fixture scale placement",
          "Staircase tread, riser & landing layouts",
          "Parking, setback & compound boundary lines",
          "Kitchen counter & sanitary fixture layouts",
          "Clean reference for budgeting & execution",
        ],
        cardsEyebrow: "2D Drawing Clarity",
        cardsTitle: "Every Measurement Mapped Before You Build",
        cardsSubtitle:
          "Clear 2D documentation removes guesswork for owners, architects and site teams alike.",
        cards: [
          {
            number: "01",
            title: "Scaled Floor Plans",
            tag: "Room Proportions",
            image: "/images/service-elevation.jpg",
            paragraphs: [
              "Review exact carpet areas, wall thicknesses and clear floor space for living rooms, bedrooms, kitchens, toilets and balconies.",
              "See how real furniture fits before any wall is built.",
            ],
            points: [
              "Accurate feet/inches or metric dimensions",
              "Clear passage & clearance verification",
              "Ground + upper floor coordination",
            ],
          },
          {
            number: "02",
            title: "2D Front & Side Elevations",
            tag: "Facade Proportions",
            image: "/images/service-architectural.jpg",
            paragraphs: [
              "Understand floor-to-floor slab heights, lintel levels, sill heights, parapet lines and architectural projections in crisp 2D elevation views.",
              "Helps lock down exterior proportions cleanly.",
            ],
            points: [
              "Clear floor & ceiling height markers",
              "Window, balcony & pergola alignments",
              "Foundation plinth height indication",
            ],
          },
          {
            number: "03",
            title: "Construction-Ready Coordination",
            tag: "Site Reference",
            image: "/images/service-construction.jpg",
            paragraphs: [
              "2D plans serve as the practical backbone for column marking, electrical switches, plumbing shafts and accurate material takeoffs.",
              "Eliminates costly misunderstandings on site.",
            ],
            points: [
              "Reliable centerline & masonry reference",
              "Clear window schedule & door sizing",
              "Accurate quotation & BOQ preparation",
            ],
          },
        ],
        whyEyebrow: "Why 2D Planning Matters",
        whyTitle: "Practical Benefits of Scaled 2D Drawings",
        whyItems: [
          {
            title: "Easy Layout Comparison",
            description:
              "Compare two or three room arrangement options side by side to choose the most comfortable flow.",
          },
          {
            title: "Furniture Fit Confidence",
            description:
              "Confirm bed sizes, sofa arrangements, dining tables and wardrobes fit naturally without cramped walkways.",
          },
          {
            title: "Accurate Material Estimation",
            description:
              "Exact dimensions allow realistic calculation of steel, cement, tiles, doors and paint quantities.",
          },
          {
            title: "Vastu Direction Clarity",
            description:
              "Verify compass directions, room quadrants and entrance positions cleanly on a flat 2D grid.",
          },
          {
            title: "Seamless 3D Upgrade Path",
            description:
              "Finalized 2D plans transition directly into 3D exterior modeling and interior designing.",
          },
        ],
        processEyebrow: "Blueprint Workflow",
        processTitle: "How We Prepare Your 2D Plan",
        processSteps: [
          {
            step: "01",
            title: "Measure Plot & Requirements",
            description:
              "Collect exact plot dimensions, road orientation, floor count and room list.",
          },
          {
            step: "02",
            title: "Draft Initial 2D Options",
            description:
              "Create scaled floor plan concepts balancing circulation, light and Vastu.",
          },
          {
            step: "03",
            title: "Review With Furniture Scale",
            description:
              "Verify practical room comfort, door swings and kitchen/bath ergonomics.",
          },
          {
            step: "04",
            title: "Finalize Dimensions & Elevations",
            description:
              "Lock final wall sizes, window placements and 2D exterior level markers.",
          },
          {
            step: "05",
            title: "Handover Ready for Next Stage",
            description:
              "Use finalized 2D drawings for 3D visualization, estimation and site execution.",
          },
        ],
        faqsTitle: "2D Planning FAQs",
        faqs: [
          {
            number: "01",
            question: "What is included in a 2D house plan?",
            answer:
              "A 2D plan displays scaled top-down layouts of all rooms, wall locations, dimensions, doors, windows, stairs and furniture flow.",
          },
          {
            number: "02",
            question: "Can I adjust room sizes after seeing the first 2D draft?",
            answer:
              "Yes. Reviewing and fine-tuning room dimensions in the 2D stage is the easiest and most economical time to make adjustments.",
          },
          {
            number: "03",
            question: "Do you provide 2D plans for both odd-shaped and standard plots?",
            answer:
              "Yes. We design custom 2D layouts tailored to rectangular, corner, narrow or irregular plot geometries across Salem.",
          },
          {
            number: "04",
            question: "Can 2D plans incorporate Vastu directions?",
            answer:
              "Yes. North orientation and Vastu room zones can be integrated directly into your 2D floor plans.",
          },
          {
            number: "05",
            question: "Can you upgrade my 2D plan to a 3D exterior elevation?",
            answer:
              "Yes. Once your 2D layout is finalized, our 3D planning service turns it into realistic exterior views.",
          },
          {
            number: "06",
            question: "How can I request a 2D plan in Salem?",
            answer:
              "Click request consultation or call +91 80980 30257 with your plot dimensions and project needs.",
          },
        ],
        ctaBadge: "Blueprints Made Simple",
        ctaTitle: "Get Clear 2D Plans for Your Property",
        ctaDescription:
          "Start your Salem home or commercial project with accurate, easy-to-read 2D floor and elevation plans from Sashti Construction.",
        ctaButtonLabel: "REQUEST 2D PLANNING QUOTATION",
      }}
    />
  );
}
