"use client";

import { useEffect, useRef } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";

export function DevLogsHero({
  subheadline,
  articleCount,
  videoCount,
}: {
  subheadline: string;
  articleCount: number;
  videoCount: number;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const articleCountRef = useRef<HTMLSpanElement>(null);
  const videoCountRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          opacity: 0.85,
          scale: 1.06,
          x: 16,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.08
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
          { opacity: 1, y: 0, duration: 0.85 },
          "-=0.45"
        )
        .fromTo(
          statsRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.45"
        );

      const animateCounter = (el: HTMLSpanElement | null, target: number) => {
        if (!el) return;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.4,
          delay: 0.65,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val));
          },
        });
      };

      animateCounter(articleCountRef.current, articleCount);
      animateCounter(videoCountRef.current, videoCount);
    }, rootRef);

    return () => ctx.revert();
  }, [articleCount, videoCount]);

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-white pt-32 sm:pt-36 lg:pt-40 pb-10 sm:pb-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={glowRef}
          className="absolute -top-24 left-[10%] h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-[#f1204a]/[0.07] blur-[110px] opacity-45"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p
              ref={eyebrowRef}
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-3"
            >
              DEV LOGS · DEVELOPER JOURNAL
            </p>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.45rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
              <span className="block overflow-hidden pb-0.5">
                <span ref={line1Ref} className="block">
                  Every problem has a{" "}
                  <span className="text-[#f1204a]">story</span>.
                </span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span ref={line2Ref} className="block">
                  Every solution has a{" "}
                  <span className="text-[#f1204a]">lesson</span>.
                </span>
              </span>
            </h1>

            <p
              ref={descRef}
              className="mt-4 max-w-2xl text-sm sm:text-[15px] text-zinc-600 leading-relaxed"
            >
              {subheadline}
            </p>
          </div>

          <div
            ref={statsRef}
            className="flex items-center gap-3 text-[11px] font-mono text-zinc-500 tabular-nums shrink-0"
          >
            <span>
              <strong className="text-zinc-900 font-semibold">
                <span ref={articleCountRef}>{articleCount}</span>
              </strong>{" "}
              articles
            </span>
            <span className="text-zinc-300">/</span>
            <span>
              <strong className="text-zinc-900 font-semibold">
                <span ref={videoCountRef}>{videoCount}</span>
              </strong>{" "}
              videos
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
