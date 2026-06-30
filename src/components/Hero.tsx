import { heroStats, siteConfig } from "@/data/site-content";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 hero-grid" />
      <div className="pointer-events-none absolute inset-0 hero-glow" />
      <div className="pointer-events-none absolute inset-0 hero-grain" />

      <div className="pointer-events-none absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-white/[0.02] blur-[100px]" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 lg:px-10 lg:pb-24">
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.4em] text-accent">
          Official Site · {siteConfig.domain}
        </p>

        <h1 className="select-none leading-[0.85]">
          <span className="font-display block text-[clamp(4.5rem,16vw,13rem)] tracking-[0.04em] text-outline">
            {siteConfig.firstName.toUpperCase()}
          </span>
          <span className="font-display block text-[clamp(4.5rem,16vw,13rem)] tracking-[0.04em] text-white">
            {siteConfig.lastName.toUpperCase()}
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-lg font-medium tracking-wide text-white sm:text-xl">
              Multi-Sport Athlete
            </p>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400 sm:text-base">
              {siteConfig.tagline}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#sports"
                className="inline-flex items-center bg-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-black transition-all hover:bg-white"
              >
                View Highlights
              </a>
              <a
                href="#ventures"
                className="inline-flex items-center border border-white/20 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all hover:border-white hover:bg-white/5"
              >
                The Ventures
              </a>
            </div>
          </div>

          <dl className="flex gap-10 border-t border-white/10 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-5xl leading-none text-white lg:text-6xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-500">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-center px-6 pb-10 lg:px-10">
        <a
          href="#sports"
          aria-label="Scroll to content"
          className="flex flex-col items-center gap-2 text-neutral-600 transition-colors hover:text-neutral-400"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="block h-8 w-px bg-gradient-to-b from-neutral-600 to-transparent" />
        </a>
      </div>
    </section>
  );
}
