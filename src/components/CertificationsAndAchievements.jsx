import { motion } from 'framer-motion';
import { Award, ArrowUpRight, Trophy } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';
import { LeetCodeIcon } from './SocialIcons';

export default function CertificationsAndAchievements() {
  return (
    <>
      {/* Certifications */}
      <section
        id="certifications"
        className="border-b border-white/[0.06] bg-zinc-950/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            index="06"
            label="Certifications"
            title="Verified Credentials & Coursework"
          />

          <div className="grid gap-5 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="card-surface flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400">
                    <Award className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-zinc-100">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{cert.focus}</p>
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    Issued by {cert.issuer}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="border-b border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            index="07"
            label="Achievements"
            title="Competitive Coding & Problem Solving"
          />

          {ACHIEVEMENTS.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="card-surface flex flex-col justify-between gap-8 rounded-2xl p-7 sm:p-9 lg:flex-row lg:items-center"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/10 px-4">
                  <span className="font-display text-3xl font-bold tracking-tight text-sky-300">
                    {item.metric}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-400">
                    <Trophy className="h-3.5 w-3.5" />
                    Data Structures &amp; Algorithms
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>

              <a
                href={item.linkUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-sky-400/35 bg-sky-400/10 px-5 py-3 text-sm font-semibold text-sky-300 transition-colors hover:bg-sky-400 hover:text-zinc-950"
              >
                <LeetCodeIcon className="h-4 w-4" />
                <span>{item.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

