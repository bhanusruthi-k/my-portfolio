import { Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090b] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="font-display text-base font-bold tracking-tight text-zinc-100 hover:text-sky-300"
            >
              {PROFILE.name}
            </a>
            <p className="mt-1 text-xs text-zinc-500">
              {PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 transition-colors hover:border-sky-400/40 hover:text-zinc-100"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 transition-colors hover:border-sky-400/40 hover:text-zinc-100"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 transition-colors hover:border-sky-400/40 hover:text-zinc-100"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 transition-colors hover:border-sky-400/40 hover:text-zinc-100"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <p>Designed &amp; Built with React</p>
        </div>
      </div>
    </footer>
  );
}
