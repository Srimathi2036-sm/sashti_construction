"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Compass,
  HelpCircle,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import ServiceDetailRunnableCards from "@/components/ServiceDetailRunnableCards";

export interface ServiceDetailHighlightCard {
  number: string;
  title: string;
  tag: string;
  image: string;
  paragraphs: string[];
  points: string[];
}

export interface ServiceDetailWhyItem {
  title: string;
  description: string;
}

export interface ServiceDetailProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDetailFaq {
  number: string;
  question: string;
  answer: string;
}

export interface ServiceDetailPageConfig {
  serviceName: string;
  heroEyebrow: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroDescription: string;
  heroImage: string;
  heroSlides: { image: string; title: string }[];
  heroPrimaryLabel: string;
  overviewBadge: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  overviewImage: string;
  overviewImageLabel: string;
  overviewImageTitle: string;
  inclusionsTitle: string;
  inclusions: string[];
  cardsEyebrow: string;
  cardsTitle: string;
  cardsSubtitle: string;
  cards: ServiceDetailHighlightCard[];
  whyEyebrow: string;
  whyTitle: string;
  whyItems: ServiceDetailWhyItem[];
  processEyebrow: string;
  processTitle: string;
  processSteps: ServiceDetailProcessStep[];
  faqsTitle: string;
  faqs: ServiceDetailFaq[];
  ctaBadge: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonLabel: string;
}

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

export default function ServiceDetailTemplate({
  config,
}: {
  config: ServiceDetailPageConfig;
}) {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white selection:bg-[#F9AE2A] selection:text-slate-950 font-sans">
      <Navbar onOpenConsultation={() => setConsultationOpen(true)} />

      <main className="flex-1">
        {/* Hero Carousel */}
        <PageHero
          eyebrow={config.heroEyebrow}
          titlePrefix={config.heroTitlePrefix}
          titleHighlight={config.heroTitleHighlight}
          description={config.heroDescription}
          backgroundImage={config.heroImage}
          imageAlt={`${config.serviceName} - Sashti Construction Salem`}
          slides={config.heroSlides}
          primaryCtaLabel={config.heroPrimaryLabel}
          primaryTargetId="service-overview"
          secondaryCtaLabel="Get a Free Consultation"
          onSecondaryClick={() => setConsultationOpen(true)}
        />

        {/* Overview & Inclusions Section */}
        <section
          id="service-overview"
          className="py-16 sm:py-24 bg-white relative overflow-hidden border-b border-slate-200/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#e09210] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Services</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div
                className="lg:col-span-7 space-y-5"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75 }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>{config.overviewBadge}</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {config.overviewTitle}
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {config.overviewParagraphs.map((para, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "border-l-3 border-[#F9AE2A] pl-4 py-1 text-slate-800 font-medium"
                          : ""
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="pt-2">
                  <h3
                    className="text-sm font-extrabold uppercase tracking-wider text-[#0a1931] mb-3"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {config.inclusionsTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {config.inclusions.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-2.5 bg-slate-50 border border-slate-200/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#e09210] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-medium text-slate-700">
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
                transition={{ duration: 0.75 }}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden shadow-2xl border-2 border-slate-200 bg-slate-900 group">
                  <Image
                    src={config.overviewImage}
                    alt={`${config.serviceName} Showcase in Salem`}
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 p-4 bg-[#031A3E]/95 border border-white/15 backdrop-blur-md text-white">
                    <span className="text-[11px] font-bold text-[#F9AE2A] uppercase tracking-wider block mb-1">
                      {config.overviewImageLabel}
                    </span>
                    <h4 className="text-sm font-bold text-white">
                      {config.overviewImageTitle}
                    </h4>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Specialized Highlight Cards */}
        <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <Compass className="w-4 h-4 text-[#f5a623]" />
                <span>{config.cardsEyebrow}</span>
              </div>
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {config.cardsTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {config.cardsSubtitle}
              </p>
            </div>
          </div>

          <ServiceDetailRunnableCards
            items={config.cards}
            defaultCtaLabel="Enquire Now"
            onEnquire={() => setConsultationOpen(true)}
          />
        </section>

        {/* Why Choose Us & Process Section */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Why Choose */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>{config.whyEyebrow}</span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-[#0a1931] tracking-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {config.whyTitle}
                </h2>

                <div className="space-y-3.5">
                  {config.whyItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 bg-slate-50 border border-slate-200/80 hover:border-amber-400 transition-colors"
                    >
                      <h3
                        className="text-sm sm:text-base font-bold text-[#0a1931] mb-1"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Steps */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider">
                  <Compass className="w-3.5 h-3.5 text-[#f5a623]" />
                  <span>{config.processEyebrow}</span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-[#0a1931] tracking-tight"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {config.processTitle}
                </h2>

                <div className="space-y-3.5">
                  {config.processSteps.map((st) => (
                    <div
                      key={st.step}
                      className="p-4 sm:p-5 bg-[#031A3E] text-white flex items-start gap-4 border border-white/10"
                    >
                      <span className="px-2.5 py-1 bg-[#F9AE2A] text-slate-950 font-black text-xs shrink-0 mt-0.5">
                        {st.step}
                      </span>
                      <div>
                        <h3
                          className="text-sm sm:text-base font-bold text-white mb-1"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {st.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {st.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs + Salem Service Zones */}
        <section className="py-16 sm:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/15 border border-amber-500/35 text-[#e09210] font-bold text-xs uppercase tracking-wider mb-4">
                <HelpCircle className="w-3.5 h-3.5 text-[#f5a623]" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2
                className="text-2xl sm:text-4xl font-extrabold text-[#0a1931] tracking-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {config.faqsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div className="p-6 bg-white border border-slate-200 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0a1931] mb-3 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#e09210]" />
                    <span>Areas Served Across Salem</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {salemLocations.map((loc) => (
                      <span
                        key={loc}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {config.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.number}
                      className={`border bg-white transition-all ${
                        isOpen ? "border-amber-400 shadow-md" : "border-slate-200"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-xs font-black px-2.5 py-1 shrink-0 ${
                              isOpen
                                ? "bg-[#F9AE2A] text-slate-950"
                                : "bg-slate-100 text-slate-600"
                            }`}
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
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? "rotate-180 text-[#e09210]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 pl-14 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="py-16 sm:py-24 bg-[#F9AE2A] text-[#031A3E] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#031A3E]/10 border border-[#031A3E]/25 text-[#031A3E] font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#031A3E]" />
              <span>{config.ctaBadge}</span>
            </div>

            <h2
              className="text-3xl sm:text-5xl font-black text-[#031A3E] tracking-tight leading-tight"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {config.ctaTitle}
            </h2>

            <p className="text-base sm:text-lg text-slate-950 font-medium max-w-2xl mx-auto leading-relaxed">
              {config.ctaDescription}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact-us/"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-4 bg-[#031A3E] hover:bg-slate-900 text-white font-black text-xs sm:text-[13px] uppercase tracking-wider shadow-xl transition-all cursor-pointer whitespace-nowrap"
              >
                <span>{config.ctaButtonLabel}</span>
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
        defaultService={config.serviceName}
      />
    </div>
  );
}
