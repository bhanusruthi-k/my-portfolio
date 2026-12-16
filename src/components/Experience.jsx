import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          label="Experience"
          title="Internship Experience"
          subtitle="Hands-on software development experience across team full-stack engineering and responsive frontend development."
        />

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:hidden before:w-px before:bg-zinc-800 md:before:block">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.role + exp.period}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="relative md:pl-14"
            >
              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-0 hidden h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-[#09090b] text-sky-400 md:flex"
              >
                <Briefcase className="h-4 w-4" />
              </div>

              <div className="card-surface rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col justify-between gap-3 border-b border-white/[0.06] pb-5 sm:flex-row sm:items-center">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
                      {exp.type}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-zinc-100">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-zinc-400">{exp.company}</p>
                  </div>

                  <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/90 px-3 py-1.5 font-mono text-xs text-zinc-300">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    {exp.period}
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-[0.95rem]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

