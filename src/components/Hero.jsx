import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Terminal,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

const PILLARS = [
  {
    code: '01',
    title: 'Backend & APIs',
    detail: 'Python, Django, Flask, Java & Spring Boot',
  },
  {
    code: '02',
    title: 'Frontend Interfaces',
    detail: 'React.js, JavaScript, HTML5, CSS3',
  },
  {
    code: '03',
    title: 'Data & Algorithms',
    detail: 'SQL, PostgreSQL, SQLite & 150+ LeetCode',
  },
];

export default function Hero() {
  const [resumeNotice, setResumeNotice] = useState(null);

  const handleResumeDownload = async (event) => {
    event.preventDefault();
    setResumeNotice(null);

    try {
      const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = PROFILE.resumePath;
        link.download = PROFILE.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setResumeNotice({
          type: 'success',
          text: 'Downloading resume PDF...',
        });
      } else {
        setResumeNotice({
          type: 'info',
          text: `Place your PDF at public${PROFILE.resumePath} to enable direct download.`,
        });
      }
    } catch {
      setResumeNotice({
        type: 'info',
        text: `Place your PDF at public${PROFILE.resumePath} to enable direct download.`,
      });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_65%_50%_at_50%_-15%,rgba(56,189,248,0.11),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>

            <p className="font-mono text-sm font-medium tracking-wider text-sky-400">
              Hi, I&apos;m
            </p>

            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {PROFILE.displayName}
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-zinc-200 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[1.05rem]">
              {PROFILE.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900/90 px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-sky-400/40 hover:bg-zinc-800/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Download className="h-4 w-4 text-sky-400" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-transparent px-4 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.04] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Mail className="h-4 w-4 text-zinc-400" />
                Contact Me
              </a>
            </div>

            {resumeNotice && (
              <div
                role="status"
                className={`mt-4 inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs ${
                  resumeNotice.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-sky-400/30 bg-sky-400/10 text-sky-200'
                }`}
              >
                {resumeNotice.type === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{resumeNotice.text}</span>
              </div>
            )}

            {/* Social Links & Location */}
            <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/[0.06] pt-6">
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.socials.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LeetCode Profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
                >
                  <LeetCodeIcon className="h-4 w-4" />
                  <span>LeetCode</span>
                </a>
              </div>

              <span className="hidden h-4 w-px bg-zinc-800 sm:inline-block" aria-hidden="true" />

              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {PROFILE.location}
              </span>
            </div>
          </motion.div>

          {/* Right Engineered Visual Panel (No Photo) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="card-surface overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
              {/* Top Editor Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-zinc-950/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>
                <span className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 text-sky-400" />
                  engineer.profile.json
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  2027
                </span>
              </div>

              {/* Specification Rows */}
              <div className="space-y-5 p-5 sm:p-6">
                <div className="rounded-xl border border-white/[0.06] bg-zinc-950/60 p-4 font-mono text-xs leading-6">
                  <div className="text-zinc-500">{'{'}</div>
                  <div className="pl-4">
                    <span className="text-sky-400">&quot;role&quot;</span>
                    <span className="text-zinc-500">: </span>
                    <span className="text-zinc-200">&quot;Software Engineer (Fresher)&quot;</span>
                    <span className="text-zinc-500">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-400">&quot;degree&quot;</span>
                    <span className="text-zinc-500">: </span>
                    <span className="text-zinc-200">&quot;B.E. CSE · Class of 2027&quot;</span>
                    <span className="text-zinc-500">,</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-400">&quot;focus&quot;</span>
                    <span className="text-zinc-500">: [</span>
                    <span className="text-emerald-300">&quot;Python&quot;</span>
                    <span className="text-zinc-500">, </span>
                    <span className="text-emerald-300">&quot;Backend&quot;</span>
                    <span className="text-zinc-500">, </span>
                    <span className="text-emerald-300">&quot;Full-Stack&quot;</span>
                    <span className="text-zinc-500">],</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-400">&quot;leetcode&quot;</span>
                    <span className="text-zinc-500">: </span>
                    <span className="text-zinc-200">&quot;150+ problems solved&quot;</span>
                  </div>
                  <div className="text-zinc-500">{'}'}</div>
                </div>

                {/* Engineering Pillars */}
                <div className="space-y-2.5">
                  {PILLARS.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/15"
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold text-sky-400">
                        {pillar.code}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-zinc-100">
                          {pillar.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-zinc-400">{pillar.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
