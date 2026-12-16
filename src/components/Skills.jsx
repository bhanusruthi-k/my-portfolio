import { motion } from 'framer-motion';
import { Code2, Cpu, Layout, Server, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Wrench,
  Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="border-b border-white/[0.06] bg-zinc-950/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          label="Technical Skills"
          title="Languages, Frameworks & Core Foundations"
          subtitle="Core technologies and computer science concepts applied across my coursework, internships, and software projects."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const isWide = category.title === 'Core Computer Science';

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`card-surface rounded-2xl p-6 ${isWide ? 'md:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {String(category.skills.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-zinc-900/80 px-3 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-sky-400/35 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

