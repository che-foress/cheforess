"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface NatureTreeLoaderProps {
  onComplete?: () => void;
}

// 9 Letters that flutter down from the canopy to form "CHE FORESS"
const FALLING_LEAVES = [
  // C - falls from left mid branch
  {
    letter: "C",
    startX: 135,
    startY: 195,
    targetX: 85,
    targetY: 426,
    delay: 1.2,
    tumble: [-20, 35, -20, 10, 0],
  },
  // H - falls from left upper branch
  {
    letter: "H",
    startX: 175,
    startY: 140,
    targetX: 122,
    targetY: 426,
    delay: 1.5,
    tumble: [15, -30, 25, -12, 0],
  },
  // E - falls from left crown
  {
    letter: "E",
    startX: 210,
    startY: 95,
    targetX: 159,
    targetY: 426,
    delay: 1.8,
    tumble: [-15, 25, -15, 18, 0],
  },

  // Space between CHE and FORESS

  // F - falls from left lower limb
  {
    letter: "F",
    startX: 115,
    startY: 235,
    targetX: 215,
    targetY: 426,
    delay: 2.0,
    tumble: [20, -25, 25, -10, 0],
  },
  // O - falls from top center crown
  {
    letter: "O",
    startX: 250,
    startY: 75,
    targetX: 252,
    targetY: 426,
    delay: 2.25,
    tumble: [-10, 22, -22, 14, 0],
  },
  // R - falls from right crown
  {
    letter: "R",
    startX: 290,
    startY: 95,
    targetX: 290,
    targetY: 426,
    delay: 2.5,
    tumble: [18, -30, 15, -18, 0],
  },
  // E - falls from right upper branch
  {
    letter: "E",
    startX: 325,
    startY: 140,
    targetX: 328,
    targetY: 426,
    delay: 2.75,
    tumble: [-18, 28, -18, 12, 0],
  },
  // S - falls from right mid branch
  {
    letter: "S",
    startX: 365,
    startY: 195,
    targetX: 366,
    targetY: 426,
    delay: 3.0,
    tumble: [22, -18, 30, -12, 0],
  },
  // S - falls from right lower limb
  {
    letter: "S",
    startX: 385,
    startY: 235,
    targetX: 404,
    targetY: 426,
    delay: 3.25,
    tumble: [-22, 22, -25, 10, 0],
  },
];

// Natural foliage clusters giving the tree rich, organic botanical volume
const FOLIAGE_CANOPY_MASSES = [
  // Crown apex
  { cx: 250, cy: 75, rx: 42, ry: 26, rot: 0, delay: 0.8 },
  { cx: 225, cy: 85, rx: 36, ry: 24, rot: -15, delay: 0.85 },
  { cx: 275, cy: 85, rx: 36, ry: 24, rot: 15, delay: 0.85 },

  // Upper foliage pads
  { cx: 185, cy: 115, rx: 44, ry: 28, rot: -25, delay: 0.9 },
  { cx: 315, cy: 115, rx: 44, ry: 28, rot: 25, delay: 0.95 },
  { cx: 145, cy: 145, rx: 40, ry: 26, rot: -35, delay: 1.0 },
  { cx: 355, cy: 145, rx: 40, ry: 26, rot: 35, delay: 1.05 },

  // Mid canopy body
  { cx: 250, cy: 135, rx: 55, ry: 32, rot: 0, delay: 0.9 },
  { cx: 210, cy: 160, rx: 46, ry: 28, rot: -15, delay: 1.0 },
  { cx: 290, cy: 160, rx: 46, ry: 28, rot: 15, delay: 1.05 },
  { cx: 115, cy: 185, rx: 42, ry: 28, rot: -40, delay: 1.1 },
  { cx: 385, cy: 185, rx: 42, ry: 28, rot: 40, delay: 1.15 },

  // Lower foliage pads
  { cx: 100, cy: 225, rx: 38, ry: 24, rot: -25, delay: 1.2 },
  { cx: 400, cy: 225, rx: 38, ry: 24, rot: 25, delay: 1.25 },
  { cx: 155, cy: 215, rx: 45, ry: 26, rot: -10, delay: 1.15 },
  { cx: 345, cy: 215, rx: 45, ry: 26, rot: 10, delay: 1.2 },
];

export function NatureTreeLoader({ onComplete }: NatureTreeLoaderProps) {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Total animation runtime before auto-transitioning
    const timer = setTimeout(() => {
      setIsDone(true);
      if (onComplete) onComplete();
    }, 6200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  const slideUp = {
    initial: { top: 0 },
    exit: {
      top: "-100vh",
      transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] as const, delay: 0.1 },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {!isDone && (
        <motion.div
          variants={slideUp}
          initial="initial"
          exit="exit"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-zinc-950 cursor-wait select-none overflow-hidden"
          style={{ height: "100vh", width: "100vw" }}
        >
          {/* Main Visual Container */}
          <div className="relative flex flex-col items-center justify-center max-w-lg w-full px-6">
            <svg
              viewBox="0 0 500 500"
              className="w-full max-w-[460px] h-auto overflow-visible"
            >
              <defs>
                {/* Natural trunk & bough organic gradient */}
                <linearGradient id="organicWood" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#09090b" />
                  <stop offset="50%" stopColor="#18181b" />
                  <stop offset="100%" stopColor="#27272a" />
                </linearGradient>

                <linearGradient id="branchGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#18181b" />
                  <stop offset="100%" stopColor="#3f3f46" />
                </linearGradient>

                {/* Soft botanical leaf texture */}
                <pattern id="leafVeinPattern" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 0 5 L 10 5 M 5 0 L 5 10" stroke="#f4f4f5" strokeWidth="0.5" opacity="0.3" />
                </pattern>
              </defs>

              {/* 1. Ground Horizon Line */}
              <motion.line
                x1={40}
                y1={440}
                x2={460}
                y2={440}
                stroke="#e4e4e7"
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
              />

              {/* 2. Realistic Spreading Root System (anchoring into soil) */}
              <g fill="none" strokeLinecap="round">
                {/* Main buttress roots */}
                <motion.path
                  d="M 234 400 C 220 415 195 430 145 440"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.15 }}
                />
                <motion.path
                  d="M 266 400 C 280 415 305 430 355 440"
                  stroke="#18181b"
                  strokeWidth="3.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.15 }}
                />
                {/* Secondary root spurs */}
                <motion.path
                  d="M 242 415 C 230 425 210 435 180 442"
                  stroke="#3f3f46"
                  strokeWidth="2.0"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.25 }}
                />
                <motion.path
                  d="M 258 415 C 270 425 290 435 320 442"
                  stroke="#3f3f46"
                  strokeWidth="2.0"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.25 }}
                />
                <motion.path
                  d="M 248 425 L 246 442"
                  stroke="#71717a"
                  strokeWidth="1.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                />
              </g>

              {/* 3. Authentic Wooden Trunk */}
              <motion.path
                d="M 228 438 C 235 380 238 330 236 280 C 232 250 235 220 242 195 C 246 182 254 182 258 195 C 265 220 268 250 264 280 C 262 330 265 380 272 438 Z"
                fill="url(#organicWood)"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: "250px", originY: "438px" }}
              />

              {/* Natural Bark Texture & Muscle Fibers */}
              <g stroke="#3f3f46" strokeWidth="1" strokeLinecap="round" opacity="0.4" fill="none">
                <motion.path
                  d="M 240 425 C 244 375 243 320 244 265"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.0, delay: 0.35 }}
                />
                <motion.path
                  d="M 250 428 C 251 365 250 310 251 250"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.0, delay: 0.4 }}
                />
                <motion.path
                  d="M 260 425 C 257 375 258 320 257 265"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.0, delay: 0.45 }}
                />
              </g>

              {/* 4. Authentic Botanical Foliage Masses (Swaying gently in the wind) */}
              <motion.g
                animate={{ rotate: [-0.7, 0.7, -0.7] }}
                transition={{
                  repeat: Infinity,
                  duration: 6.5,
                  ease: "easeInOut",
                }}
                style={{ originX: "250px", originY: "260px" }}
              >
                {/* Background softer foliage pads (depth) */}
                {FOLIAGE_CANOPY_MASSES.map(({ cx, cy, rx, ry, rot, delay }, idx) => (
                  <motion.ellipse
                    key={`bg-foliage-${idx}`}
                    cx={cx}
                    cy={cy}
                    rx={rx * 0.95}
                    ry={ry * 0.9}
                    transform={`rotate(${rot} ${cx} ${cy})`}
                    fill="#3f3f46"
                    opacity={0.35}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 18,
                      delay: delay - 0.2,
                    }}
                    style={{ originX: `${cx}px`, originY: `${cy}px` }}
                  />
                ))}

                {/* Foreground rich foliage pads */}
                {FOLIAGE_CANOPY_MASSES.map(({ cx, cy, rx, ry, rot, delay }, idx) => (
                  <motion.g
                    key={`fg-foliage-${idx}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.9 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 17,
                      delay,
                    }}
                    style={{ originX: `${cx}px`, originY: `${cy}px` }}
                  >
                    <ellipse
                      cx={cx}
                      cy={cy}
                      rx={rx}
                      ry={ry}
                      transform={`rotate(${rot} ${cx} ${cy})`}
                      fill="#18181b"
                    />
                    {/* Organic leaf petal contours around the pads */}
                    <path
                      d={`M ${cx - rx * 0.6} ${cy} C ${cx - rx * 0.4} ${cy - ry * 1.3} ${cx + rx * 0.4} ${cy - ry * 1.3} ${cx + rx * 0.6} ${cy}`}
                      fill="#27272a"
                      opacity="0.6"
                      transform={`rotate(${rot} ${cx} ${cy})`}
                    />
                  </motion.g>
                ))}
              </motion.g>

              {/* 6. Falling Botanical Leaves drifting down to form "CHE FORESS" */}
              {FALLING_LEAVES.map((item, idx) => {
                const { letter, startX, startY, targetX, targetY, delay, tumble } = item;

                const midX1 = startX + (idx % 2 === 0 ? 32 : -32);
                const midY1 = startY + (targetY - startY) * 0.35;
                const midX2 = targetX + (idx % 2 === 0 ? -22 : 22);
                const midY2 = startY + (targetY - startY) * 0.72;

                return (
                  <g key={`falling-leaf-${letter}-${idx}`}>
                    <motion.g
                      initial={{
                        x: startX,
                        y: startY,
                        opacity: 0,
                        scale: 0.3,
                        rotate: 0,
                      }}
                      animate={{
                        x: [startX, midX1, midX2, targetX],
                        y: [startY, midY1, midY2, targetY],
                        rotate: tumble,
                        opacity: [0, 1, 1, 1],
                        scale: [0.3, 1.15, 0.95, 1],
                      }}
                      transition={{
                        duration: 1.85,
                        delay,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                    >
                      {/* Pure letters falling down and landing upright (with 'O' styled in white) */}
                      <text
                        x={0}
                        y={0}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className={
                          letter === "O"
                            ? "font-serif font-bold text-2xl fill-white stroke-zinc-950 stroke-[1.6px] select-none"
                            : "font-serif font-bold text-2xl fill-zinc-950 select-none"
                        }
                        style={letter === "O" ? { paintOrder: "stroke fill" } : undefined}
                      >
                        {letter}
                      </text>
                    </motion.g>
                  </g>
                );
              })}
            </svg>

            {/* Portfolio Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 3.8, ease: "easeOut" }}
              className="flex flex-col items-center mt-4 text-center gap-1.5"
            >
              <div className="flex items-center gap-2">
               
                <span className="text-[11px] tracking-[0.35em] uppercase text-zinc-800 font-mono font-medium pl-[0.35em]">
                  Creative Developer & Engineer
                </span>
              </div>
              <span className="text-[9px] tracking-[0.3em] uppercase text-zinc-400 font-mono pl-[0.3em]">
                Portfolio © 2026 Digital Architecture
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
