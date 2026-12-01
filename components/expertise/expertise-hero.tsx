"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";

export function ExpertiseHero({
  categoryCount,
  techCount,
  exploringCount,
}: {
  categoryCount: number;
  techCount: number;
  exploringCount: number;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const glowPrimaryRef = useRef<HTMLDivElement>(null);
  const glowSecondaryRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const scrollDotRef = useRef<HTMLSpanElement>(null);

  const catCountRef = useRef<HTMLSpanElement>(null);
  const techCountRef = useRef<HTMLSpanElement>(null);
  const expCountRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    if (prefersReducedMotion() || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle ambient pink glow breathing
      if (glowPrimaryRef.current) {
        gsap.to(glowPrimaryRef.current, {
          opacity: 0.9,
          scale: 1.07,
          x: 18,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (glowSecondaryRef.current) {
        gsap.to(glowSecondaryRef.current, {
          opacity: 0.65,
          y: -14,
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Continuous slow scroll indicator sweep
      if (scrollDotRef.current) {
        gsap.fromTo(
          scrollDotRef.current,
          { yPercent: -110 },
          {
            yPercent: 220,
            duration: 2.3,
            repeat: -1,
            ease: "power1.inOut",
          }
        );
      }

      // Staggered cinematic entrance (slow & deliberate)
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.1
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.18 },
          "-=0.45"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.5"
        )
        .fromTo(
          statsRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.85 },
          "-=0.5"
        )
        .fromTo(
          scrollWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.85 },
          "-=0.4"
        );

      // Stats count-up when entering viewport
      const animateCounter = (
        el: HTMLSpanElement | null,
        target: number
      ) => {
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          delay: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 95%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val));
          },
        });
      };

      animateCounter(catCountRef.current, categoryCount);
      animateCounter(techCountRef.current, techCount);
      animateCounter(expCountRef.current, exploringCount);
    }, rootRef);

    return () => ctx.revert();
  }, [categoryCount, techCount, exploringCount]);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-white pt-32 sm:pt-36 lg:pt-40 pb-10 sm:pb-12"
    >
      {/* Subtle animated pink glow atmosphere behind the heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={glowPrimaryRef}
          className="absolute -top-24 left-[8%] h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[#f1204a]/[0.08] blur-[110px] opacity-50"
        />
        <div
          ref={glowSecondaryRef}
          className="absolute top-12 right-[12%] h-72 w-72 rounded-full bg-indigo-500/[0.04] blur-[110px] opacity-35"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p
              ref={eyebrowRef}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-3"
            >
              EXPERTISE &amp; CAPABILITIES
            </p>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
              <span className="block overflow-hidden pb-0.5">
                <span ref={line1Ref} className="block">
                  What I <span className="text-[#f1204a]">build</span>, what I{" "}
                  <span className="text-[#f1204a]">use</span>,
                </span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span ref={line2Ref} className="block">
                  and how I <span className="text-[#f1204a]">think</span>.
                </span>
              </span>
            </h1>

            <p
              ref={descRef}
              className="mt-4 max-w-2xl text-sm sm:text-[15px] text-zinc-600 leading-relaxed"
            >
              A grounded view of my fullstack and backend engineering capabilities,
              daily toolset, workflow habits, and the areas I am actively learning
              next—without inflated buzzwords.
            </p>
          </div>

          <div
            ref={statsRef}
            className="flex flex-col items-start lg:items-end gap-3 shrink-0"
          >
            <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-500 tabular-nums">
              <span>
                <strong className="text-zinc-900 font-semibold">
                  <span ref={catCountRef}>{categoryCount}</span>
                </strong>{" "}
                disciplines
              </span>
              <span className="text-zinc-300">/</span>
              <span>
                <strong className="text-zinc-900 font-semibold">
                  <span ref={techCountRef}>{techCount}</span>
                </strong>{" "}
                technologies
              </span>
              <span className="text-zinc-300">/</span>
              <span>
                <strong className="text-zinc-900 font-semibold">
                  <span ref={expCountRef}>{exploringCount}</span>
                </strong>{" "}
                exploring
              </span>
            </div>
          </div>
        </div>

        {/* Small animated scroll indicator */}
        <div
          ref={scrollWrapRef}
          className="mt-8 flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400"
        >
          <span className="relative h-7 w-[1.5px] overflow-hidden rounded-full bg-zinc-200">
            <span
              ref={scrollDotRef}
              className="absolute inset-x-0 top-0 h-3.5 rounded-full bg-[#f1204a]"
            />
          </span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
