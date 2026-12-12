"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FooterProps {
  onOpenConsultation?: () => void;
}

export default function Footer({ onOpenConsultation }: FooterProps) {
  return (
    <footer className="bg-[#031A3E] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-8">
        
        {/* Top Multi-Column Layout Matching Reference Design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-12">
          
          {/* Column 1: Logo, Tagline & Golden Pill CTA */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block focus:outline-none">
              <div className="bg-white rounded-xl px-3 py-2 shadow-lg inline-flex items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt="Sashti Construction Logo"
                  width={150}
                  height={48}
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed max-w-xs">
              Building your vision with quality and excellence. Trusted residential, commercial, and interior construction in Salem.
            </p>

            {onOpenConsultation ? (
              <button
                type="button"
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F9AE2A] hover:bg-[#ffba42] text-slate-950 font-bold text-xs shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Link
                href="/contact-us/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F9AE2A] hover:bg-[#ffba42] text-slate-950 font-bold text-xs shadow-md transition-all transform hover:-translate-y-0.5"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2 space-y-4">
            <h4
              className="text-sm font-bold text-white tracking-wide"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Company
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-300">
              <li>
                <Link href="/" className="hover:text-[#F9AE2A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us/" className="hover:text-[#F9AE2A] transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/services/" className="hover:text-[#F9AE2A] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact-us/" className="hover:text-[#F9AE2A] transition-colors">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className="text-sm font-bold text-white tracking-wide"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-300">
              <li>
                <Link
                  href="/building-construction-company-salem/"
                  className="hover:text-[#F9AE2A] transition-colors"
                >
                  Building Construction
                </Link>
              </li>
              <li>
                <Link
                  href="/residential-construction-company-salem/"
                  className="hover:text-[#F9AE2A] transition-colors"
                >
                  Residential Construction
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial-construction-company-salem/"
                  className="hover:text-[#F9AE2A] transition-colors"
                >
                  Commercial Construction
                </Link>
              </li>
              <li>
                <Link
                  href="/interior-design-construction-company-salem/"
                  className="hover:text-[#F9AE2A] transition-colors"
                >
                  Interior Designing
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="hover:text-[#F9AE2A] transition-colors"
                >
                  Building Contractors
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contacts (Email ID, Phone Number & Address) */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className="text-sm font-bold text-white tracking-wide"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Contact Us
            </h4>
            <div className="space-y-3 text-xs sm:text-[13px] text-slate-300 leading-relaxed">
              <a
                href="mailto:sashticonstruction4@gmail.com"
                className="hover:text-[#F9AE2A] transition-colors block break-all"
              >
                sashticonstruction4@gmail.com
              </a>

              <div className="flex flex-wrap items-center gap-1.5">
                <a
                  href="tel:+918098030257"
                  className="hover:text-[#F9AE2A] transition-colors"
                >
                  +91 80980 30257
                </a>
              </div>

              <p className="text-slate-300 leading-relaxed">
                Sashti Construction, Seelanaickenpatty, Salem - 636201, Tamil Nadu, India
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & 3 Social Media Icons Bar (Matching Reference Image) */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            © 2026 Sashti Construction. All rights reserved.
          </p>

          {/* 3 Social Media Icons: Instagram, WhatsApp, Facebook */}
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#E4405F] hover:scale-110 transition-transform"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918098030257"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-[#25D366] hover:scale-110 transition-transform"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.531.078-1.203.109-1.953-.125-.453-.141-1.047-.344-1.797-.672-3.156-1.359-5.219-4.531-5.375-4.734-.156-.219-1.281-1.703-1.281-3.25s.813-2.313 1.094-2.625c.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.266.641.891 2.172.969 2.328.078.156.125.344.031.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.656.188.313.844 1.391 1.797 2.25 1.234 1.109 2.281 1.453 2.594 1.609.328.156.516.141.703-.078.188-.219.813-.953 1.031-1.281.219-.328.438-.281.734-.172.297.109 1.875.891 2.203 1.047.328.156.547.234.625.375.078.125.078.766-.172 1.469z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#1877F2] hover:scale-110 transition-transform"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
