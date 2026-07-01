import { heroMedia, siteConfig } from "@/data/site-content";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden pt-20">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={heroMedia.poster}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src={heroMedia.videoSrc} type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-black/55" />
      <div className="pointer-events-none absolute inset-0 hero-grain" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-10 pt-24 lg:px-10 lg:pb-16">
        <h1 className="animate-fade-up font-display text-[clamp(3.5rem,14vw,11rem)] leading-[0.9] tracking-[0.02em] text-foreground">
          {siteConfig.firstName}
          <span className="text-accent">{siteConfig.lastName}</span>
        </h1>
      </div>
    </section>
  );
}
