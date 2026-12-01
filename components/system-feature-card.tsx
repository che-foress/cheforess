"use client";

import { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

// 1. Fullstack Engineering Graphic (3-Tier Layered Architecture Stack: Frontend, API, Database)
export function FullstackGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("w-14 h-14 sm:w-16 sm:h-16 select-none", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top Layer (Frontend / UI in Electric Cyan) */}
      <path
        d="M50 18 L80 32 L50 46 L20 32 Z"
        fill="#00f2ea"
      />
      {/* Code < / > symbol on top layer */}
      <path
        d="M44 29 L38 32 L44 35"
        stroke="#000000"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M56 29 L62 32 L56 35"
        stroke="#000000"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="52"
        y1="28"
        x2="48"
        y2="36"
        stroke="#000000"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Middle Layer (Backend / Services in Crisp White) */}
      <path
        d="M20 44 L50 58 L80 44 L80 50 L50 64 L20 50 Z"
        fill="#ffffff"
      />

      {/* Bottom Layer (Database & Infrastructure in Crisp White) */}
      <path
        d="M20 60 L50 74 L80 60 L80 66 L50 80 L20 66 Z"
        fill="#ffffff"
      />

      {/* Connection Bus Dots */}
      <circle cx="50" cy="52" r="2.5" fill="#00f2ea" />
      <circle cx="50" cy="68" r="2.5" fill="#00f2ea" />
    </svg>
  );
}

// 2. AI & Intelligent Systems Graphic (Neural Core + Synaptic Circuit Nodes)
export function AIGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("w-14 h-14 sm:w-16 sm:h-16 select-none", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Synaptic Network Lines */}
      <line x1="26" y1="28" x2="50" y2="50" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="74" y1="28" x2="50" y2="50" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="22" y1="52" x2="50" y2="50" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="78" y1="52" x2="50" y2="50" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="32" y1="76" x2="50" y2="50" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="68" y1="76" x2="50" y2="50" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />

      {/* Satellite Peripheral White Nodes */}
      <circle cx="26" cy="28" r="6" fill="#ffffff" />
      <circle cx="74" cy="28" r="6" fill="#ffffff" />
      <circle cx="22" cy="52" r="5.5" fill="#ffffff" />
      <circle cx="78" cy="52" r="5.5" fill="#ffffff" />
      <circle cx="32" cy="76" r="6" fill="#ffffff" />
      <circle cx="68" cy="76" r="6" fill="#ffffff" />

      {/* Central AI Glowing Sparkle / Core (Electric Cyan) */}
      <path
        d="M50 24 Q50 50 24 50 Q50 50 50 76 Q50 50 76 50 Q50 50 50 24 Z"
        fill="#00f2ea"
      />
      <circle cx="50" cy="50" r="4.5" fill="#000000" />
    </svg>
  );
}

// 3. Automation & Workflows Graphic (Cyclical Pipeline Loop + Instant Auto-Trigger Bolt)
export function AutomationGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("w-14 h-14 sm:w-16 sm:h-16 select-none", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Workflow Cyclic Orbit Path */}
      <circle
        cx="50"
        cy="50"
        r="28"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeDasharray="8 6"
        strokeLinecap="round"
      />

      {/* Cyclic Stage Nodes (White) */}
      <circle cx="50" cy="22" r="6" fill="#ffffff" />
      <circle cx="77" cy="62" r="6" fill="#ffffff" />
      <circle cx="23" cy="62" r="6" fill="#ffffff" />

      {/* Directional Flow Arrow Indicators */}
      <path
        d="M56 22 L62 18 M62 26 L56 22"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Center Instant Auto-Trigger Lightning Bolt (Electric Cyan) */}
      <path
        d="M53 28 L40 48 L49 48 L45 72 L60 50 L50 50 Z"
        fill="#00f2ea"
      />
    </svg>
  );
}

// 4. Systems Integration Graphic (Central Ecosystem Hub + Connected API Blocks)
export function IntegrationGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn("w-14 h-14 sm:w-16 sm:h-16 select-none", className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bus Connection Traces */}
      <line x1="50" y1="26" x2="50" y2="74" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="26" y1="50" x2="74" y2="50" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />

      {/* Diagonal Integration Links */}
      <line x1="32" y1="32" x2="68" y2="68" stroke="#00f2ea" strokeWidth="2" strokeDasharray="3 3" />
      <line x1="68" y1="32" x2="32" y2="68" stroke="#00f2ea" strokeWidth="2" strokeDasharray="3 3" />

      {/* 4 Connected System Nodes (White Modular Blocks) */}
      <rect x="42" y="14" width="16" height="16" rx="4" fill="#ffffff" />
      <rect x="42" y="70" width="16" height="16" rx="4" fill="#ffffff" />
      <rect x="14" y="42" width="16" height="16" rx="4" fill="#ffffff" />
      <rect x="70" y="42" width="16" height="16" rx="4" fill="#ffffff" />

      {/* Central Integrated Hub Core (Electric Cyan Hexagon) */}
      <polygon
        points="50,34 64,42 64,58 50,66 36,58 36,42"
        fill="#00f2ea"
      />
      <circle cx="50" cy="50" r="4.5" fill="#000000" />
    </svg>
  );
}

// Backward-compatibility aliases for seamless Fast Refresh
export const AudienceGraphic = FullstackGraphic;
export const MagnifierEyeGraphic = AIGraphic;
export const PixelCursorGraphic = AutomationGraphic;
export const MindWaveGraphic = IntegrationGraphic;

export interface SystemFeatureCardProps {
  graphic: ReactNode;
  title: string;
  subtitle?: string;
  description: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  dark?: boolean;
}

export function SystemFeatureCard({
  graphic,
  title,
  subtitle,
  description,
  href,
  onClick,
  className,
  dark = false,
}: SystemFeatureCardProps) {
  const Component = href ? "a" : "div";

  return (
    <Component
      href={href}
      onClick={onClick}
      className={cn(
        "group flex flex-row items-start gap-3.5 sm:gap-4 xl:gap-5 w-full text-left cursor-pointer transition-all duration-300 hover:-translate-y-0.5",
        dark &&
          "p-3.5 sm:p-4.5 rounded-2xl bg-zinc-950/70 hover:bg-zinc-900/80 backdrop-blur-md border border-zinc-800/70 hover:border-zinc-700/80 shadow-md shadow-black/25",
        className
      )}
    >
      {/* Left Part: Square Graphic Box (Compact square, leaving maximum room for text) */}
      <div
        className={cn(
          "w-[38%] sm:w-[36%] max-w-[145px] aspect-square rounded-2xl bg-black group-hover:bg-[#f1204a] flex items-center justify-center p-2.5 sm:p-4 shrink-0 shadow-sm relative overflow-hidden transition-all duration-1000 ease-in-out group-hover:shadow-md",
          dark && "border border-zinc-800/80 group-hover:border-[#f1204a]"
        )}
      >
        {/* Layer 1: Normal Vector Graphic (Fades out over 1s) */}
        <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-3 transition-all duration-1000 ease-in-out group-hover:opacity-0 group-hover:scale-90">
          {graphic}
        </div>

        {/* Layer 2: Hover State: 'Learn more' with 45° upward icon (Reveals over 1s) */}
        <div className="absolute inset-0 flex items-center justify-center gap-1 p-2 text-white transition-all duration-1000 ease-in-out opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100">
          <span className="font-bold text-[11px] sm:text-xs tracking-tight text-white select-none whitespace-nowrap">
            Learn more
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-white shrink-0" />
        </div>
      </div>

      {/* Right Part: Texts & Arrow (Fills all remaining space with complete text display) */}
      <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch py-0.5">
        <div>
          <h3
            className={cn(
              "text-sm sm:text-[15px] font-bold font-display tracking-tight leading-snug transition-colors duration-1000",
              dark
                ? "text-white group-hover:text-white"
                : "text-zinc-950 group-hover:text-black"
            )}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className={cn(
                "mt-1 text-xs sm:text-[13px] font-semibold leading-snug",
                dark ? "text-zinc-200" : "text-zinc-900"
              )}
            >
              {subtitle}
            </p>
          )}
          <p
            className={cn(
              "mt-1.5 text-xs sm:text-[13px] leading-relaxed",
              dark ? "text-zinc-400" : "text-zinc-600"
            )}
          >
            {description}
          </p>
        </div>

        {/* Circular Arrow Button (Rotates 45° upward over 1s and turns pink) */}
        <div className="mt-3 pt-1">
          <div
            className={cn(
              "w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-1000 ease-in-out shadow-xs",
              dark
                ? "bg-zinc-850 group-hover:bg-[#f1204a] text-zinc-300 group-hover:text-white border border-zinc-750/60"
                : "bg-zinc-100 group-hover:bg-[#f1204a] text-zinc-800 group-hover:text-white"
            )}
          >
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-1000 ease-in-out group-hover:-rotate-45" />
          </div>
        </div>
      </div>
    </Component>
  );
}
