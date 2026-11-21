"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck
} from "lucide-react";

export default function MapSection() {
  return (
    <section id="location" className="w-full bg-slate-50 pt-10 sm:pt-12 lg:pt-14 relative overflow-hidden">
      
      {/* 1. Header & Registered Contractor Badge */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Government Registered Contractor Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-slate-900 font-bold text-xs uppercase tracking-wider mb-3 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#e09210]" />
            <span>Government Registered Contractors • Salem, TN</span>
          </div>

          <h2 
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a1931] tracking-tight leading-tight mb-3"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Visit Our Office & Project Headquarters
          </h2>

          <p 
            className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Conveniently located on Hasthampatti Main Road in the heart of Salem. Meet our senior architects and civil engineers to plan your dream building.
          </p>
        </motion.div>

        {/* 2. 3D Attractive Contact Cards (Left-to-Right Staggered 3D Sweep Animation, Unified Amber/Gold Brand Colors) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8 [perspective:1000px]">
          
          {/* Card 1: Office Location */}
          <motion.div 
            initial={{ opacity: 0, x: -90, rotateY: -15, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, rotateX: 3, rotateY: -3, scale: 1.025, transition: { duration: 0.25 } }}
            className="bg-gradient-to-b from-white via-white to-slate-50/70 rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_10px_25px_-5px_rgba(3,26,62,0.08),0_8px_10px_-6px_rgba(3,26,62,0.04)] hover:shadow-[0_20px_35px_-10px_rgba(249,174,42,0.2)] hover:border-[#F9AE2A]/70 transition-all group flex flex-col justify-between"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#F9AE2A] via-[#ffc766] to-[#e09210]" />
            <div className="p-4 sm:p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-[#e09210] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform">
                  <MapPin className="w-4 h-4 text-[#e09210]" />
                </div>
                <h3 
                  className="text-sm font-bold text-[#0a1931]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Office Location
                </h3>
              </div>
              <p className="text-xs font-bold text-slate-800">
                Sashti Construction
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Hasthampatti Main Road, Salem, Tamil Nadu - 636007, India
              </p>
            </div>
          </motion.div>

          {/* Card 2: Phone & WhatsApp */}
          <motion.div 
            initial={{ opacity: 0, x: -90, rotateY: -15, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, rotateX: 3, rotateY: -3, scale: 1.025, transition: { duration: 0.25 } }}
            className="bg-gradient-to-b from-white via-white to-slate-50/70 rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_10px_25px_-5px_rgba(3,26,62,0.08),0_8px_10px_-6px_rgba(3,26,62,0.04)] hover:shadow-[0_20px_35px_-10px_rgba(249,174,42,0.2)] hover:border-[#F9AE2A]/70 transition-all group flex flex-col justify-between"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#F9AE2A] via-[#ffc766] to-[#e09210]" />
            <div className="p-4 sm:p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-[#e09210] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform">
                  <Phone className="w-4 h-4 text-[#e09210]" />
                </div>
                <h3 
                  className="text-sm font-bold text-[#0a1931]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Phone & WhatsApp
                </h3>
              </div>
              <div className="space-y-1 text-xs">
                <a 
                  href="tel:+919443200000"
                  className="block font-bold text-slate-800 hover:text-[#e09210] transition-colors"
                >
                  +91 94432 00000
                </a>
                <a 
                  href="tel:+919842712345"
                  className="block font-bold text-slate-800 hover:text-[#e09210] transition-colors"
                >
                  +91 98427 12345
                </a>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Email Address */}
          <motion.div 
            initial={{ opacity: 0, x: -90, rotateY: -15, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, rotateX: 3, rotateY: -3, scale: 1.025, transition: { duration: 0.25 } }}
            className="bg-gradient-to-b from-white via-white to-slate-50/70 rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_10px_25px_-5px_rgba(3,26,62,0.08),0_8px_10px_-6px_rgba(3,26,62,0.04)] hover:shadow-[0_20px_35px_-10px_rgba(249,174,42,0.2)] hover:border-[#F9AE2A]/70 transition-all group flex flex-col justify-between"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#F9AE2A] via-[#ffc766] to-[#e09210]" />
            <div className="p-4 sm:p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-[#e09210] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform">
                  <Mail className="w-4 h-4 text-[#e09210]" />
                </div>
                <h3 
                  className="text-sm font-bold text-[#0a1931]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Email Address
                </h3>
              </div>
              <a 
                href="mailto:sashticonstruction.salem@gmail.com"
                className="text-xs font-bold text-slate-800 hover:text-[#e09210] transition-colors break-all block"
              >
                sashticonstruction.salem@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Card 4: Office Working Hours */}
          <motion.div 
            initial={{ opacity: 0, x: -90, rotateY: -15, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, rotateX: 3, rotateY: -3, scale: 1.025, transition: { duration: 0.25 } }}
            className="bg-gradient-to-b from-white via-white to-slate-50/70 rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_10px_25px_-5px_rgba(3,26,62,0.08),0_8px_10px_-6px_rgba(3,26,62,0.04)] hover:shadow-[0_20px_35px_-10px_rgba(249,174,42,0.2)] hover:border-[#F9AE2A]/70 transition-all group flex flex-col justify-between"
          >
            <div className="h-1 w-full bg-gradient-to-r from-[#F9AE2A] via-[#ffc766] to-[#e09210]" />
            <div className="p-4 sm:p-5 flex-1">
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-[#e09210] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform">
                  <Clock className="w-4 h-4 text-[#e09210]" />
                </div>
                <h3 
                  className="text-sm font-bold text-[#0a1931]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Office Working Hours
                </h3>
              </div>
              <div className="text-xs space-y-1 text-slate-700">
                <p className="font-semibold text-slate-900">Mon – Sat: 9:00 AM – 7:30 PM</p>
                <p className="text-[11px] text-slate-500">Sunday: Prior appointment site visits only</p>
              </div>
            </div>
          </motion.div>

        </div>

      </div>

      {/* 3. Full-Width Edge-to-Edge Map (Slightly Decreased Up and Down Height, Clean without Repeated Overlay) */}
      <div className="w-full relative h-[290px] sm:h-[340px] lg:h-[380px] overflow-hidden border-t border-slate-200 bg-slate-100 shadow-inner">
        {/* Google Maps Interactive Embed centered on Hasthampatti Main Road, Salem */}
        <iframe
          title="Sashti Construction Office Map Location in Salem"
          src="https://maps.google.com/maps?q=Hasthampatti+Main+Road,+Salem,+Tamil+Nadu+636007&t=&z=16&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0 filter contrast-[1.03] saturate-[1.05]"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

    </section>
  );
}
