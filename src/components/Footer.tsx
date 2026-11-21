"use client";

import React from "react";
import Image from "next/image";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowUp,
  MessageSquare,
  Clock,
  ShieldCheck
} from "lucide-react";

interface FooterProps {
  onOpenConsultation?: () => void;
}

export default function Footer({ onOpenConsultation }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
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
    <footer className="relative bg-transparent pt-0 overflow-hidden">
      
      {/* 1. Organic Flowing Wave Top SVG (#031A3E requested) */}
      <div className="w-full overflow-hidden leading-none -mb-1 pointer-events-none">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-14 sm:h-20 lg:h-28 text-[#031A3E] preserve-3d" 
          preserveAspectRatio="none"
        >
          <path 
            d="M0,45 C280,120 440,5 740,55 C1040,105 1200,15 1440,65 L1440,120 L0,120 Z" 
            fill="currentColor" 
          />
        </svg>
      </div>

      {/* 2. Main Deep Ocean/Navy Footer Body (#031A3E) */}
      <div className="bg-[#031A3E] text-slate-200 relative z-10 pt-8 sm:pt-12 pb-14 sm:pb-16">
        
        {/* Subtle interior ambient glow */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Brand Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 mb-10 border-b border-white/10 gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl bg-white p-1.5 shadow-md flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Sashti Construction Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <div>
                <h3 
                  className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  SASHTI CONSTRUCTION
                </h3>
                <p className="text-[11px] font-bold tracking-widest text-[#F9AE2A] uppercase">
                  BUILDING YOUR VISION WITH QUALITY & EXCELLENCE • SALEM
                </p>
              </div>
            </div>
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#F9AE2A]" />
              <span>Government Registered Contractors • Salem, TN</span>
            </div>
          </div>

          {/* EXACTLY 3 Sections Requested: Company, Services, Address */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 items-start">
            
            {/* Section 1: COMPANY (Home, About Us, Services, Contact Us) */}
            <div className="space-y-4">
              <h4 
                className="text-sm font-bold text-[#F9AE2A] uppercase tracking-wider pb-2 border-b border-white/10"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                COMPANY
              </h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a 
                    href="#home" 
                    onClick={(e) => handleScrollTo(e, "home")}
                    className="hover:text-[#F9AE2A] transition-colors inline-flex items-center gap-2"
                  >
                    <span>Home</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="#about" 
                    onClick={(e) => handleScrollTo(e, "about")}
                    className="hover:text-[#F9AE2A] transition-colors inline-flex items-center gap-2"
                  >
                    <span>About Us</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="#services" 
                    onClick={(e) => handleScrollTo(e, "services")}
                    className="hover:text-[#F9AE2A] transition-colors inline-flex items-center gap-2"
                  >
                    <span>Services</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="#contact" 
                    onClick={(e) => handleScrollTo(e, "contact")}
                    className="hover:text-[#F9AE2A] transition-colors inline-flex items-center gap-2"
                  >
                    <span>Contact Us</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Section 2: SERVICES (All Services) */}
            <div className="space-y-4">
              <h4 
                className="text-sm font-bold text-[#F9AE2A] uppercase tracking-wider pb-2 border-b border-white/10"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                SERVICES
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {[
                  "Building Construction",
                  "Residential Building Construction",
                  "Commercial Building Construction",
                  "Interior Designing",
                  "Architectural Planning",
                  "2D & 3D Elevation Planning",
                  "Structural Engineering & Renovation"
                ].map((serviceName, idx) => (
                  <li key={idx}>
                    <a 
                      href="#services" 
                      onClick={(e) => handleScrollTo(e, "services")}
                      className="hover:text-[#F9AE2A] transition-colors block text-xs sm:text-sm"
                    >
                      {serviceName}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 3: ADDRESS */}
            <div className="space-y-4">
              <h4 
                className="text-sm font-bold text-[#F9AE2A] uppercase tracking-wider pb-2 border-b border-white/10"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                ADDRESS
              </h4>
              
              <div className="space-y-3.5 text-xs sm:text-sm text-slate-300">
                {/* Office Location */}
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F9AE2A] shrink-0 mt-1" />
                  <div className="leading-relaxed">
                    <p className="font-bold text-white">Sashti Construction</p>
                    <p>Hasthampatti Main Road, Salem, Tamil Nadu - 636007, India</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">(Opposite to District Collectorate Road junction)</p>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#F9AE2A] shrink-0 mt-1" />
                  <div>
                    <a 
                      href="tel:+919443200000" 
                      className="hover:text-[#F9AE2A] transition-colors font-semibold text-white block"
                    >
                      +91 94432 00000
                    </a>
                    <a 
                      href="tel:+919842712345" 
                      className="hover:text-[#F9AE2A] transition-colors text-slate-300 block text-xs"
                    >
                      +91 98427 12345
                    </a>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#F9AE2A] shrink-0" />
                  <a 
                    href="mailto:sashticonstruction.salem@gmail.com" 
                    className="hover:text-[#F9AE2A] transition-colors text-xs sm:text-sm text-slate-300 break-all"
                  >
                    sashticonstruction.salem@gmail.com
                  </a>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-2.5 pt-1">
                  <Clock className="w-4 h-4 text-[#F9AE2A] shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-400">
                    <p className="text-slate-300 font-medium">Mon – Sat: 9:00 AM – 7:30 PM</p>
                    <p className="text-[11px]">Sunday: Prior appointment site visits only</p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 3. Bottom Accent Bar (#F9AE2A) with Avatar on Left, Centered Copyright, Circular Icons on Right (Matches Image 1) */}
      <div className="relative bg-[#F9AE2A] text-slate-950 z-20 py-3.5 px-4 sm:px-6 lg:px-8 border-t border-amber-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Left Avatar Circle (matches Image 1) */}
          <div className="w-8 h-8 rounded-full bg-[#031A3E] text-white flex items-center justify-center font-bold text-xs shadow-md shrink-0">
            S
          </div>

          {/* Centered Copyright text (matches Image 1) */}
          <div className="text-xs text-center md:text-left text-slate-950 font-bold">
            © 2026 <strong className="text-black">Sashti Construction</strong>. Salem, Tamil Nadu. All rights reserved.
          </div>

          {/* Circular Dark Icons on Right (Matches Image 1) */}
          <div className="flex items-center gap-2.5">
            {/* LinkedIn */}
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full bg-[#031A3E] hover:bg-black text-white hover:text-[#F9AE2A] flex items-center justify-center font-bold text-xs transition-all shadow-md transform hover:-translate-y-1"
            >
              in
            </a>

            {/* Twitter / X */}
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="w-8 h-8 rounded-full bg-[#031A3E] hover:bg-black text-white hover:text-[#F9AE2A] flex items-center justify-center font-bold text-xs transition-all shadow-md transform hover:-translate-y-1"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-[#031A3E] hover:bg-black text-white hover:text-[#F9AE2A] flex items-center justify-center font-bold text-xs transition-all shadow-md transform hover:-translate-y-1"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>

            {/* Message / Chat Icon */}
            <a 
              href="#contact" 
              onClick={(e) => handleScrollTo(e, "contact")}
              aria-label="Contact Message"
              className="w-8 h-8 rounded-full bg-[#031A3E] hover:bg-black text-white hover:text-[#F9AE2A] flex items-center justify-center font-bold text-xs transition-all shadow-md transform hover:-translate-y-1"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to Top"
              className="w-8 h-8 rounded-full bg-[#031A3E] hover:bg-black text-[#F9AE2A] hover:text-white flex items-center justify-center transition-all ml-1 shadow-md"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}