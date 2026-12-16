export default function SectionHeading({ index, label, title, subtitle }) {
  return (
    <div className="mb-12 md:mb-14">
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-widest text-sky-400">
          {index}
        </span>
        <span className="h-px w-8 bg-zinc-800" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
          {label}
        </span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

