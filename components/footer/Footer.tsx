"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { getGsap, prefersReducedMotion as prefersGsapReduced } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

const CONTACT_EMAIL = "hello@cheforess.com";

interface NavLinkItem {
  label: string;
  href: string;
}

const FOOTER_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/#projects" },
  { label: "Expertise", href: "/expertise" },
  { label: "Dev Logs", href: "/dev-logs" },
  { label: "Dashboard", href: "/dashboard/expertise" },
];

interface FooterSocialItem {
  name: string;
  href: string;
  external: boolean;
  icon: React.ReactNode;
}

const FOOTER_SOCIALS: FooterSocialItem[] = [
  {
    name: "GitHub",
    href: "https://github.com/cheforess",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/cheforess",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@cheforess",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@cheforess",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
    icon: <Mail className="w-4 h-4" aria-hidden="true" />,
  },
];

function scrollToTarget(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  prefersReduced: boolean | null
) {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return;

  const hash = href.slice(hashIndex);
  const target = document.querySelector(hash);
  if (!target) return;

  e.preventDefault();
  target.scrollIntoView({
    behavior: prefersReduced ? "auto" : "smooth",
  });
}

interface FooterNavLinkProps {
  item: NavLinkItem;
  prefersReduced: boolean | null;
}

function FooterNavLink({ item, prefersReduced }: FooterNavLinkProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      animate={prefersReduced ? undefined : { y: hovered ? -2 : 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="inline-flex"
    >
      <Link
        href={item.href}
        onClick={(e) => scrollToTarget(e, item.href, prefersReduced)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group relative inline-flex items-center justify-end gap-1.5 py-0.5 text-sm text-zinc-700 transition-colors duration-200 hover:text-zinc-950 focus-visible:text-zinc-950 focus-visible:outline-none"
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={
            prefersReduced
              ? { opacity: hovered ? 1 : 0 }
              : { opacity: hovered ? 1 : 0, x: hovered ? 0 : -4 }
          }
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="inline-flex items-center text-[#f1204a]"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </motion.span>

        <span className="relative">
          {item.label}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ scaleX: hovered ? 1 : 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.25, ease: "easeOut" }}
            className="absolute -bottom-0.5 left-0 h-[1px] w-full origin-left bg-[#f1204a]"
          />
        </span>
      </Link>
    </motion.div>
  );
}

interface FooterSocialIconProps {
  item: FooterSocialItem;
  prefersReduced: boolean | null;
}

function FooterSocialIcon({ item, prefersReduced }: FooterSocialIconProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="relative flex items-center justify-center">
      {/* Tooltip with platform name & external indicator */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 3, scale: 0.96 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            role="tooltip"
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1 whitespace-nowrap rounded-md border border-zinc-700/90 bg-zinc-900 px-2 py-1 text-[11px] font-medium text-zinc-100 shadow-lg"
          >
            <span>{item.name}</span>
            {item.external && (
              <ArrowUpRight className="w-3 h-3 text-[#f1204a]" aria-hidden="true" />
            )}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.a
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        aria-label={item.external ? `${item.name} (opens in a new tab)` : item.name}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        animate={prefersReduced ? undefined : { scale: hovered ? 1.1 : 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors duration-200 hover:border-[#f1204a]/50 hover:text-[#f1204a] focus-visible:border-[#f1204a]/60 focus-visible:text-[#f1204a] focus-visible:outline-none"
      >
        {/* Soft pink circular glow */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.85 }}
          transition={{ duration: prefersReduced ? 0 : 0.25 }}
          className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#f1204a]/25 blur-md"
        />

        <span className="relative z-10 flex items-center justify-center">
          {item.icon}
        </span>

        {item.external && (
          <ArrowUpRight
            aria-hidden="true"
            className={cn(
              "absolute -top-0.5 -right-0.5 z-10 w-3 h-3 rounded-full bg-white text-[#f1204a] transition-opacity duration-200",
              hovered ? "opacity-100" : "opacity-65"
            )}
          />
        )}
      </motion.a>
    </div>
  );
}

export function Footer() {
  const prefersReduced = useReducedMotion();
  const [backTopHovered, setBackTopHovered] = useState(false);

  const footerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ctaPromptRef = useRef<HTMLParagraphElement>(null);
  const projectBtnRef = useRef<HTMLDivElement>(null);
  const emailWrapRef = useRef<HTMLDivElement>(null);
  const emailUnderlineRef = useRef<HTMLSpanElement>(null);

  const quickXRef = useRef<((value: number) => void) | null>(null);
  const quickYRef = useRef<((value: number) => void) | null>(null);

  useEffect(() => {
    if (prefersGsapReduced() || !footerRef.current) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (ctaPromptRef.current) {
        gsap.fromTo(
          ctaPromptRef.current,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        [projectBtnRef.current, emailWrapRef.current],
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.14,
          delay: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (projectBtnRef.current) {
        quickXRef.current = gsap.quickTo(projectBtnRef.current, "x", {
          duration: 0.55,
          ease: "power3.out",
        });
        quickYRef.current = gsap.quickTo(projectBtnRef.current, "y", {
          duration: 0.55,
          ease: "power3.out",
        });
      }
    }, footerRef);

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !projectBtnRef.current) return;
    const rect = projectBtnRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.08;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
    quickXRef.current?.(Math.max(-10, Math.min(10, relX)));
    quickYRef.current?.(Math.max(-6, Math.min(6, relY)));
  };

  const resetMagnetic = () => {
    quickXRef.current?.(0);
    quickYRef.current?.(0);
  };

  const animateEmailUnderline = (show: boolean) => {
    if (!emailUnderlineRef.current) return;
    const { gsap } = getGsap();
    if (prefersGsapReduced()) {
      gsap.set(emailUnderlineRef.current, { scaleX: show ? 1 : 0 });
      return;
    }
    gsap.to(emailUnderlineRef.current, {
      scaleX: show ? 1 : 0,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-white text-zinc-900"
    >
      {/* Subtle pink ambient glow behind the closing CTA */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-72 w-96 -translate-y-1/3 rounded-full bg-[#f1204a]/[0.06] blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 md:px-14 pt-16 sm:pt-20 pb-10 sm:pb-12">
        {/* Top Row: Headline CTAs with upward reveal & magnetic hover */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left CTA */}
          <div className="lg:col-span-7">
            <p
              ref={ctaPromptRef}
              className="text-xs sm:text-sm text-zinc-500 mb-3"
            >
              Want to work together?
            </p>

            <div className="overflow-hidden">
              <div
                ref={projectBtnRef}
                onMouseMove={handleMagneticMove}
                onMouseLeave={resetMagnetic}
              >
                <Link
                  href="/#contact"
                  onClick={(e) => scrollToTarget(e, "/#contact", prefersReduced)}
                  className="group flex items-center justify-between gap-4 pb-5 border-b border-zinc-200 hover:border-[#f1204a]/70 transition-colors duration-500"
                >
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-zinc-900 transition-colors duration-500 group-hover:text-[#f1204a]">
                    Start a project
                  </span>
                  <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 shrink-0 text-zinc-900 stroke-[1.5] transition-all duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:text-[#f1204a]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right CTA */}
          <div className="lg:col-span-4 lg:col-start-9 overflow-hidden">
            <div ref={emailWrapRef}>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onMouseEnter={() => animateEmailUnderline(true)}
                onMouseLeave={() => animateEmailUnderline(false)}
                onFocus={() => animateEmailUnderline(true)}
                onBlur={() => animateEmailUnderline(false)}
                className="group relative flex items-center justify-between gap-4 pb-5 border-b border-zinc-200 transition-colors duration-500"
              >
                <span className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-zinc-900 transition-colors duration-500 group-hover:text-[#f1204a]">
                  Email
                </span>
                <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 shrink-0 text-zinc-900 stroke-[1.5] transition-all duration-500 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:text-[#f1204a]" />
                <span
                  ref={emailUnderlineRef}
                  aria-hidden="true"
                  style={{ transform: "scaleX(0)" }}
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#f1204a]"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: Status, Nav links, Direct prompt & Social icons */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left sub-columns */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-start justify-between gap-8">
            <div className="text-xs sm:text-sm leading-relaxed text-zinc-500">
              <p>Available for Freelance</p>
              <p>Portfolio 2026</p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-col items-start sm:items-end gap-2">
              {FOOTER_NAV_LINKS.map((item) => (
                <FooterNavLink
                  key={item.label}
                  item={item}
                  prefersReduced={prefersReduced}
                />
              ))}
            </nav>
          </div>

          {/* Right sub-columns */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col sm:flex-row sm:items-start justify-between gap-8">
            <div className="text-xs sm:text-sm leading-relaxed text-zinc-500">
              <p>Don&apos;t Like Forms?</p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-zinc-800 hover:text-[#f1204a] transition-colors duration-200"
              >
                Send me an Email.
              </a>
            </div>

            {/* Animation 4 — Social icon interactions */}
            <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
              {FOOTER_SOCIALS.map((social) => (
                <FooterSocialIcon
                  key={social.name}
                  item={social}
                  prefersReduced={prefersReduced}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Copyright & Back-to-Top button */}
        <div className="mt-16 sm:mt-24 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; All rights reserved &mdash; CHE FORESS</p>

          {/* Animation 5 — Back-to-top circular button */}
          <button
            type="button"
            onClick={handleBackToTop}
            onMouseEnter={() => setBackTopHovered(true)}
            onMouseLeave={() => setBackTopHovered(false)}
            onFocus={() => setBackTopHovered(true)}
            onBlur={() => setBackTopHovered(false)}
            aria-label="Back to top of page"
            className="group inline-flex items-center gap-3 text-xs font-medium text-zinc-600 transition-colors duration-200 hover:text-zinc-950 focus-visible:text-zinc-950 focus-visible:outline-none cursor-pointer"
          >
            <span>Back to Top</span>
            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : {
                      boxShadow: backTopHovered
                        ? "0 0 18px rgba(241, 32, 74, 0.25)"
                        : "0 0 0px rgba(241, 32, 74, 0)",
                    }
              }
              transition={{ duration: 0.25 }}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200",
                backTopHovered
                  ? "border-[#f1204a] bg-[#f1204a]/10 text-[#f1204a]"
                  : "border-zinc-300 bg-zinc-50 text-zinc-700"
              )}
            >
              <motion.span
                animate={prefersReduced ? undefined : { y: backTopHovered ? -2.5 : 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                className="flex items-center justify-center"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.span>
            </motion.span>
          </button>
        </div>
      </div>
    </footer>
  );
}
