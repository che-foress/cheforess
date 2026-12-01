"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ExpertiseSectionMeta } from "@/lib/expertise-types";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

export function ExpertiseSectionNavigator({
  sections,
}: {
  sections: ExpertiseSectionMeta[];
}) {
  const navRef = useRef<HTMLElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [isSticky, setIsSticky] = useState(false);

  const moveUnderline = useCallback((id: string, immediate = false) => {
    const btn = buttonRefs.current[id];
    const line = underlineRef.current;
    if (!btn || !line) return;

    const { gsap } = getGsap();
    const targetLeft = btn.offsetLeft + 12;
    const targetWidth = Math.max(20, btn.offsetWidth - 24);

    if (immediate || prefersReducedMotion()) {
      gsap.set(line, { x: targetLeft, width: targetWidth, opacity: 1 });
    } else {
      gsap.to(line, {
        x: targetLeft,
        width: targetWidth,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
      });
    }
  }, []);

  useEffect(() => {
    if (sections.length === 0) return;
    const { gsap, ScrollTrigger } = getGsap();

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion() && navRef.current) {
        gsap.fromTo(
          navRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.9, ease: "power3.out" }
        );
      }

      sections.forEach((sec) => {
        const target = document.getElementById(sec.id);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: "top 40%",
          end: "bottom 40%",
          onEnter: () => setActiveId(sec.id),
          onEnterBack: () => setActiveId(sec.id),
        });
      });

      ScrollTrigger.create({
        start: 220,
        end: "max",
        onEnter: () => setIsSticky(true),
        onLeaveBack: () => setIsSticky(false),
      });
    }, navRef);

    moveUnderline(sections[0].id, true);

    const onResize = () => {
      moveUnderline(activeId || sections[0].id, true);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sections]);

  useEffect(() => {
    if (activeId) {
      moveUnderline(activeId);
    }
  }, [activeId, moveUnderline]);

  if (sections.length === 0) return null;

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Expertise sections"
      className={cn(
        "sticky top-16 sm:top-[4.5rem] z-30 transition-all duration-500",
        isSticky
          ? "bg-white/80 backdrop-blur-md border-y border-zinc-200/70"
          : "bg-transparent border-y border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="relative flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5">
          {sections.map((sec, idx) => {
            const isActive = activeId === sec.id;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <button
                key={sec.id}
                ref={(el) => {
                  buttonRefs.current[sec.id] = el;
                }}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 px-3 py-2 text-[11px] font-semibold whitespace-nowrap transition-colors duration-300 cursor-pointer shrink-0",
                  isActive
                    ? "text-zinc-950"
                    : "text-zinc-500 hover:text-zinc-800"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-bold transition-all duration-400",
                    isActive ? "text-[#f1204a] scale-110" : "text-zinc-400 scale-100"
                  )}
                >
                  {num}
                </span>
                <span>{sec.title}</span>

                {idx < sections.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-2 text-zinc-200 font-normal select-none hidden sm:inline"
                  >
                    |
                  </span>
                )}
              </button>
            );
          })}

          {/* GSAP-animated moving pink underline */}
          <span
            ref={underlineRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-[2px] bg-[#f1204a] opacity-0"
          />
        </div>
      </div>
    </nav>
  );
}
