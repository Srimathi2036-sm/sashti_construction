"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { Compass, Layers } from "lucide-react";

export interface SalemMapNode {
  name: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  tag: string;
  plotType: string;
  isHq?: boolean;
}

export const SALEM_MAP_NODES: SalemMapNode[] = [
  {
    name: "Omalur Road",
    x: 17,
    y: 16,
    tag: "Highway Corridor",
    plotType: "Commercial & Villa Plots",
  },
  {
    name: "Fairlands",
    x: 48,
    y: 14,
    tag: "Residential Hub",
    plotType: "Duplex & Luxury Homes",
  },
  {
    name: "Gorimedu",
    x: 79,
    y: 17,
    tag: "North-East Salem",
    plotType: "Custom Bungalow Plots",
  },
  {
    name: "Suramangalam",
    x: 15,
    y: 38,
    tag: "West Arterial",
    plotType: "Mixed-Use & Apartments",
  },
  {
    name: "Alagapuram",
    x: 40,
    y: 34,
    tag: "Central-West",
    plotType: "Vastu Residential Builds",
  },
  {
    name: "Hasthampatti",
    x: 64,
    y: 31,
    tag: "Prime City Core",
    plotType: "Premium Villas & Offices",
  },
  {
    name: "Ammapet",
    x: 84,
    y: 41,
    tag: "East Corridor",
    plotType: "Residential & Retail Builds",
  },
  {
    name: "Meyyanur",
    x: 23,
    y: 60,
    tag: "West-Central",
    plotType: "Independent Homes & 3D",
  },
  {
    name: "Shevapet",
    x: 52,
    y: 53,
    tag: "Commercial Hub",
    plotType: "Retail & Multi-Floor",
  },
  {
    name: "Kandhampatti",
    x: 19,
    y: 81,
    tag: "South-West Belt",
    plotType: "Turnkey Plot Developments",
  },
  {
    name: "Attur Bypass",
    x: 82,
    y: 72,
    tag: "South-East Ring",
    plotType: "Showrooms & Corner Plots",
  },
  {
    name: "Seelanaickenpatti",
    x: 53,
    y: 82,
    tag: "Sashti HQ • 636201",
    plotType: "Central Design & Civil Hub",
    isHq: true,
  },
];

// Interconnected network routes linking all 12 zones and radiating from Seelanaickenpatti HQ
const NETWORK_EDGES: [string, string][] = [
  ["Seelanaickenpatti", "Kandhampatti"],
  ["Seelanaickenpatti", "Attur Bypass"],
  ["Seelanaickenpatti", "Shevapet"],
  ["Seelanaickenpatti", "Meyyanur"],
  ["Seelanaickenpatti", "Ammapet"],
  ["Omalur Road", "Fairlands"],
  ["Fairlands", "Gorimedu"],
  ["Omalur Road", "Suramangalam"],
  ["Suramangalam", "Alagapuram"],
  ["Fairlands", "Hasthampatti"],
  ["Gorimedu", "Hasthampatti"],
  ["Gorimedu", "Ammapet"],
  ["Alagapuram", "Hasthampatti"],
  ["Alagapuram", "Shevapet"],
  ["Hasthampatti", "Shevapet"],
  ["Hasthampatti", "Ammapet"],
  ["Ammapet", "Attur Bypass"],
  ["Suramangalam", "Meyyanur"],
  ["Meyyanur", "Shevapet"],
  ["Meyyanur", "Kandhampatti"],
];

interface SalemServiceMapVisualProps {
  activeZone: string;
  onSelectZone: (zone: string) => void;
  isInteracting: boolean;
  onInteractingChange: (interacting: boolean) => void;
}

const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

export default function SalemServiceMapVisual({
  activeZone,
  onSelectZone,
  isInteracting,
  onInteractingChange,
}: SalemServiceMapVisualProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Auto-cycle smoothly across all 12 Salem zones when user isn't hovering/selecting
  useEffect(() => {
    if (isInteracting || reducedMotion) return;
    const timer = setInterval(() => {
      const curIdx = SALEM_MAP_NODES.findIndex((n) => n.name === activeZone);
      const nextIdx = (curIdx + 1) % SALEM_MAP_NODES.length;
      onSelectZone(SALEM_MAP_NODES[nextIdx].name);
    }, 2600);
    return () => clearInterval(timer);
  }, [activeZone, isInteracting, reducedMotion, onSelectZone]);

  const activeNode =
    SALEM_MAP_NODES.find((n) => n.name === activeZone) || SALEM_MAP_NODES[0];

  const getNodeByName = (name: string) =>
    SALEM_MAP_NODES.find((n) => n.name === name);

  return (
    <div
      className="relative w-full aspect-[4/3] sm:aspect-[16/12] min-h-[370px] sm:min-h-[430px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-[#031A3E] select-none"
      onMouseEnter={() => onInteractingChange(true)}
      onMouseLeave={() => onInteractingChange(false)}
    >
      {/* 1. Architectural Blueprint & Map Grid Backdrop */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.2) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 52% 52%, rgba(249,174,42,0.12) 0%, rgba(3,26,62,0.5) 58%, rgba(2,15,36,0.95) 100%)",
        }}
      />

      {/* 2. SVG Salem Map Arteries, Plot Wireframes & Connected Network Lines */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="salemPulseGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F9AE2A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F9AE2A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Decorative Salem Road Curves (Map Feel) */}
        <path
          d="M 5 18 Q 35 28 53 53 T 92 80"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.8"
        />
        <path
          d="M 10 86 Q 42 58 64 31 T 90 12"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="0.8"
        />
        <ellipse
          cx="52"
          cy="48"
          rx="36"
          ry="34"
          fill="none"
          stroke="rgba(249,174,42,0.12)"
          strokeWidth="0.35"
          strokeDasharray="1.4 1.4"
        />

        {/* Animated Architectural Plot CAD Silhouettes embedded across the map */}
        <motion.g
          initial={{ opacity: 0.2 }}
          animate={reducedMotion ? { opacity: 0.3 } : { opacity: [0.2, 0.45, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          stroke="rgba(249,174,42,0.3)"
          strokeWidth="0.28"
          fill="rgba(249,174,42,0.03)"
        >
          {/* Plot Blueprint 1 (Top-Left Zone) */}
          <rect x="24" y="21" width="11" height="8" rx="0.5" />
          <line x1="29.5" y1="21" x2="29.5" y2="29" />
          <line x1="24" y1="25" x2="35" y2="25" />

          {/* Plot Blueprint 2 (Top-Right Zone) */}
          <rect x="69" y="21" width="10" height="7.5" rx="0.5" />
          <line x1="74" y1="21" x2="74" y2="28.5" />

          {/* Plot Blueprint 3 (Lower-Left Zone) */}
          <rect x="30" y="67" width="12" height="9" rx="0.5" />
          <line x1="36" y1="67" x2="36" y2="76" />
          <line x1="30" y1="71.5" x2="42" y2="71.5" />

          {/* Plot Blueprint 4 (Right Corridor) */}
          <rect x="66" y="55" width="10.5" height="8" rx="0.5" />
          <line x1="71.2" y1="55" x2="71.2" y2="63" />
        </motion.g>

        {/* Connected Network Lines between all 12 locations */}
        {NETWORK_EDGES.map(([fromName, toName]) => {
          const from = getNodeByName(fromName);
          const to = getNodeByName(toName);
          if (!from || !to) return null;

          const isConnectedToActive =
            fromName === activeNode.name || toName === activeNode.name;

          return (
            <g key={`${fromName}-${toName}`}>
              {/* Base static line */}
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={
                  isConnectedToActive
                    ? "rgba(249,174,42,0.75)"
                    : "rgba(148,163,184,0.28)"
                }
                strokeWidth={isConnectedToActive ? "0.5" : "0.28"}
              />

              {/* Animated travelling pulse along connected routes */}
              {isConnectedToActive && !reducedMotion && (
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="#F9AE2A"
                  strokeWidth="0.65"
                  strokeDasharray="2 3"
                  initial={{ strokeDashoffset: 10 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                />
              )}
            </g>
          );
        })}

        {/* Active Node Plot Highlight Frame & Animated Halo */}
        <circle
          cx={activeNode.x}
          cy={activeNode.y}
          r="6.5"
          fill="url(#salemPulseGrad)"
        />
        <rect
          x={activeNode.x - 4.5}
          y={activeNode.y - 3.5}
          width="9"
          height="7"
          rx="0.8"
          fill="none"
          stroke="rgba(249,174,42,0.7)"
          strokeWidth="0.35"
          strokeDasharray="1 0.8"
        />
      </svg>

      {/* 3. Interactive 12 Salem Location Pins + Labels */}
      {SALEM_MAP_NODES.map((node) => {
        const isActive = node.name === activeNode.name;

        return (
          <button
            key={node.name}
            type="button"
            onClick={() => {
              onInteractingChange(true);
              onSelectZone(node.name);
            }}
            onMouseEnter={() => {
              onInteractingChange(true);
              onSelectZone(node.name);
            }}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group focus:outline-none cursor-pointer"
            aria-label={`View plot and service coverage in ${node.name}`}
          >
            {/* Expanding radar ping on active node or HQ */}
            {(isActive || node.isHq) && !reducedMotion && (
              <motion.span
                className="absolute inset-0 -m-2 rounded-full bg-[#F9AE2A]/40 pointer-events-none"
                animate={{ scale: [1, 2.2], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
            )}

            {/* Node Dot */}
            <span
              className={`relative block rounded-full transition-all duration-300 border-2 ${
                isActive
                  ? "w-4 h-4 bg-[#F9AE2A] border-white shadow-[0_0_16px_rgba(249,174,42,0.95)] scale-110"
                  : node.isHq
                  ? "w-3.5 h-3.5 bg-[#F9AE2A]/85 border-white/90"
                  : "w-2.5 h-2.5 bg-slate-200 border-[#031A3E] group-hover:bg-[#F9AE2A] group-hover:scale-125"
              }`}
            />

            {/* Floating City Label Pill */}
            <span
              className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md text-[9.5px] sm:text-[10.5px] font-bold tracking-tight transition-all duration-300 shadow-md ${
                node.y > 75 ? "-top-6" : "top-4"
              } ${
                isActive
                  ? "bg-[#F9AE2A] text-slate-950 scale-105 z-30 ring-1 ring-white/80"
                  : node.isHq
                  ? "bg-[#0a1931]/95 text-[#F9AE2A] border border-[#F9AE2A]/60"
                  : "bg-[#061838]/90 text-slate-100 border border-white/15 group-hover:border-[#F9AE2A]/70 group-hover:text-white"
              }`}
            >
              {node.name}
            </span>
          </button>
        );
      })}

      {/* 4. Top-Left Map Legend & Compass Badge */}
      <div className="absolute top-3 left-3 z-20 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#02122b]/85 border border-white/15 backdrop-blur-md text-white pointer-events-none">
        <Compass className="w-3.5 h-3.5 text-[#F9AE2A] animate-spin" style={{ animationDuration: "18s" }} />
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-200">
          Salem Plot &amp; Site Network
        </span>
      </div>

      {/* 5. Top-Right Animated Mini Plot Schematic Card */}
      <motion.div
        key={activeNode.name}
        initial={reducedMotion ? false : { opacity: 0, y: -6, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="hidden sm:flex absolute top-3 right-3 z-20 items-center gap-2.5 px-3 py-2 rounded-xl bg-[#02122b]/90 border border-[#F9AE2A]/45 backdrop-blur-md shadow-xl pointer-events-none"
      >
        <div className="w-8 h-8 rounded-lg bg-[#F9AE2A]/15 border border-[#F9AE2A]/40 flex items-center justify-center shrink-0">
          <Layers className="w-4 h-4 text-[#F9AE2A]" />
        </div>
        <div className="leading-tight">
          <p className="text-[10px] font-extrabold text-[#F9AE2A] uppercase tracking-wider">
            {activeNode.tag}
          </p>
          <p className="text-[11px] font-bold text-white">{activeNode.plotType}</p>
        </div>
      </motion.div>
    </div>
  );
}
