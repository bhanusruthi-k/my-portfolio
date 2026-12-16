import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          label="Education"
          title="Academic Background"
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {EDUCATION.map((item, index) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="card-surface flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-400">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{item.period}</span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-zinc-100">
                  {item.degree}
                </h3>
                <p className="mt-2 text-sm text-zinc-400">{item.institution}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                <span className="font-mono text-sm font-semibold text-sky-300">
                  {item.score}
                </span>
                <span className="rounded-full border border-white/[0.08] bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                  {item.status}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

