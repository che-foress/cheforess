"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
  };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "projects",
    question: "What kind of solutions do you build best?",
    answer:
      "I focus on end-to-end web applications and intelligent systems—combining responsive interfaces in Next.js, React, and TypeScript with structured backend APIs in NestJS, Node.js, Python, and Django, plus AI and automation workflows that solve practical problems.",
    link: {
      label: "Explore my projects.",
      href: "/#beyond-the-code",
    },
  },
  {
    id: "approach",
    question: "How do you approach a new project or problem?",
    answer:
      "I start with the real-world problem before picking technologies. Breaking a system down into user flow, API architecture, data integrity, and automation opportunities keeps the implementation clean, maintainable, and easy to grow over time.",
  },
  {
    id: "availability",
    question: "Are you open to collaborations, roles, or freelance work?",
    answer:
      "Yes. I am open to software engineering opportunities, team collaborations, and freelance builds where I can contribute across fullstack development, backend services, or systems integration.",
    link: {
      label: "Get in touch here.",
      href: "/#contact",
    },
  },
  {
    id: "ai-automation",
    question: "How do AI and automation fit into your software work?",
    answer:
      "I treat AI and automation as practical ways to remove repetitive friction. Whether it means connecting APIs, streamlining operational pipelines, or adding intelligent features to a product, the goal is always measurable usefulness.",
  },
  {
    id: "background",
    question: "What shapes your mindset beyond technical skills?",
    answer:
      "Alongside fullstack training at Seven Advanced Academy and collaborative backend work at Common Factor, my years coordinating correspondence, quotations, and maritime logistics at Che Logistics taught me reliability, clear communication, and ownership under real deadlines.",
  },
];

export function FaqSection() {
  const prefersReduced = useReducedMotion();
  const [openIds, setOpenIds] = useState<string[]>([FAQ_ITEMS[0].id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-black text-white py-24 sm:py-32 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading + Outlined Pill CTA */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] text-white leading-[1.12]"
            >
              Your questions, answered
            </h2>

            <div className="mt-7">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full border border-zinc-600/90 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#f1204a] hover:text-[#f1204a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1204a]"
              >
                Ask a Question
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Expandable Q&A List */}
          <div className="lg:col-span-7 divide-y divide-zinc-800 border-b border-zinc-800">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openIds.includes(item.id);
              const panelId = `faq-panel-${item.id}`;

              return (
                <div key={item.id} className="py-6 first:pt-0">
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex w-full items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f1204a] rounded-sm"
                    >
                      <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-zinc-200">
                        {item.question}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 group-hover:text-white",
                          isOpen && "rotate-180 text-white"
                        )}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pr-6 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                          <p>{item.answer}</p>
                          {item.link && (
                            <p className="mt-4">
                              <Link
                                href={item.link.href}
                                className="inline-block text-sm font-medium text-white underline underline-offset-4 decoration-zinc-500 transition-colors hover:text-[#f1204a] hover:decoration-[#f1204a]"
                              >
                                {item.link.label}
                              </Link>
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
