"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import type {
  ExpertiseSectionMeta,
  TechCategoryItem,
  TechnologyItem,
} from "@/lib/expertise-types";
import { TechLogoDisplay } from "@/lib/tech-logo-registry";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

export function TechnicalArsenalDynamic({
  meta,
  categories,
  technologies,
}: {
  meta: ExpertiseSectionMeta;
  categories: TechCategoryItem[];
  technologies: TechnologyItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const catIndicatorRef = useRef<HTMLSpanElement>(null);
  const catBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    categories[0]?.id ?? "all"
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    () =>
      technologies.find((t) => t.categoryId === categories[0]?.id)?.id ??
      technologies[0]?.id ??
      null
  );

  const categoryTechnologies = useMemo(() => {
    if (activeCategoryId === "all") return technologies;
    return technologies.filter((t) => t.categoryId === activeCategoryId);
  }, [activeCategoryId, technologies]);

  const activeTech = useMemo(() => {
    return (
      technologies.find((t) => t.id === selectedId) ??
      categoryTechnologies[0] ??
      technologies[0] ??
      null
    );
  }, [selectedId, categoryTechnologies, technologies]);

  const activeTechCategory = useMemo(() => {
    if (!activeTech) return null;
    return categories.find((c) => c.id === activeTech.categoryId) ?? null;
  }, [activeTech, categories]);

  const relatedTechnologies = useMemo(() => {
    if (!activeTech) return [];
    return technologies.filter(
      (t) => t.categoryId === activeTech.categoryId && t.id !== activeTech.id
    );
  }, [activeTech, technologies]);

  const moveCategoryIndicator = useCallback(
    (catId: string, immediate = false) => {
      const btn = catBtnRefs.current[catId];
      const pill = catIndicatorRef.current;
      if (!btn || !pill) return;

      const { gsap } = getGsap();
      const props = {
        x: btn.offsetLeft,
        y: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
        opacity: 1,
      };

      if (immediate || prefersReducedMotion()) {
        gsap.set(pill, props);
      } else {
        gsap.to(pill, {
          ...props,
          duration: 0.55,
          ease: "power3.out",
        });
      }
    },
    []
  );

  // Entrance ScrollTrigger
  useEffect(() => {
    if (categories.length === 0 || prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-arsenal-header]",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [categories.length]);

  // Sliding pink category indicator
  useEffect(() => {
    moveCategoryIndicator(activeCategoryId, true);
    const onResize = () => moveCategoryIndicator(activeCategoryId, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    moveCategoryIndicator(activeCategoryId);
  }, [activeCategoryId, moveCategoryIndicator]);

  // Fade-and-slide transition when switching category
  useEffect(() => {
    if (!gridRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const cards = gridRef.current.querySelectorAll("[data-tech-card]");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.045,
          ease: "power3.out",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategoryId]);

  // Smooth detail panel transition + staggered related tech when selecting a technology
  useEffect(() => {
    if (!detailRef.current || !activeTech || prefersReducedMotion()) return;
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const iconEl = detailRef.current?.querySelector("[data-detail-icon]");
      const textEl = detailRef.current?.querySelector("[data-detail-body]");
      const relatedEl =
        detailRef.current?.querySelectorAll("[data-related-pill]");

      if (iconEl) {
        gsap.fromTo(
          iconEl,
          { scale: 0.88 },
          { scale: 1.04, duration: 0.5, ease: "power3.out" }
        );
      }
      if (textEl) {
        gsap.fromTo(
          textEl,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
        );
      }
      if (relatedEl && relatedEl.length > 0) {
        gsap.fromTo(
          relatedEl,
          { opacity: 0, y: 6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            delay: 0.14,
            ease: "power3.out",
          }
        );
      }
    }, detailRef);

    return () => ctx.revert();
  }, [activeTech]);

  if (categories.length === 0 || technologies.length === 0) return null;

  const handleCategoryChange = (catId: string) => {
    setActiveCategoryId(catId);
    if (catId === "all") return;
    const firstInCat = technologies.find((t) => t.categoryId === catId);
    if (firstInCat) {
      setSelectedId(firstInCat.id);
    }
  };

  return (
    <section
      ref={sectionRef}
      id={meta.id}
      className="relative bg-white py-16 sm:py-20 scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Section Header */}
        <div
          data-arsenal-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200/90 text-zinc-900 text-[10px] font-semibold tracking-wider uppercase mb-3">
              <Layers className="w-3 h-3 text-[#f1204a]" />
              <span>{meta.eyebrow}</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-extrabold tracking-tight text-zinc-950 leading-[1.16]">
              {meta.title}
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-medium text-zinc-800">
              {meta.subtitle}
            </p>
          </div>

          <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed max-w-md">
            {meta.description}
          </p>
        </div>

        {/* Interactive Two-Column Technology Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT SIDE: Category Tabs with Sliding Pink Indicator + Tech Selector Cards */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative flex flex-wrap items-center gap-1.5 border-b border-zinc-100 pb-3">
              {/* GSAP Sliding Pink Pill */}
              <span
                ref={catIndicatorRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 rounded-full bg-[#f1204a] opacity-0"
              />

              <button
                ref={(el) => {
                  catBtnRefs.current["all"] = el;
                }}
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={cn(
                  "relative z-10 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors duration-300 cursor-pointer",
                  activeCategoryId === "all"
                    ? "text-white"
                    : "border border-zinc-200/80 hover:border-zinc-300 text-zinc-700"
                )}
              >
                All
              </button>

              {categories.map((cat, idx) => {
                const isSelected = activeCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => {
                      catBtnRefs.current[cat.id] = el;
                    }}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={cn(
                      "relative z-10 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors duration-300 cursor-pointer inline-flex items-center gap-1.5",
                      isSelected
                        ? "text-white"
                        : "border border-zinc-200/80 hover:border-zinc-300 text-zinc-700"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[10px]",
                        isSelected ? "text-white/80" : "text-[#f1204a]"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Tech Selector Cards (No continuous logo float) */}
            <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categoryTechnologies.map((item) => {
                const isActive = activeTech?.id === item.id;

                return (
                  <button
                    key={item.id}
                    data-tech-card
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-2xl p-3 text-left transition-all duration-300 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a]/40",
                      isActive
                        ? "bg-[#f1204a]/[0.06]"
                        : "bg-transparent hover:bg-zinc-50/90"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105",
                        isActive && "scale-105"
                      )}
                    >
                      <TechLogoDisplay
                        name={item.name}
                        logoType={item.logoType}
                        logoKey={item.logoKey}
                        logoUrl={item.logoUrl}
                        className="w-6 h-6"
                      />
                    </div>

                    <div className="min-w-0">
                      <p
                        className={cn(
                          "text-[11px] font-semibold truncate transition-colors",
                          isActive
                            ? "text-zinc-950"
                            : "text-zinc-700 group-hover:text-zinc-950"
                        )}
                      >
                        {item.name}
                      </p>
                      <p className="text-[9px] font-mono text-zinc-400 truncate">
                        {categories.find((c) => c.id === item.categoryId)?.name}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT SIDE: Selected Technology Information + Practical Application & Related Tech */}
          <div className="lg:col-span-6">
            {activeTech && (
              <div
                ref={detailRef}
                className="rounded-2xl bg-zinc-50/50 p-5 sm:p-6"
              >
                <div data-detail-body>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        data-detail-icon
                        className="flex h-11 w-11 items-center justify-center"
                      >
                        <TechLogoDisplay
                          name={activeTech.name}
                          logoType={activeTech.logoType}
                          logoKey={activeTech.logoKey}
                          logoUrl={activeTech.logoUrl}
                          className="w-8 h-8"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-zinc-950">
                          {activeTech.name}
                        </h3>
                        <p className="text-[11px] font-mono text-zinc-500">
                          {activeTechCategory?.name ?? "Technology"}
                        </p>
                      </div>
                    </div>

                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider",
                        activeTech.status === "implemented"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-amber-50 text-amber-800 border border-amber-200"
                      )}
                    >
                      {activeTech.status === "implemented"
                        ? "In Practice"
                        : "Learning"}
                    </span>
                  </div>

                  <p className="mt-4 text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                    {activeTech.description ||
                      "Used across fullstack and backend deliverables."}
                  </p>

                  {activeTechCategory?.description && (
                    <div className="mt-4 rounded-xl bg-white/90 p-3.5">
                      <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500 mb-1">
                        Practical Application · {activeTechCategory.name}
                      </p>
                      <p className="text-[11px] text-zinc-700 leading-relaxed">
                        {activeTechCategory.description}
                      </p>
                    </div>
                  )}

                  {relatedTechnologies.length > 0 && (
                    <div className="mt-5 pt-2">
                      <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">
                        Related in {activeTechCategory?.name}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {relatedTechnologies.map((rel) => (
                          <button
                            key={rel.id}
                            data-related-pill
                            type="button"
                            onClick={() => setSelectedId(rel.id)}
                            className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#f1204a]/[0.08] px-3 py-1 text-[11px] font-medium text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer"
                          >
                            <TechLogoDisplay
                              name={rel.name}
                              logoType={rel.logoType}
                              logoKey={rel.logoKey}
                              logoUrl={rel.logoUrl}
                              className="w-3.5 h-3.5"
                            />
                            <span>{rel.name}</span>
                            <ArrowUpRight className="w-3 h-3 text-zinc-400 group-hover:text-[#f1204a] transition-colors" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
