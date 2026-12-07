"use client";

import React, { useEffect, useRef } from "react";
import ReadingMorphCard, { ReadingScene, ReadingStat } from "@/components/ui/reading-morph-card";

export interface RunnableServiceCardItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  synopsis: string;
  stats: ReadingStat[];
  scenes: ReadingScene[];
  ctaLabel?: string;
  onAction: () => void;
}

interface ServicesRunnableStageProps {
  items: RunnableServiceCardItem[];
}

const CARD_GAP = 18;
const CRUISE_SPEED = 42; // px per second

export default function ServicesRunnableStage({ items }: ServicesRunnableStageProps) {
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
      const stage = stageRef.current;

      if (track && hw > 0) {
        const hasOpenCard = Boolean(stage?.querySelector('[data-open="true"]'));
        const shouldPause =
          isHoveredRef.current ||
          isFocusWithinRef.current ||
          dragRef.current.active ||
          hasOpenCard ||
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
      className="relative w-full overflow-hidden py-3 select-none cursor-grab active:cursor-grabbing"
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
      {/* Subtle Edge Wings */}
      <div
        className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-slate-50 via-slate-50/75 to-transparent"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-slate-50 via-slate-50/75 to-transparent"
        aria-hidden="true"
      />

      {/* Moving 2x Loop Track for Seamless Infinite Motion */}
      <div
        ref={trackRef}
        className="flex items-stretch will-change-transform pl-4 sm:pl-8"
        style={{ gap: `${CARD_GAP}px` }}
      >
        {[0, 1].map((copyIdx) =>
          items.map((item, idx) => (
            <div
              key={`${copyIdx}-${item.id}-${idx}`}
              className="flex-none"
              style={{ width: "min(355px, calc(100vw - 32px))" }}
              aria-hidden={copyIdx === 1 ? true : undefined}
            >
              <ReadingMorphCard
                title={item.title}
                author={item.subtitle}
                synopsis={item.synopsis}
                stats={item.stats}
                scenes={item.scenes}
                resumeLabel={item.ctaLabel || "Explore"}
                onResume={item.onAction}
                width="100%"
                height="410px"
                fontHref={null}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
