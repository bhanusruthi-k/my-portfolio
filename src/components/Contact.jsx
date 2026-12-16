import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const socialCards = [
    {
      name: 'GitHub',
      handle: '@bhanusruthi-k',
      url: PROFILE.socials.github,
      icon: GitHubIcon,
    },
    {
      name: 'LinkedIn',
      handle: 'karadi-bhanu-sruthi',
      url: PROFILE.socials.linkedin,
      icon: LinkedInIcon,
    },
    {
      name: 'LeetCode',
      handle: 'u/bhanusruthi',
      url: PROFILE.socials.leetcode,
      icon: LeetCodeIcon,
    },
  ];

  return (
    <section id="contact" className="bg-zinc-950/50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="08"
          label="Contact"
          title="Let's Build Something Together"
          subtitle="I'm always interested in connecting with people, learning new technologies, and exploring software development opportunities."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 lg:grid-cols-12"
        >
          {/* Direct Email Card */}
          <div className="card-surface flex flex-col justify-between rounded-2xl p-7 sm:p-8 lg:col-span-7">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
                Direct Email
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-zinc-100">
                {PROFILE.email}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Feel free to reach out for software engineering internships, fresher roles, or
                technical collaborations.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-300"
              >
                <Mail className="h-4 w-4" />
                Send Email
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-sky-400/40 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Profiles Grid */}
          <div className="grid gap-3.5 lg:col-span-5">
            {socialCards.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card-surface group flex items-center justify-between rounded-xl px-5 py-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-200 transition-colors group-hover:border-sky-400/40 group-hover:text-sky-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-zinc-100">
                        {social.name}
                      </p>
                      <p className="font-mono text-xs text-zinc-400">{social.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
