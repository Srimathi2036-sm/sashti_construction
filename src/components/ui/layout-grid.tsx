"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type Card = {
  id: number;
  content: React.ReactNode | string;
  className: string;
  thumbnail: string;
  title?: string;
  category?: string;
};

export const LayoutGrid = ({ cards }: { cards: Card[] }) => {
  const [selected, setSelected] = useState<Card | null>(null);
  const [lastSelected, setLastSelected] = useState<Card | null>(null);

  const handleClick = (card: Card) => {
    setLastSelected(selected);
    setSelected(card);
  };

  const handleOutsideClick = () => {
    setLastSelected(selected);
    setSelected(null);
  };

  return (
    <div className="w-full h-full p-2 sm:p-6 lg:p-8 grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-5 relative">
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "min-h-[290px] md:min-h-[340px]")}>
          <motion.div
            onClick={() => handleClick(card)}
            className={cn(
              card.className,
              "relative overflow-hidden cursor-pointer group",
              selected?.id === card.id
                ? "rounded-2xl cursor-default fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-lg md:max-w-xl max-h-[82vh] overflow-hidden flex justify-center items-center flex-col shadow-2xl border-2 border-amber-400 bg-slate-950"
                : lastSelected?.id === card.id
                ? "z-20 bg-slate-900 rounded-2xl h-full w-full shadow-md hover:shadow-2xl transition-all border border-slate-200 hover:border-amber-400"
                : "bg-slate-900 rounded-2xl h-full w-full shadow-md hover:shadow-2xl transition-all border border-slate-200 hover:border-amber-400"
            )}
            layoutId={`card-${card.id}`}
          >
            {/* Card Content when Selected/Expanded */}
            {selected?.id === card.id ? (
              <SelectedCard selected={selected} onClose={handleOutsideClick} />
            ) : (
              /* Unselected Card Title Overlay */
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/10 z-10 flex flex-col justify-end p-5 sm:p-6 transition-all duration-300 group-hover:from-slate-950">
                {card.category && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                    {card.category}
                  </span>
                )}
                {card.title && (
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                    {card.title}
                  </h3>
                )}
                <div className="inline-flex items-center gap-1.5 text-xs text-amber-300 font-semibold group-hover:translate-x-1.5 transition-transform">
                  <span>Click to view details</span>
                  <span className="text-amber-400 font-bold">→</span>
                </div>
              </div>
            )}
            <ImageComponent card={card} />
          </motion.div>
        </div>
      ))}
      <motion.div
        onClick={handleOutsideClick}
        className={cn(
          "fixed inset-0 h-full w-full bg-slate-950/80 backdrop-blur-md z-30 transition-opacity",
          selected?.id ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        animate={{ opacity: selected?.id ? 1 : 0 }}
      />
    </div>
  );
};

const ImageComponent = ({ card }: { card: Card }) => {
  return (
    <motion.img
      layoutId={`image-${card.id}-image`}
      src={card.thumbnail}
      height="800"
      width="800"
      className={cn(
        "object-cover object-center absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105"
      )}
      alt={card.title || "Sashti Construction Service"}
    />
  );
};

const SelectedCard = ({ selected, onClose }: { selected: Card | null; onClose?: () => void }) => {
  return (
    <div className="bg-transparent h-full w-full flex flex-col justify-end rounded-2xl shadow-2xl relative z-[60] overflow-hidden">
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 0.92,
        }}
        className="absolute inset-0 h-full w-full bg-gradient-to-t from-slate-950 via-slate-950/90 to-slate-950/60 z-10"
      />

      {/* Close button inside modal */}
      {onClose && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-4 right-4 z-[80] p-2.5 rounded-full bg-slate-900/90 hover:bg-black text-white hover:text-amber-400 border border-white/20 transition-all shadow-lg"
          aria-label="Close details"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{
          opacity: 0,
          y: 60,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: 60,
        }}
        transition={{
          duration: 0.35,
          ease: "easeInOut",
        }}
        className="relative px-6 sm:px-10 pb-8 sm:pb-10 pt-6 z-[70] max-h-[80vh] overflow-y-auto"
      >
        {selected?.content}
      </motion.div>
    </div>
  );
};
