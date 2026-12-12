"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, LucideIcon } from "lucide-react";

export interface HeroSlideItem {
  image: string;
  title: string;
}

export interface HeroTrustItem {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

interface PageHeroProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  description: string;
  backgroundImage: string;
  imageAlt: string;
  slides?: HeroSlideItem[];
  trustItems?: HeroTrustItem[];
  primaryCtaLabel?: string;
  primaryTargetId?: string;
  onPrimaryClick?: () => void;
  showPrimaryCta?: boolean;
  secondaryCtaLabel?: string;
  onSecondaryClick?: () => void;
}

export default function PageHero({
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  backgroundImage,
  imageAlt,
  slides,
  primaryCtaLabel,
  primaryTargetId,
  onPrimaryClick,
  showPrimaryCta = false,
}: PageHeroProps) {
  const handlePrimaryAction = () => {
    if (onPrimaryClick) {
      onPrimaryClick();
      return;
    }
    if (primaryTargetId) {
      const target = document.getElementById(primaryTargetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };
  const carouselSlides: HeroSlideItem[] =
    slides && slides.length > 0
      ? slides
      : [
          { image: backgroundImage, title: imageAlt },
          { image: "/images/hero-clarity-2.jpg", title: "Commercial High-Rise & Corporate Architecture in Salem" },
          { image: "/images/hero-clarity-3.jpg", title: "Luxury Villa & Residential Architecture in Salem" },
        ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  }, [carouselSlides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  }, [carouselSlides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 2600);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative bg-[#07152b] text-white overflow-hidden">
      <div className="relative min-h-[94vh] lg:min-h-screen flex items-center overflow-hidden pb-20 pt-40 sm:pt-48 lg:pt-52">
        {/* Background Carousel Images matching Homepage Hero */}
        {carouselSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              idx === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              quality={100}
              unoptimized
              className="object-cover object-center w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07152b]/85 via-transparent to-black/25" />
          </div>
        ))}

        {/* Carousel Prev/Next subtle controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/75 text-white/80 hover:text-amber-400 border border-white/15 backdrop-blur-md transition-all hidden sm:flex items-center justify-center cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/75 text-white/80 hover:text-amber-400 border border-white/15 backdrop-blur-md transition-all hidden sm:flex items-center justify-center cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Hero Content: Entrance from top + subtle continuous floating zoom/scale */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -90 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={{
                scale: [1, 1.025, 1],
                y: [0, -6, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              className="max-w-3xl text-left"
            >
              {/* Top Subtitle Tag */}
              <div className="flex items-center gap-2.5 text-amber-400 font-semibold text-xs sm:text-sm tracking-[0.16em] uppercase mb-4 drop-shadow">
                <span className="w-7 h-0.5 bg-[#f5a623]" />
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {eyebrow}
                </span>
              </div>

              {/* H1 Heading */}
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.95rem] font-extrabold tracking-tight text-white leading-[1.22] mb-5 drop-shadow-xl"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {titlePrefix}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] via-[#ffc766] to-[#f5a623]">
                  {titleHighlight}
                </span>
                {titleSuffix ? <> {titleSuffix}</> : null}
              </h1>

              {/* Lead Paragraph */}
              <p
                className={`text-base sm:text-[17px] md:text-lg text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-md ${
                  showPrimaryCta && primaryCtaLabel ? "mb-8" : ""
                }`}
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {description}
              </p>

              {showPrimaryCta && primaryCtaLabel && (
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className="rounded-none inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 tracking-wide border-b-2 border-amber-600 cursor-pointer"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <span>{primaryCtaLabel}</span>
                    <ArrowRight className="w-4 h-4 text-slate-950 stroke-[3]" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
