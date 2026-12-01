import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

// Static data – replace with a fetch from your admin backend when ready
const experiences = [
  {
    organization: 'Common Factor',
    period: 'Jun 2026 – Dec 2026 (6 months)',
    position: 'Backend Developer Intern',
    description:
      'Participated in collaborative software development projects, focusing on backend engineering with NestJS, REST APIs, and database interactions. Also contributed to frontend work using Vite.js, React Native, and Flutter. Selected project: PayUnit Loyalty Programme.',
    details: {
      responsibilities: [
        'Developed NestJS services and REST APIs.',
        'Integrated PostgreSQL database schemas.',
        'Collaborated via GitLab CI/CD pipelines.',
        'Contributed to a cross‑platform Vite + React Native + Flutter prototype.',
      ],
      technologies: ['NestJS', 'Node.js', 'PostgreSQL', 'React Native', 'Flutter', 'GitLab'],
    },
  },
  {
    organization: 'Seven Advanced Academy',
    period: 'Oct 2026 – Mar 2028 (18 months)',
    position: 'Software Development Trainee',
    description:
      'Fullstack Web Development programme covering Next.js, React.js, Python, Django and overall full‑stack engineering. Built multiple hands‑on projects that solidified my software engineering foundation.',
    details: {
      responsibilities: [
        'Built full‑stack apps with Next.js + Django REST.',
        'Implemented CI pipelines with GitHub Actions.',
        'Worked with relational databases (PostgreSQL, SQLite).',
      ],
      technologies: ['Next.js', 'React', 'Python', 'Django', 'PostgreSQL', 'GitHub Actions'],
    },
  },
  {
    organization: 'Che Logistics Maritime Services',
    period: '2020 – 2025',
    position: 'Mail Manager · Maritime Operations',
    description:
      'Managed business correspondence, RFQs, quotation preparation, vessel order processing and delivery coordination, developing strong organisational and communication skills.',
    details: {
      responsibilities: [
        'Handled inbound/outbound email traffic.',
        'Prepared commercial quotations and RFQs.',
        'Co‑ordinated vessel supply logistics.',
      ],
      technologies: [],
    },
  },
];

/**
 * Experience & Journey section – premium, editorial‑style animations.
 *   • Cinematic intro text reveal with mask effect.
 *   • Staggered column‑heading animation.
 *   • Row‑wise staggered reveal (org, period, position, description, link).
 *   • Hover: pink accent on org name, subtle background tint, arrow shift.
 *   • Click “View Details” → expandable panel with responsibilities & tech tags.
 *   • Soft pink radial glow behind the whole section (non‑intrusive).
 */
export const ExperienceJourneyTable = () => {
  const prefersReduced = useReducedMotion();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const toggleExpand = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return (
    <section
      id="experience"
      className="bg-white py-16 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 relative overflow-hidden scroll-mt-24"
    >
      {/* Soft pink radial glow – moves very slightly on scroll */}
      <motion.div
        className="absolute right-0 top-1/4 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(241,32,74,0.08), transparent)',
        }}
        animate={prefersReduced ? {} : { y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section introduction */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-center text-zinc-900 mb-2"
            variants={prefersReduced ? {} : {
              hidden: { opacity: 0, y: -20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
            }}
          >
            EXPERIENCE & JOURNEY
          </motion.h2>
          <motion.p
            className="text-center text-zinc-600 max-w-2xl mx-auto mb-4"
            variants={prefersReduced ? {} : {
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } },
            }}
          >
            The experiences, environments and opportunities that have shaped my professional development.
          </motion.p>

        </motion.div>

        {/* Column headings */}
        <motion.div
          className="grid grid-cols-3 gap-4 bg-zinc-50 py-2 px-3 rounded-t-lg text-sm font-medium text-zinc-600 mb-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={prefersReduced ? {} : {
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15, duration: 0.4 } },
          }}
        >
          <motion.div>ORGANIZATION / PERIOD</motion.div>
          <motion.div>POSITION</motion.div>
          <motion.div>DESCRIPTION</motion.div>
        </motion.div>

        {/* Experience rows */}
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            className=""
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={prefersReduced ? {} : {
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: idx * 0.15 } },
            }}
          >
            <div className="grid grid-cols-3 gap-4 py-4 px-3 transition-colors hover:bg-white/30 hover:backdrop-blur-md hover:shadow-sm hover:border border-white/20 rounded-lg">
              {/* Organization + period */}
              <motion.div
                className="text-zinc-800"
                whileHover={{ color: '#f1204a' }}
                transition={{ type: 'spring', stiffness: 300 }}
                variants={prefersReduced ? {} : {
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                }}
              >
                <div className="font-medium">{exp.organization}</div>
                <div className="text-sm text-zinc-500 mt-1">{exp.period}</div>
              </motion.div>

              {/* Position */}
              <motion.div
                className="text-zinc-800 font-medium flex items-center"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                variants={prefersReduced ? {} : {
                  hidden: { opacity: 0, x: 20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.3, delay: 0.05 } },
                }}
              >
                {exp.position}
              </motion.div>

              {/* Description + button */}
              <motion.div
                className="text-sm text-zinc-600 leading-relaxed flex flex-col justify-between"
                variants={prefersReduced ? {} : {
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.3, delay: 0.1 } },
                }}
              >
                <span>{exp.description}</span>
                <button
                  className="mt-2 text-indigo-600 hover:underline font-medium text-sm self-start"
                  onClick={() => toggleExpand(idx)}
                >
                  {expandedIdx === idx ? 'Hide Details ↗' : 'View Details ↗'}
                </button>
              </motion.div>
            </div>

            {/* Expandable panel */}
            {expandedIdx === idx && (
              <motion.div
                className="bg-zinc-50 p-4 mt-2 rounded-lg"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <h4 className="font-medium text-zinc-800 mb-2">Key responsibilities</h4>
                <ul className="list-disc list-inside text-sm text-zinc-700 mb-4">
                  {exp.details.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
                {exp.details.technologies.length > 0 && (
                  <>
                    <h4 className="font-medium text-zinc-800 mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.details.technologies.map((tech, i) => (
                        <motion.span
                          key={i}
                          className="px-2 py-0.5 bg-white border border-zinc-200 rounded text-xs text-zinc-600"
                          whileHover={{ scale: 1.05, backgroundColor: '#f5f5ff' }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};
