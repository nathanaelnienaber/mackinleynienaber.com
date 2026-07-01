import { FeatureSection } from "@/components/FeatureSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NextEvents } from "@/components/NextEvents";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { VentureShowcase } from "@/components/VentureShowcase";
import { VideoBlock } from "@/components/VideoBlock";
import {
  about,
  communityService,
  fans,
  qa,
  sports,
  ventures,
} from "@/data/site-content";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <NextEvents />

        <FeatureSection
          id="sports"
          eyebrow={sports.eyebrow}
          title={sports.title}
          description={sports.description}
          cta={sports.cta}
          ctaHref={sports.ctaHref}
          video
          videoSrc={sports.videoSrc}
          videoPoster={sports.videoPoster}
          videoLabel="Sports highlights"
          media={sports.media}
          mediaColumns={4}
        />

        <section
          id="about"
          className="scroll-mt-24 border-t border-border bg-surface px-6 py-20 lg:px-10 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <VideoBlock
              label="About Mackinley"
              src={about.videoSrc}
              poster={about.videoPoster}
            />
            <div>
              <p className="font-serif text-lg italic text-muted sm:text-xl">
                {about.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-5xl tracking-[0.06em] text-foreground sm:text-6xl lg:text-7xl">
                {about.title.toUpperCase()}
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                {about.description}
              </p>
              <a href={about.ctaHref} className="btn-primary mt-8 inline-flex">
                {about.cta}
              </a>
            </div>
          </div>
        </section>

        <FeatureSection
          id="community"
          eyebrow={communityService.eyebrow}
          title={communityService.title}
          description={
            communityService.comingSoon
              ? communityService.placeholder
              : communityService.description
          }
          cta={communityService.cta}
          ctaHref={communityService.ctaHref}
          video
          videoSrc={communityService.videoSrc}
          videoPoster={communityService.videoPoster}
          videoLabel="Community projects"
          media={communityService.media}
          mediaColumns={3}
          reverse
          dark
        />

        <section
          id="ventures"
          className="scroll-mt-24 border-t border-border px-6 py-20 lg:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <p className="font-serif text-lg italic text-muted sm:text-xl">
              {ventures.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-5xl tracking-[0.06em] text-foreground sm:text-6xl lg:text-7xl">
              {ventures.title.toUpperCase()}
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {ventures.description}
            </p>
            <div className="mt-16">
              <VentureShowcase items={ventures.items} />
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-surface px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-serif text-lg italic text-muted sm:text-xl">
                {fans.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-5xl tracking-[0.06em] text-foreground sm:text-6xl">
                {fans.title.toUpperCase()}
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                {fans.description}
              </p>
              <a href={fans.ctaHref} className="btn-primary mt-8 inline-flex">
                {fans.cta}
              </a>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <PlaceholderImage
                src={fans.imageSrc}
                alt={fans.imageAlt}
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 text-[10px] font-medium uppercase tracking-[0.25em] text-white/80">
                Fan celebration
              </span>
            </div>
          </div>
        </section>

        <section
          id="qa"
          className="scroll-mt-24 border-t border-border px-6 py-20 lg:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-lg italic text-muted sm:text-xl">
              {qa.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-5xl tracking-[0.06em] text-foreground sm:text-6xl lg:text-7xl">
              {qa.title.toUpperCase()}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {qa.description}
            </p>
            <a href={qa.ctaHref} className="btn-primary mt-8 inline-flex">
              {qa.cta}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
