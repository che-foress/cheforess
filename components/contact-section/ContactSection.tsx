"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, Check, Copy, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const CONTACT_EMAIL = "hello@cheforess.com";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface SocialItem {
  name: string;
  href: string;
  handle: string;
  iconPath: string;
}

const SOCIAL_LINKS: SocialItem[] = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/cheforess",
    handle: "/in/cheforess",
    iconPath:
      "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z",
  },
  {
    name: "GitHub",
    href: "https://github.com/cheforess",
    handle: "@cheforess",
    iconPath:
      "M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@cheforess",
    handle: "@cheforess",
    iconPath:
      "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z",
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@cheforess",
    handle: "@cheforess",
    iconPath:
      "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z",
  },
];

interface AmbientGlowBackgroundProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  scrollIntensity: MotionValue<number>;
  prefersReduced: boolean | null;
}

function AmbientGlowBackground({
  mouseX,
  mouseY,
  scrollIntensity,
  prefersReduced,
}: AmbientGlowBackgroundProps) {
  const pinkParallaxX = useTransform(mouseX, [-0.5, 0.5], [-28, 28]);
  const pinkParallaxY = useTransform(mouseY, [-0.5, 0.5], [-22, 22]);
  const purpleParallaxX = useTransform(mouseX, [-0.5, 0.5], [24, -24]);
  const purpleParallaxY = useTransform(mouseY, [-0.5, 0.5], [20, -20]);
  const centerParallaxX = useTransform(mouseX, [-0.5, 0.5], [-14, 14]);
  const centerParallaxY = useTransform(mouseY, [-0.5, 0.5], [14, -14]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ opacity: prefersReduced ? 0.75 : scrollIntensity }}
    >
      {/* Primary pink glow */}
      <motion.div
        style={prefersReduced ? undefined : { x: pinkParallaxX, y: pinkParallaxY }}
        className="absolute -top-24 -left-20 h-96 w-96 rounded-full"
      >
        <motion.div
          className="h-full w-full rounded-full bg-[#f1204a]/[0.09] blur-[110px]"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, 26, -12, 0],
                  y: [0, 18, -14, 0],
                  scale: [1, 1.07, 0.96, 1],
                }
          }
          transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Secondary purple glow */}
      <motion.div
        style={prefersReduced ? undefined : { x: purpleParallaxX, y: purpleParallaxY }}
        className="absolute -bottom-24 -right-16 h-[26rem] w-[26rem] rounded-full"
      >
        <motion.div
          className="h-full w-full rounded-full bg-purple-500/[0.08] blur-[120px]"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, -24, 14, 0],
                  y: [0, -20, 12, 0],
                  scale: [1, 1.08, 0.95, 1],
                }
          }
          transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Subtle mid-canvas pink-violet blend */}
      <motion.div
        style={prefersReduced ? undefined : { x: centerParallaxX, y: centerParallaxY }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full"
      >
        <motion.div
          className="h-full w-full rounded-full bg-fuchsia-500/[0.05] blur-[100px]"
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, 18, -18, 0],
                  y: [0, -14, 16, 0],
                }
          }
          transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  );
}

interface MagneticEmailProps {
  prefersReduced: boolean | null;
}

function MagneticEmail({ prefersReduced }: MagneticEmailProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    // Keep magnetic pull subtle so the target remains easy to click
    rawX.set(Math.max(-10, Math.min(10, offsetX * 0.14)));
    rawY.set(Math.max(-6, Math.min(6, offsetY * 0.18)));
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const handleCopy = async () => {
    let didCopy = false;
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      didCopy = true;
    } catch {
      // Fallback for environments where Clipboard API is restricted
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        didCopy = document.execCommand("copy");
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="pt-1 space-y-2">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
        HAVE SOMETHING IN MIND?
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <motion.button
          ref={containerRef}
          type="button"
          onClick={handleCopy}
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          style={prefersReduced ? undefined : { x, y }}
          aria-label={`Copy email address ${CONTACT_EMAIL}`}
          className="group relative inline-flex items-center gap-1.5 py-1 text-left text-lg sm:text-xl font-semibold text-zinc-900 transition-colors duration-300 hover:text-[#f1204a] focus-visible:text-[#f1204a] focus-visible:outline-none cursor-pointer"
        >
          <span>{CONTACT_EMAIL}</span>
          <motion.span
            className="inline-flex items-center"
            animate={
              prefersReduced
                ? undefined
                : { x: isHovered ? 4 : 0, y: isHovered ? -1 : 0 }
            }
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.span>

          {/* Expanding underline */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full transition-transform duration-300 ease-out",
              isHovered || copied
                ? "scale-x-100 bg-[#f1204a]"
                : "scale-x-[0.35] bg-zinc-300"
            )}
          />
        </motion.button>

        <AnimatePresence mode="wait">
          {copied ? (
            <motion.span
              key="copied"
              initial={prefersReduced ? false : { opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              role="status"
              className="inline-flex items-center gap-1 rounded-full bg-[#f1204a]/10 px-2.5 py-1 text-xs font-semibold text-[#f1204a]"
            >
              Email copied!
              <Check className="w-3.5 h-3.5" />
            </motion.span>
          ) : isHovered ? (
            <motion.span
              key="hint"
              initial={prefersReduced ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, x: -4 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white/90 px-2.5 py-1 text-xs font-medium text-zinc-600 shadow-2xs"
            >
              <Copy className="w-3 h-3 text-[#f1204a]" />
              Copy email
            </motion.span>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

interface AnimatedFieldProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
  prefersReduced: boolean | null;
}

function AnimatedField({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required = true,
  multiline = false,
  rows = 4,
  disabled = false,
  prefersReduced,
}: AnimatedFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isActive = isFocused || value.length > 0;

  const sharedClassName = cn(
    "w-full rounded-lg border bg-white px-3.5 pt-5 pb-2.5 text-sm text-zinc-900 transition-colors duration-200 focus:outline-none disabled:opacity-60",
    isFocused ? "border-[#f1204a]" : "border-zinc-300 hover:border-zinc-400",
    isFocused ? "placeholder:text-zinc-400" : "placeholder:text-transparent",
    multiline && "resize-none"
  );

  return (
    <motion.div
      className="relative rounded-lg"
      animate={
        prefersReduced
          ? undefined
          : {
              boxShadow: isFocused
                ? "0 0 0 3px rgba(241, 32, 74, 0.12)"
                : "0 0 0 0px rgba(241, 32, 74, 0)",
            }
      }
      transition={{ duration: 0.2 }}
    >
      <motion.label
        htmlFor={id}
        initial={false}
        animate={
          prefersReduced
            ? undefined
            : {
                y: isActive ? 0 : 12,
                scale: isActive ? 0.85 : 1,
                color: isFocused ? "#f1204a" : isActive ? "#52525b" : "#71717a",
              }
        }
        transition={{ duration: 0.18, ease: "easeOut" }}
        className={cn(
          "pointer-events-none absolute left-3.5 top-1.5 origin-left text-xs font-medium",
          prefersReduced &&
            (isFocused
              ? "text-[#f1204a]"
              : isActive
                ? "text-zinc-600"
                : "translate-y-3 text-sm text-zinc-500")
        )}
      >
        {label}
      </motion.label>

      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          disabled={disabled}
          className={sharedClassName}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          disabled={disabled}
          className={sharedClassName}
        />
      )}
    </motion.div>
  );
}

export const ContactSection = () => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isSubmitHovered, setIsSubmitHovered] = useState(false);

  // Subtle interactive ambient glow tracking scroll + pointer
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const scrollIntensity = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [0.65, 1, 0.7]
  );

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 60, damping: 24 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 60, damping: 24 });

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleSectionMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const headingLineVariants = prefersReduced
    ? undefined
    : {
        hidden: { opacity: 0, y: "100%", filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: "0%",
          filter: "blur(0px)",
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
        },
      };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setFeedback(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setFeedback(
          payload.error || "Something went wrong. Please check your details and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(payload.message || "Message sent! I will get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative bg-white py-20 px-4 sm:px-6 md:px-8 lg:px-12 overflow-hidden"
    >
      <AmbientGlowBackground
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        scrollIntensity={scrollIntensity}
        prefersReduced={prefersReduced}
      />

      {/* Large typographic background */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ fontSize: "12rem", lineHeight: 1, userSelect: "none" }}
        animate={prefersReduced ? undefined : { opacity: [0.02, 0.04, 0.02] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
      >
        <span className="text-zinc-200 font-bold uppercase">
          LET&apos;S BUILD SOMETHING.
        </span>
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left side – personal connection */}
        <motion.div
          initial={prefersReduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={
            prefersReduced
              ? undefined
              : {
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }
          }
          className="space-y-6"
        >
          <p className="text-sm text-[#f1204a] font-medium tracking-wider uppercase">
            HAVE A PROJECT IN MIND?
          </p>

          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-snug"
            initial={prefersReduced ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.16 } },
            }}
          >
            <span className="block overflow-hidden">
              <motion.span className="block" variants={headingLineVariants}>
                LET&apos;S TURN YOUR
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block" variants={headingLineVariants}>
                NEXT IDEA INTO{" "}
                <span className="text-[#f1204a]">REALITY.</span>
              </motion.span>
            </span>
          </motion.h2>

          <p className="text-zinc-600 max-w-md">
            Whether you&apos;re looking to build a digital product, develop an
            intelligent application, automate business processes or simply
            discuss an interesting opportunity, I&apos;d love to hear from you.
          </p>

          <MagneticEmail prefersReduced={prefersReduced} />

          <div className="space-y-4 pt-2">
            {/* Social links – floating icon + pink glow + fade-in platform name + arrow */}
            <div className="flex flex-wrap items-center gap-4">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  whileHover={prefersReduced ? undefined : "hover"}
                  whileFocus={prefersReduced ? undefined : "hover"}
                  initial="rest"
                  className="group relative inline-flex items-center gap-2 text-zinc-700 transition-colors duration-200 hover:text-[#f1204a] focus-visible:text-[#f1204a] focus-visible:outline-none"
                >
                  <motion.span
                    variants={{
                      rest: { y: 0 },
                      hover: { y: -3 },
                    }}
                    transition={{ type: "spring", stiffness: 360, damping: 20 }}
                    className="relative flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/90 bg-white/90 shadow-2xs transition-colors duration-200 group-hover:border-[#f1204a]/40 group-focus-visible:border-[#f1204a]/40"
                  >
                    {/* Pink glow behind selected icon */}
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1.5 rounded-full bg-[#f1204a]/25 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <span className="relative z-10 flex items-center justify-center">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="w-4 h-4"
                      >
                        <path d={social.iconPath} />
                      </svg>
                    </span>
                  </motion.span>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-wide opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0">
                    <span>{social.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </motion.a>
              ))}
            </div>

            <ul className="space-y-1.5 text-sm text-zinc-600">
              <li>
                <strong className="text-zinc-800">Location:</strong> Cameroon
              </li>
              <li>
                <strong className="text-zinc-800">Availability:</strong> Open
                for new projects
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Right side – contact form */}
        <motion.form
          initial={prefersReduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={
            prefersReduced
              ? undefined
              : {
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, delay: 0.2 },
                  },
                }
          }
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl bg-zinc-50/90 p-6 sm:p-8 shadow-sm backdrop-blur-xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatedField
              id="contact-name"
              name="name"
              label="Your name"
              placeholder="Jane Doe"
              value={formData.name}
              onChange={handleChange}
              disabled={status === "submitting"}
              prefersReduced={prefersReduced}
            />
            <AnimatedField
              id="contact-email"
              type="email"
              name="email"
              label="Email address"
              placeholder="jane@company.com"
              value={formData.email}
              onChange={handleChange}
              disabled={status === "submitting"}
              prefersReduced={prefersReduced}
            />
          </div>

          <AnimatedField
            id="contact-subject"
            name="subject"
            label="Subject / Project type"
            placeholder="Full-stack web app, AI workflow..."
            value={formData.subject}
            onChange={handleChange}
            disabled={status === "submitting"}
            prefersReduced={prefersReduced}
          />

          <AnimatedField
            id="contact-message"
            name="message"
            label="Tell me about your project"
            placeholder="Share your timeline, goals, or any helpful context..."
            value={formData.message}
            onChange={handleChange}
            multiline
            rows={4}
            disabled={status === "submitting"}
            prefersReduced={prefersReduced}
          />

          <div className="flex flex-col gap-3 pt-1">
            <motion.button
              type="submit"
              disabled={status === "submitting"}
              onHoverStart={() => setIsSubmitHovered(true)}
              onHoverEnd={() => setIsSubmitHovered(false)}
              whileHover={
                prefersReduced || status === "submitting"
                  ? undefined
                  : { scale: 1.02 }
              }
              whileTap={
                prefersReduced || status === "submitting"
                  ? undefined
                  : { scale: 0.98 }
              }
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className={cn(
                "inline-flex w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-80",
                status === "success"
                  ? "bg-emerald-600 hover:bg-emerald-600"
                  : "bg-[#f1204a] hover:bg-[#e30076]"
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {status === "submitting" ? (
                  <motion.span
                    key="submitting"
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>SENDING...</span>
                  </motion.span>
                ) : status === "success" ? (
                  <motion.span
                    key="success"
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2"
                  >
                    <span>MESSAGE SENT</span>
                    <Check className="w-4 h-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-2"
                  >
                    <span>SEND MESSAGE</span>
                    <motion.span
                      className="inline-flex items-center"
                      animate={
                        prefersReduced
                          ? undefined
                          : { x: isSubmitHovered ? 4 : 0 }
                      }
                      transition={{ type: "spring", stiffness: 340, damping: 20 }}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <AnimatePresence>
              {feedback && (
                <motion.p
                  key={status}
                  role={status === "error" ? "alert" : "status"}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "text-sm font-medium",
                    status === "error" ? "text-[#f1204a]" : "text-emerald-700"
                  )}
                >
                  {feedback}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.form>
      </div>
    </section>
  );
};
