"use client";

import React, { useId } from "react";

interface NodeDef {
  id: string;
  x: number;
  y: number;
  isPink: boolean;
  radius: number;
  glowRadius?: number;
}

// 1440 x 720 Section Background Layout (5 Layers from Left x≈120 to Right x≈1280)
const BG_LAYERS: NodeDef[][] = [
  // Layer 0 (Left - x ≈ 120, behind Left Heading)
  [
    { id: "L0_0", x: 120, y: 240, isPink: false, radius: 4 },
    { id: "L0_1", x: 115, y: 360, isPink: true, radius: 6, glowRadius: 18 }, // P1 (Target)
    { id: "L0_2", x: 120, y: 480, isPink: false, radius: 4 },
  ],
  // Layer 1 (x ≈ 380)
  [
    { id: "L1_0", x: 380, y: 180, isPink: false, radius: 4 },
    { id: "L1_1", x: 380, y: 300, isPink: true, radius: 6, glowRadius: 18 }, // P2
    { id: "L1_2", x: 380, y: 420, isPink: false, radius: 4 },
    { id: "L1_3", x: 375, y: 540, isPink: false, radius: 4 },
  ],
  // Layer 2 (Center - x ≈ 680, in middle gap)
  [
    { id: "L2_0", x: 680, y: 120, isPink: true, radius: 6, glowRadius: 20 }, // P3 (Top Apex)
    { id: "L2_1", x: 680, y: 240, isPink: false, radius: 4 },
    { id: "L2_2", x: 680, y: 360, isPink: false, radius: 4 },
    { id: "L2_3", x: 680, y: 480, isPink: false, radius: 4 },
    { id: "L2_4", x: 680, y: 600, isPink: false, radius: 4 },
  ],
  // Layer 3 (x ≈ 980, behind right cards)
  [
    { id: "L3_0", x: 980, y: 180, isPink: false, radius: 4 },
    { id: "L3_1", x: 980, y: 300, isPink: false, radius: 4 },
    { id: "L3_2", x: 975, y: 420, isPink: true, radius: 6, glowRadius: 18 }, // P4
    { id: "L3_3", x: 980, y: 540, isPink: false, radius: 4 },
  ],
  // Layer 4 (Right - x ≈ 1280, behind right cards edge)
  [
    { id: "L4_0", x: 1280, y: 240, isPink: false, radius: 4 },
    { id: "L4_1", x: 1280, y: 360, isPink: true, radius: 6, glowRadius: 20 }, // P5 (Origin)
    { id: "L4_2", x: 1280, y: 480, isPink: false, radius: 4 },
  ],
];

// Helper to construct organic cubic Bézier paths
function buildCurvePath(pts: { x: number; y: number }[]): string {
  const parts: string[] = [`M ${pts[0].x} ${pts[0].y}`];
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const cx1 = p1.x + dx * 0.44;
    const cy1 = p1.y + dy * 0.08;
    const cx2 = p2.x - dx * 0.44;
    const cy2 = p2.y - dy * 0.08;
    parts.push(`C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${p2.x} ${p2.y}`);
  }
  return parts.join(" ");
}

// Active Pink Pathway points from RIGHT to LEFT:
const BG_PINK_POINTS = [
  BG_LAYERS[4][1], // (1280, 360)
  BG_LAYERS[3][2], // (975, 420)
  BG_LAYERS[2][0], // (680, 120)
  BG_LAYERS[1][1], // (380, 300)
  BG_LAYERS[0][1], // (115, 360)
];
const BG_PINK_PATH_D = buildCurvePath(BG_PINK_POINTS);

// Secondary Top Corridor (Right to Left)
const BG_SEC_TOP_PTS = [
  BG_LAYERS[4][0], // (1280, 240)
  BG_LAYERS[3][0], // (980, 180)
  BG_LAYERS[2][1], // (680, 240)
  BG_LAYERS[1][0], // (380, 180)
  BG_LAYERS[0][0], // (120, 240)
];
const BG_SEC_TOP_D = buildCurvePath(BG_SEC_TOP_PTS);

// Secondary Bottom Corridor (Right to Left)
const BG_SEC_BOT_PTS = [
  BG_LAYERS[4][2], // (1280, 480)
  BG_LAYERS[3][3], // (980, 540)
  BG_LAYERS[2][4], // (680, 600)
  BG_LAYERS[1][3], // (375, 540)
  BG_LAYERS[0][2], // (120, 480)
];
const BG_SEC_BOT_D = buildCurvePath(BG_SEC_BOT_PTS);

// Secondary Cross Corridor (Right to Left)
const BG_SEC_CROSS_PTS = [
  BG_LAYERS[4][2], // (1280, 480)
  BG_LAYERS[3][2], // (975, 420)
  BG_LAYERS[2][2], // (680, 360)
  BG_LAYERS[1][2], // (380, 420)
  BG_LAYERS[0][1], // (115, 360)
];
const BG_SEC_CROSS_D = buildCurvePath(BG_SEC_CROSS_PTS);

interface EdgeDef {
  key: string;
  d: string;
  opacity: number;
}

function generateBgWhiteEdges(): EdgeDef[] {
  const edges: EdgeDef[] = [];
  const isPinkEdge = (l1: number, n1: number, l2: number, n2: number) => {
    return (
      (l1 === 0 && n1 === 1 && l2 === 1 && n2 === 1) ||
      (l1 === 1 && n1 === 1 && l2 === 2 && n2 === 0) ||
      (l1 === 2 && n1 === 0 && l2 === 3 && n2 === 2) ||
      (l1 === 3 && n1 === 2 && l2 === 4 && n2 === 1)
    );
  };

  for (let li = 0; li < BG_LAYERS.length - 1; li++) {
    const leftNodes = BG_LAYERS[li];
    const rightNodes = BG_LAYERS[li + 1];

    for (let i = 0; i < leftNodes.length; i++) {
      for (let j = 0; j < rightNodes.length; j++) {
        if (isPinkEdge(li, i, li + 1, j)) continue;

        const scale = rightNodes.length / leftNodes.length;
        if (
          Math.abs(i * scale - j) <= 1.95 ||
          (i === 0 && j === 0) ||
          (i === leftNodes.length - 1 && j === rightNodes.length - 1)
        ) {
          const p1 = leftNodes[i];
          const p2 = rightNodes[j];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const wobble = ((i + j) % 3 - 1) * 16;
          const cx1 = p1.x + dx * 0.42;
          const cy1 = p1.y + dy * 0.08 + wobble;
          const cx2 = p2.x - dx * 0.42;
          const cy2 = p2.y - dy * 0.08 - wobble;
          const d = `M ${p1.x} ${p1.y} C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${p2.x} ${p2.y}`;

          const opacity = 0.4 + (((i * 7 + j * 13) % 5) * 0.07);
          edges.push({
            key: `bg_edge_${li}_${i}_${j}`,
            d,
            opacity,
          });
        }
      }
    }
  }
  return edges;
}

const BG_WHITE_EDGES = generateBgWhiteEdges();

/**
 * NeuralNetworkBackground:
 * Renders an expansive, full-width animated neural network matching
 * Screenshot From 2026-11-25 12-59-53.png across the background of the section.
 * Seamlessly adapts to the site's original white canvas or dark theme.
 * Animated signals run continuously from RIGHT to LEFT.
 */
export function NeuralNetworkBackground({
  className = "",
  opacity = 0.85,
  theme = "light",
}: {
  className?: string;
  opacity?: number;
  theme?: "light" | "dark";
}) {
  const uid = useId().replace(/:/g, "");
  const isDark = theme === "dark";

  return (
    <div
      className={`absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden bg-transparent ${className}`}
      style={{ opacity }}
    >
      {/* SVG Canvas covering section background with 100% pure white background */}
      <svg
        viewBox="0 0 1440 720"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Secondary signal gradient */}
          <linearGradient id={`bg-sec-beam-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#00f2ea" stopOpacity="0" />
            <stop offset="60%" stopColor="#00f2ea" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#00b8c4" stopOpacity="1" />
          </linearGradient>

          {/* Pulse gradient */}
          <linearGradient id={`bg-pulse-beam-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#f1204a" stopOpacity="0" />
            <stop offset="60%" stopColor="#f1204a" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f1204a" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* 1. Synaptic Connection Network Lines (Delicate & Crisp) */}
        <g className="white-synapses">
          {BG_WHITE_EDGES.map((edge) => (
            <path
              key={edge.key}
              d={edge.d}
              stroke="rgba(24, 24, 27, 0.12)"
              strokeWidth="0.7"
              strokeOpacity={edge.opacity * 0.6}
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* 2. Secondary Synaptic Signals (Running RIGHT TO LEFT) */}
        {/* Top Corridor Secondary Signal */}
        <path
          d={BG_SEC_TOP_D}
          stroke={`url(#bg-sec-beam-${uid})`}
          strokeWidth="1.0"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="100 1400"
          className="opacity-70"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-1500"
            dur="3.4s"
            repeatCount="indefinite"
          />
        </path>

        {/* Bottom Corridor Secondary Signal */}
        <path
          d={BG_SEC_BOT_D}
          stroke={`url(#bg-sec-beam-${uid})`}
          strokeWidth="1.0"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="90 1450"
          className="opacity-65"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-1540"
            dur="3.9s"
            begin="0.7s"
            repeatCount="indefinite"
          />
        </path>

        {/* Cross Corridor Secondary Signal */}
        <path
          d={BG_SEC_CROSS_D}
          stroke="#00f2ea"
          strokeWidth="1.0"
          strokeOpacity="0.65"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="80 1480"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-1560"
            dur="4.3s"
            begin="1.4s"
            repeatCount="indefinite"
          />
        </path>

        {/* 3. Primary Pink Pathway (Active Nerve Line - Crisp, no blurry haze) */}
        <path
          d={BG_PINK_PATH_D}
          stroke="#f1204a"
          strokeWidth="1.2"
          strokeOpacity="0.9"
          fill="none"
          strokeLinecap="round"
        />

        {/* 4. Main Energy Pulse Running RIGHT TO LEFT along Pink Pathway */}
        <path
          d={BG_PINK_PATH_D}
          stroke={`url(#bg-pulse-beam-${uid})`}
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="140 1350"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-1490"
            dur="2.8s"
            repeatCount="indefinite"
          />
        </path>

        {/* Crisp Moving Head Particle traveling RIGHT TO LEFT (No blurry background halos) */}
        <g>
          <circle r="2.4" fill="#f1204a">
            <animateMotion
              path={BG_PINK_PATH_D}
              dur="2.8s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="1.1" fill="#ffffff">
            <animateMotion
              path={BG_PINK_PATH_D}
              dur="2.8s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        {/* 5. Network Nodes (Crisp Tiny Dots - No blurry pink background stains) */}
        {BG_LAYERS.map((layer) =>
          layer.map((node) => {
            if (node.isPink) {
              return (
                <g key={node.id}>
                  {/* Clean pink dot core */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.radius}
                    fill="#f1204a"
                    stroke="#ffffff"
                    strokeWidth="0.8"
                  >
                    <animate
                      attributeName="r"
                      values={`${node.radius};${node.radius + 0.8};${node.radius}`}
                      dur="2.8s"
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              );
            }

            // Inactive Node (Clean tiny white circle with subtle outline)
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.radius}
                  fill="#ffffff"
                  stroke="#a1a1aa"
                  strokeWidth="0.9"
                />
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
}

export const NeuralNetworkAnimation = NeuralNetworkBackground;
