"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, X, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

export interface NavbarProps {
  stage?: "greetings" | "tree" | "ready";
  brandName?: string;
  navItems?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/#projects" },
  { label: "Expertise", href: "/expertise" },
  { label: "Dev Logs", href: "/dev-logs" },
];

export function Navbar({
  stage,
  brandName = "CHE FORESS",
  navItems = DEFAULT_NAV_ITEMS,
  ctaLabel = "Let's Talk",
  ctaHref = "/#contact",
  className,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // If stage is provided, wait until stage === "ready" to animate in
  const isVisible = stage ? stage === "ready" : true;

  // Track scroll position to trigger morph into rounded floating pill
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle smooth navigation clicks (supports both in-page #hash and /#hash routes)
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);
    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const hash = href.slice(hashIndex);
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: -20 }
      }
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 flex justify-center pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        isScrolled ? "pt-3 sm:pt-4 px-3 sm:px-6" : "pt-0 px-0",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isScrolled
            ? "w-full max-w-4xl py-2 px-3 sm:px-5 rounded-full bg-white/85 backdrop-blur-md border border-zinc-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
            : "w-full max-w-7xl py-8 sm:py-10 px-8 sm:px-16 md:px-24 lg:px-32 rounded-none bg-transparent border-none shadow-none"
        )}
      >
        {/* Layer 1 (Left): Brand Identity */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-mono font-semibold text-xs sm:text-sm tracking-widest uppercase text-zinc-950 hover:text-zinc-700 transition-colors"
          >
            {brandName}
          </Link>
        </div>

        {/* Layer 2 (Middle): Centered Navigation Links with Sliding Pill */}
        <nav className="hidden md:flex items-center relative">
          <div
            className={cn(
              "flex items-center rounded-full transition-all duration-500",
              isScrolled ? "gap-1 p-1 bg-zinc-100/60" : "gap-2 p-1"
            )}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {navItems.map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={cn(
                  "relative px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer rounded-full",
                  hoveredIdx === idx
                    ? "text-zinc-950"
                    : "text-zinc-600 hover:text-zinc-900"
                )}
              >
                {hoveredIdx === idx && (
                  <motion.span
                    layoutId="navbar-hover-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 bg-white rounded-full shadow-xs border border-zinc-200/80 -z-10"
                  />
                )}
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Layer 3 (Right): Actions & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* CTA Button */}
          <Link
            href={ctaHref}
            onClick={(e) => handleNavClick(e, ctaHref)}
            className={cn(
              "hidden sm:inline-flex items-center gap-1.5 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 transition-all cursor-pointer shadow-xs",
              isScrolled ? "px-3.5 py-1.5" : "px-4 py-2"
            )}
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            type="button"
            className="md:hidden p-2 rounded-full border border-zinc-200/80 bg-zinc-50 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto absolute top-full left-4 right-4 mt-2 p-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-zinc-200/90 shadow-2xl flex flex-col gap-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-zinc-100 flex flex-col gap-2">
              <Link
                href={ctaHref}
                onClick={(e) => handleNavClick(e, ctaHref)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-medium hover:bg-zinc-800 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{ctaLabel}</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
