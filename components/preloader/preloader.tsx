"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const PHRASES = [
  { text: "Like a forest", duration: 1400 },
  { text: "I grow silently", duration: 1400 },
  { text: "Stand firmly and remain strong", duration: 1800 },
  { text: "Through every season", duration: 1500 },
  { text: "I am called ", duration: 1600 },
];

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({
  onComplete,
}: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setDimension({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Phrase cycling with tailored reading durations for each line
  useEffect(() => {
    const currentDuration = PHRASES[index].duration;

    if (index === PHRASES.length - 1) {
      // Last phrase "I am called :" lingers, then completes to transition to the tree
      const exitTimeout = setTimeout(() => {
        setIsDone(true);
        if (onComplete) onComplete();
      }, currentDuration);
      return () => clearTimeout(exitTimeout);
    }

    const timeout = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, currentDuration);

    return () => clearTimeout(timeout);
  }, [index, onComplete]);

  // SVG curved drape paths
  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 300} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  const curveVariants = {
    initial: {
      d: initialPath,
      transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] as const },
    },
    exit: {
      d: targetPath,
      transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] as const, delay: 0.35 },
    },
  };

  const slideUp = {
    initial: {
      top: 0,
    },
    exit: {
      top: "-100vh",
      transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] as const, delay: 0.25 },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {!isDone && (
        <motion.div
          variants={slideUp}
          initial="initial"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center bg-white text-zinc-950 cursor-wait select-none overflow-hidden"
          style={{ height: "100vh", width: "100vw" }}
        >
          {/* Center: Poetic phrases with smooth slide up & soft blur dissolve */}
          <div className="flex flex-col items-center justify-center px-6 text-center max-w-2xl w-full">
            <div className="min-h-[5rem] md:min-h-[6.5rem] flex items-center justify-center">
              <motion.h1
                key={index}
                initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="font-black-ops text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wider text-zinc-900 leading-snug uppercase"
              >
                {PHRASES[index].text}
              </motion.h1>
            </div>
          </div>

          {/* SVG Curved Drapery Bottom */}
          {dimension.width > 0 && (
            <svg
              className="absolute top-full left-0 w-full fill-white pointer-events-none"
              style={{ height: "300px" }}
            >
              <motion.path
                variants={curveVariants}
                initial="initial"
                exit="exit"
              />
            </svg>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
