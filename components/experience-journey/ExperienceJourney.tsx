import React from 'react';
import { motion } from 'motion/react';

// Placeholder data – replace with data fetched from your admin backend
const experiences = [
  {
    organization: 'Common Factor',
    period: '2026 · 6 months',
    position: 'Backend Developer Intern',
    description:
      'Participated in collaborative software development projects, focusing on backend engineering with NestJS, REST APIs, and database interactions. Also contributed to frontend work using Vite.js, React Native, and Flutter. Selected project: PayUnit Loyalty Programme.',
  },
  {
    organization: 'Seven Advanced Academy',
    period: '2024 – 2025 (18‑month programme)',
    position: 'Software Development Trainee',
    description:
      'Intensive training covering programming fundamentals, full‑stack development, database design, and modern web frameworks. Built multiple hands‑on projects that solidified my software engineering foundation.',
  },
  {
    organization: 'Che Logistics Maritime Services',
    period: '2020',
    position: 'Mail Manager · Maritime Operations',
    description:
      'Managed business correspondence, RFQs, commercial quotations, and vessel supply orders. Coordinated deliveries and maintained communication with customers and suppliers, developing strong organisational and coordination skills.',
  },
];

export const ExperienceJourney = () => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-zinc-900 mb-6">
          EXPERIENCE & JOURNEY
        </h2>
        <p className="text-center text-zinc-600 max-w-3xl mx-auto mb-12">
          The experiences, environments and opportunities that have shaped my professional development.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, translateY: 20 }}
              whileInView={{ opacity: 1, translateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="border border-zinc-200 rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-semibold text-zinc-800 mb-2">
                {exp.organization}
              </h3>
              <p className="text-sm text-zinc-500 mb-1">{exp.period}</p>
              <p className="font-medium text-zinc-700 mb-3">{exp.position}</p>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {exp.description}
              </p>
              {/* Expandable placeholder – you can replace with a modal or accordion later */}
              <button
                className="mt-4 text-sm font-medium text-indigo-600 hover:underline"
                type="button"
              >
                View Details ↗
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
