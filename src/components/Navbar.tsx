"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenConsultation?: () => void;
}

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isAboutPage = pathname?.startsWith("/about-us") ?? false;
  const isServicesPage =
    (pathname?.startsWith("/services") ||
      pathname?.startsWith("/building-construction-company-salem") ||
      pathname?.startsWith("/residential-construction-company-salem") ||
      pathname?.startsWith("/commercial-construction-company-salem") ||
      pathname?.startsWith("/interior-design-construction-company-salem")) ??
    false;
  const isContactPage = pathname?.startsWith("/contact-us") ?? false;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/", id: "home" },
    { name: "About us", href: "/about-us/", id: "about" },
    { name: "Services", href: "/services/", id: "services" },
    { name: "Contact us", href: "/contact-us/", id: "contact" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    setMobileMenuOpen(false);

    if (!isAboutPage && !isServicesPage && !isContactPage) {
      if (link.id === "home") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    } else if (isAboutPage && link.id === "about") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if ((pathname === "/services" || pathname === "/services/") && link.id === "services") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (isContactPage && link.id === "contact") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      {/* Transparent Navbar (Seamless over hero, subtle glass blur on scroll) */}
      <header
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-[#0a1931]/95 backdrop-blur-xl shadow-2xl border-b border-white/15 py-3"
            : "bg-gradient-to-b from-[#0a1931]/80 via-[#0a1931]/40 to-transparent border-b border-white/10 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Left Corner: Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="bg-white/95 rounded-xl px-2.5 py-1.5 shadow-lg shadow-black/20 border border-white/40 group-hover:border-amber-400 transition-all flex items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt="Sashti Construction Logo"
                  width={140}
                  height={45}
                  priority
                  className="h-8 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
                />
              </div>
            </Link>

            {/* Nav Links */}
            <nav className="hidden md:flex items-center space-x-3 lg:space-x-8">
              {navLinks.map((link) => {
                const isActive = isAboutPage
                  ? link.id === "about"
                  : isServicesPage
                    ? link.id === "services"
                    : isContactPage
                      ? link.id === "contact"
                      : link.id === "home";
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`relative px-3.5 py-2 text-sm font-semibold tracking-wide transition-colors duration-200 flex items-center gap-1 drop-shadow-sm ${
                      isActive
                        ? "text-amber-400 font-bold"
                        : "text-white/95 hover:text-amber-300"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full shadow-sm shadow-amber-400" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-white hover:text-amber-400 bg-white/10 focus:outline-none transition-colors border border-white/10 backdrop-blur-md"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-white" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a1931]/98 backdrop-blur-2xl border-b border-white/15 px-4 pt-3 pb-6 space-y-2 animate-fade-in mt-2">
            {navLinks.map((link) => {
              const isActive = isAboutPage
                ? link.id === "about"
                : isServicesPage
                  ? link.id === "services"
                  : isContactPage
                    ? link.id === "contact"
                    : link.id === "home";
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`block px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? "text-slate-950 bg-[#f5a623] font-bold shadow-md"
                      : "text-slate-200 hover:text-amber-400 hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </header>
    </div>
  );
}
