import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { ABOUT } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          label="About Me"
          title="Building Practical Software With Strong Fundamentals"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-7"
          >
            {ABOUT.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base leading-relaxed text-zinc-300 sm:text-[1.05rem]">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5"
          >
            {ABOUT.highlights.map((item) => (
              <div
                key={item.label}
                className="card-surface flex flex-col justify-between rounded-xl p-5"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {item.label}
                </span>
                <p className="mt-2 font-display text-sm font-semibold text-zinc-100 sm:text-base">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

