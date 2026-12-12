"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

export interface DetailRunnableCardItem {
  number: string;
  title: string;
  tag?: string;
  image: string;
  description?: string;
  paragraphs?: string[];
  points?: string[];
  icon?: React.ElementType;
  ctaLabel?: string;
}

interface ServiceDetailRunnableCardsProps {
  items: DetailRunnableCardItem[];
  onEnquire: (itemTitle: string) => void;
  defaultCtaLabel?: string;
  showCtaButton?: boolean;
}

const CARD_GAP = 24;
const CRUISE_SPEED = 40; // px per second

export default function ServiceDetailRunnableCards({
  items,
  onEnquire,
  defaultCtaLabel = "Enquire Now",
  showCtaButton = true,
}: ServiceDetailRunnableCardsProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const offsetRef = useRef(0);
  const velocityRef = useRef(CRUISE_SPEED);
  const halfWidthRef = useRef(0);

  const isHoveredRef = useRef(false);
  const isFocusWithinRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startOffset: 0,
  });

  const measureHalfWidth = () => {
    const track = trackRef.current;
    if (!track) return 0;
    const hw = (track.scrollWidth + CARD_GAP) / 2;
    halfWidthRef.current = hw;
    return hw;
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMq = () => {
      reducedMotionRef.current = mq.matches;
    };
    mq.addEventListener("change", onMq);

    measureHalfWidth();
    const ro = new ResizeObserver(() => {
      measureHalfWidth();
    });
    if (trackRef.current) ro.observe(trackRef.current);

    let rafId = 0;
    let lastTime = 0;

    const wrapOffset = (val: number, hw: number) => {
      if (hw <= 0) return 0;
      let next = val % hw;
      if (next < 0) next += hw;
      return next;
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const hw = halfWidthRef.current || measureHalfWidth();
      const track = trackRef.current;

      if (track && hw > 0) {
        const shouldPause =
          isHoveredRef.current ||
          isFocusWithinRef.current ||
          dragRef.current.active ||
          reducedMotionRef.current;

        if (!dragRef.current.active) {
          const targetVel = shouldPause ? 0 : CRUISE_SPEED;
          velocityRef.current += (targetVel - velocityRef.current) * Math.min(1, dt * 8);
          if (Math.abs(velocityRef.current) < 0.05 && targetVel === 0) {
            velocityRef.current = 0;
          }
          offsetRef.current = wrapOffset(offsetRef.current + velocityRef.current * dt, hw);
        }

        const displayOffset = wrapOffset(offsetRef.current, hw);
        track.style.transform = `translate3d(${-displayOffset}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, [items.length]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("button")) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const hw = halfWidthRef.current || 1;
    let next = (dragRef.current.startOffset - dx) % hw;
    if (next < 0) next += hw;
    offsetRef.current = next;
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full overflow-hidden py-4 select-none cursor-grab active:cursor-grabbing"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        endDrag();
      }}
      onFocusCapture={() => {
        isFocusWithinRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!stageRef.current?.contains(e.relatedTarget as Node)) {
          isFocusWithinRef.current = false;
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Subtle Edge Gradient Wings */}
      <div
        className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-slate-50 via-slate-50/75 to-transparent"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-slate-50 via-slate-50/75 to-transparent"
        aria-hidden="true"
      />

      {/* Running Infinite Loop Track */}
      <div
        ref={trackRef}
        className="flex items-stretch will-change-transform pl-4 sm:pl-8"
        style={{ gap: `${CARD_GAP}px` }}
      >
        {[0, 1].map((copyIdx) =>
          items.map((item, idx) => {
            const Icon = item.icon || Layers;
            const bodyTexts =
              item.paragraphs && item.paragraphs.length > 0
                ? item.paragraphs
                : item.description
                ? [item.description]
                : [];

            return (
              <div
                key={`${copyIdx}-${item.number}-${idx}`}
                aria-hidden={copyIdx === 1 ? true : undefined}
                className="flex-none w-[320px] sm:w-[375px] bg-white border border-slate-200/90 shadow-md hover:shadow-2xl hover:border-[#F9AE2A] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between group overflow-hidden relative"
              >
                {/* Animated Top Accent Ribbon */}
                <div className="h-1 w-full bg-gradient-to-r from-[#031A3E] via-[#F9AE2A] to-[#031A3E] group-hover:from-[#F9AE2A] group-hover:via-[#ffb833] group-hover:to-[#e09210] transition-colors duration-300" />

                {/* Animated Photo Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={item.image}
                    alt={`${item.title} - Sashti Construction Salem`}
                    fill
                    quality={95}
                    unoptimized
                    className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#F9AE2A] text-slate-950 font-black text-xs tracking-wider shadow-sm">
                      {item.number}
                    </span>
                    {item.tag && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#031A3E]/95 text-white border border-white/20 text-[11px] font-bold backdrop-blur-md">
                        <Icon className="w-3.5 h-3.5 text-[#F9AE2A]" />
                        <span>{item.tag}</span>
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 z-10">
                    <h3
                      className="text-lg sm:text-xl font-extrabold text-white drop-shadow leading-snug group-hover:text-[#F9AE2A] transition-colors"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Card Details Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="space-y-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-4">
                      {bodyTexts.map((p, pIdx) => (
                        <p key={pIdx} className={pIdx === 0 ? "text-slate-800 font-medium" : ""}>
                          {p}
                        </p>
                      ))}
                    </div>

                    {item.points && item.points.length > 0 && (
                      <div className="space-y-1.5 pt-3 border-t border-slate-100">
                        {item.points.map((pt, pIdx) => (
                          <div
                            key={pIdx}
                            className="flex items-start gap-2 text-xs font-semibold text-slate-800 group-hover:translate-x-0.5 transition-transform"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#e09210] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {showCtaButton && (
                    <button
                      type="button"
                      onClick={() => onEnquire(item.title)}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#0a1931] hover:bg-[#F9AE2A] text-white hover:text-slate-950 font-bold text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap"
                    >
                      <span>{item.ctaLabel || defaultCtaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
