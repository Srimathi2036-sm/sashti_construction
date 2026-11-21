"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface HeroCarouselProps {
  onOpenConsultation?: () => void;
}

// Ultra-High-Clarity 16:9 Landscape Architectural Images (Crystal-Clear 1376x768 Widescreen)
const carouselSlides = [
  {
    image: "/images/hero-clarity-1.jpg",
    title: "Contemporary Luxury Architectural Residence with Stone Cladding and Landscaped Garden",
  },
  {
    image: "/images/hero-clarity-2.jpg",
    title: "Premier Commercial High-Rise Glass Corporate Skyscraper and Business Center",
  },
  {
    image: "/images/hero-clarity-3.jpg",
    title: "Exclusive Grand Luxury Estate Villa with Modern Architecture and Palm Landscaping",
  },
];

// Interactive Counter that animates from 0 to endValue when visible
interface StatCounterProps {
  endValue: number;
  suffix?: string;
  duration?: number;
  isVisible: boolean;
}

function StatCounter({ endValue, suffix = "", duration = 2000, isVisible }: StatCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * endValue));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(endValue);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isVisible, endValue, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroCarousel({ onOpenConsultation }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const statsRef = useRef<HTMLElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  }, []);

  // Fast automatic slide change every 2.6 seconds (Requested speed increase)
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 2600);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Observer to trigger counter ONLY when user scrolls down and reaches the stats section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
        }
      },
      { 
        threshold: 0.35,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* 1. Hero Carousel Section - Increased size, razor sharp clarity */}
      <section id="home" className="relative bg-[#07152b] text-white overflow-hidden">
        
        {/* Carousel Background Images with Maximum Clarity & Expanded Height */}
        <div className="relative min-h-[94vh] lg:min-h-screen flex items-center overflow-hidden pb-20 pt-40 sm:pt-48 lg:pt-52">
          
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
              {/* Clean, crystal-clear contrast overlay without foggy blur */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07152b]/85 via-transparent to-black/25" />
            </div>
          ))}

          {/* Carousel Prev/Next subtle controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/75 text-white/80 hover:text-amber-400 border border-white/15 backdrop-blur-md transition-all hidden sm:flex items-center justify-center"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 hover:bg-black/75 text-white/80 hover:text-amber-400 border border-white/15 backdrop-blur-md transition-all hidden sm:flex items-center justify-center"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Hero Content with entrance from above + floating zoom out/in breathing effect */}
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
                    YOUR TRUSTED CONSTRUCTION COMPANY IN SALEM
                  </span>
                </div>

                {/* H1 Heading */}
                <h1 
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.95rem] font-extrabold tracking-tight text-white leading-[1.22] mb-5 drop-shadow-xl"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Sashti Construction –{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5a623] via-[#ffc766] to-[#f5a623]">
                    Building Your Vision
                  </span>{" "}
                  with Quality and Excellence
                </h1>

                {/* Lead Paragraph */}
                <p 
                  className="text-base sm:text-[17px] md:text-lg text-slate-100 leading-relaxed font-normal mb-8 max-w-2xl drop-shadow-md"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Whether you are planning your dream home or developing a commercial property, our team is committed to delivering practical construction and design solutions with attention to quality and detail.
                </p>

                {/* Two Action Buttons with Sharp Edges (rounded-none) */}
                <div className="flex flex-wrap items-center gap-4">
                  
                  {/* Button 1: Explore Our Services */}
                  <button
                    onClick={() => handleScrollTo("services")}
                    className="rounded-none inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-[#f5a623] to-[#e09210] hover:from-[#ffb833] hover:to-[#f5a623] text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 tracking-wide border-b-2 border-amber-600"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4 text-slate-950 stroke-[3]" />
                  </button>

                  {/* Button 2: Get a Free Consultation */}
                  <button
                    onClick={onOpenConsultation}
                    className="rounded-none inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-black/50 hover:bg-black/75 text-white hover:text-amber-300 font-bold text-sm border-2 border-[#f5a623] shadow-lg backdrop-blur-md transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 tracking-wide"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <span>Get a Free Consultation</span>
                    <ArrowRight className="w-4 h-4 text-amber-400 stroke-[2.5]" />
                  </button>

                </div>

              </motion.div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 2. Full-Width Stats Section directly NEXT TO the Hero (Clean balanced spacing, animated counter) */}
      <section 
        ref={statsRef}
        className="w-full relative z-10 py-7 sm:py-9 lg:py-11"
        style={{ backgroundColor: "#F9AE2A" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 lg:gap-y-0 lg:divide-x lg:divide-black/20 items-center justify-center text-center">
            
            {/* Stat 1: 15+ YEARS CONSTRUCTION EXPERIENCE */}
            <div className="flex flex-col items-center justify-center px-2 sm:px-4 lg:px-4 xl:px-6">
              <div 
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-normal text-black tracking-tight leading-none mb-2"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <StatCounter endValue={15} suffix="+" isVisible={statsVisible} duration={2000} />
              </div>
              <div 
                className="text-[10px] sm:text-[10.5px] lg:text-[11px] xl:text-[11.5px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-black/85"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Years Construction Experience
              </div>
            </div>

            {/* Stat 2: 250+ PROJECTS DELIVERED IN SALEM & TN */}
            <div className="flex flex-col items-center justify-center px-2 sm:px-4 lg:px-4 xl:px-6">
              <div 
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-normal text-black tracking-tight leading-none mb-2"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <StatCounter endValue={250} suffix="+" isVisible={statsVisible} duration={2200} />
              </div>
              <div 
                className="text-[10px] sm:text-[10.5px] lg:text-[11px] xl:text-[11.5px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-black/85"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Projects Delivered in Salem & TN
              </div>
            </div>

            {/* Stat 3: 100% QUALITY & SAFETY STANDARDS */}
            <div className="flex flex-col items-center justify-center px-2 sm:px-4 lg:px-4 xl:px-6">
              <div 
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-normal text-black tracking-tight leading-none mb-2"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <StatCounter endValue={100} suffix="%" isVisible={statsVisible} duration={2000} />
              </div>
              <div 
                className="text-[10px] sm:text-[10.5px] lg:text-[11px] xl:text-[11.5px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-black/85"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Quality & Safety Standards
              </div>
            </div>

            {/* Stat 4: ALL-IN-ONE DESIGN, PLANNING & EXECUTION */}
            <div className="flex flex-col items-center justify-center px-2 sm:px-4 lg:px-4 xl:px-6">
              <div 
                className={`text-3xl sm:text-4xl lg:text-[2.95rem] font-normal text-black tracking-tight leading-none mb-2 whitespace-nowrap transition-all duration-1000 ${
                  statsVisible ? "opacity-100 transform scale-100" : "opacity-0 transform scale-90"
                }`}
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                All-In-One
              </div>
              <div 
                className="text-[10px] sm:text-[10.5px] lg:text-[11px] xl:text-[11.5px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-black/85"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Design, Planning & Execution
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
