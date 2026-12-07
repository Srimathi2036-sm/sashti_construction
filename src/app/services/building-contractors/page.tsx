"use client";

import React from "react";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export default function BuildingContractorsPage() {
  return (
    <ServiceDetailTemplate
      config={{
        serviceName: "Building Contractors",
        heroEyebrow: "TRUSTED BUILDING CONTRACTORS IN SALEM",
        heroTitlePrefix: "Structured Execution & Site",
        heroTitleHighlight: "Supervision for Every Build",
        heroDescription:
          "Construction requires coordination, planning and attention to project specifications. Our building contractor services support your project with reliable supervision, skilled workmanship and clear stage-wise communication in Salem.",
        heroImage: "/images/service-engineer-salem.jpg",
        heroSlides: [
          {
            image: "/images/service-engineer-salem.jpg",
            title: "Dedicated On-Site Engineering & Supervision in Salem",
          },
          {
            image: "/images/service-construction.jpg",
            title: "Turnkey Residential & Commercial Civil Contracting",
          },
          {
            image: "/images/hero-new-2.jpg",
            title: "Transparent Material Standards & Timely Handover",
          },
        ],
        heroPrimaryLabel: "Explore Contracting Scope",
        overviewBadge: "Execution & Supervision",
        overviewTitle: "Reliable Building Contractor Services in Salem",
        overviewParagraphs: [
          "Construction requires coordination, planning and attention to project specifications. Our building contractor services support construction requirements through project coordination, supervision, workmanship considerations and communication.",
          "We discuss the scope of work, structural specifications, material expectations and timeline requirements upfront so homeowners and commercial property owners can proceed with confidence.",
          "From plot clearing and foundation trenching to RCC framing, masonry, plastering and final handover, every milestone is monitored systematically.",
        ],
        overviewImage: "/images/service-engineer-salem.jpg",
        overviewImageLabel: "Site Engineering Excellence",
        overviewImageTitle: "Daily Progress Tracking & Quality Supervision",
        inclusionsTitle: "Contracting Scope & Workmanship:",
        inclusions: [
          "Dedicated on-site civil supervision",
          "Clear stage-wise BOQ & scope planning",
          "IS-grade cement & TMT reinforcement checks",
          "Scheduled concrete curing & quality logs",
          "Plumbing, electrical & MEP coordination",
          "Skilled masonry, plastering & finishing teams",
          "Residential & commercial contracting packages",
          "Transparent milestone progress updates",
        ],
        cardsEyebrow: "Execution Discipline",
        cardsTitle: "Organized Contracting Built Around Accountability",
        cardsSubtitle:
          "Every stage of construction is planned, coordinated and inspected before moving to the next phase.",
        cards: [
          {
            number: "01",
            title: "Labour & Material Contracting",
            tag: "Flexible Engagement",
            image: "/images/service-construction.jpg",
            paragraphs: [
              "Choose between complete turnkey material-plus-labour contracting or structured supervision aligned with your budget and preferences.",
              "Every specification is documented clearly so there are no surprises during site execution.",
            ],
            points: [
              "Clear specification sheets & schedules",
              "Verified structural steel & cement sourcing",
              "Stage-wise payment transparency",
            ],
          },
          {
            number: "02",
            title: "Dedicated Site Supervision",
            tag: "Quality Assurance",
            image: "/images/service-engineer-salem.jpg",
            paragraphs: [
              "Experienced site engineers verify line-out, bar bending, concrete mix ratios, alignment and curing intervals daily on site.",
              "We resolve practical site challenges promptly while keeping you informed throughout the build.",
            ],
            points: [
              "Daily site alignment & level verification",
              "Steel bar spacing & shuttering inspection",
              "Strict waterproofing & damp-proofing checks",
            ],
          },
          {
            number: "03",
            title: "Multi-Trade Coordination",
            tag: "Smooth Execution",
            image: "/images/hero-custom-4.jpg",
            paragraphs: [
              "Seamless handoff between civil teams, electrical conduits, plumbing lines, waterproofing, flooring and painting prevents rework.",
              "Proper sequencing preserves structural strength and keeps your project moving smoothly.",
            ],
            points: [
              "Coordinated concealed electrical & plumbing",
              "Tile, granite & facade finishing precision",
              "Final pre-handover quality walkthrough",
            ],
          },
        ],
        whyEyebrow: "Why Sashti Contractors",
        whyTitle: "Construction Partners You Can Rely On",
        whyItems: [
          {
            title: "Clear Scope & Transparent Communication",
            description:
              "We define construction specifications, milestone deliverables and work scope clearly before breaking ground.",
          },
          {
            title: "Strict Structural & Material Focus",
            description:
              "Attention to steel reinforcement, concrete strength, curing cycles and masonry alignment.",
          },
          {
            title: "Experienced Skilled Workforce",
            description:
              "Coordinated teams across RCC work, brickwork, plastering, waterproofing and finishing.",
          },
          {
            title: "Timely Stage-by-Stage Reviews",
            description:
              "Regular progress updates so you can inspect key structural stages even if you live outside Salem.",
          },
          {
            title: "Integrated Design Support",
            description:
              "Direct alignment with our architectural, 2D/3D and Vastu planning teams for zero blueprint confusion.",
          },
        ],
        processEyebrow: "Execution Workflow",
        processTitle: "Our Building Contracting Process",
        processSteps: [
          {
            step: "01",
            title: "Scope & Drawing Review",
            description:
              "Review floor plans, structural details, site conditions and construction specifications.",
          },
          {
            step: "02",
            title: "Quotation & Schedule Planning",
            description:
              "Prepare transparent cost estimates, material specifications and milestone schedules.",
          },
          {
            step: "03",
            title: "Foundation & Structural Framing",
            description:
              "Execute excavation, footings, columns, beams and roof slabs with daily supervision.",
          },
          {
            step: "04",
            title: "Masonry, MEP & Plastering",
            description:
              "Complete brickwork, concealed plumbing/electrical lines, waterproofing and smooth plastering.",
          },
          {
            step: "05",
            title: "Finishing & Handover",
            description:
              "Flooring, painting, fixtures and thorough final inspection before handover.",
          },
        ],
        faqsTitle: "Building Contractor FAQs",
        faqs: [
          {
            number: "01",
            question: "Do you handle both turnkey and stage-wise construction in Salem?",
            answer:
              "Yes. We take up turnkey building contracts as well as structured construction execution based on your plot size, drawings and requirements.",
          },
          {
            number: "02",
            question: "Can I review materials before they are used on site?",
            answer:
              "Yes. Material specifications, cement, steel brands and finishing items are finalized with you before procurement and delivery.",
          },
          {
            number: "03",
            question: "Do you construct both residential houses and commercial buildings?",
            answer:
              "Yes. Our contracting teams execute independent houses, duplex villas, apartments, offices and commercial showrooms across Salem.",
          },
          {
            number: "04",
            question: "How is quality checked during construction?",
            answer:
              "Each stage — excavation, rebar tying, formwork, concreting, curing and finishing — is supervised and verified on site against drawing dimensions.",
          },
          {
            number: "05",
            question: "Can you start construction if I don't have floor plans yet?",
            answer:
              "Yes. Our in-house architectural, 2D/3D and Vastu planning services can prepare complete drawings before execution begins.",
          },
          {
            number: "06",
            question: "How do I request a contracting quotation?",
            answer:
              "Share your plot area, number of floors and location in Salem via consultation form or call +91 80980 30257 for a detailed discussion.",
          },
        ],
        ctaBadge: "Ready to Build?",
        ctaTitle: "Discuss Your Contracting Requirements Today",
        ctaDescription:
          "Partner with Sashti Construction for reliable building contracting, skilled site supervision and transparent execution across Salem.",
        ctaButtonLabel: "REQUEST CONTRACTING QUOTATION",
      }}
    />
  );
}
