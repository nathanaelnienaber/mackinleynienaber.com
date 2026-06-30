import { AchievementList } from "@/components/AchievementList";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PortfolioCard } from "@/components/PortfolioCard";
import { SectionHeading } from "@/components/SectionHeading";
import {
  communityService,
  sports,
  ventures,
} from "@/data/site-content";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />

        <section className="px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl space-y-16">
            <SectionHeading
              id="sports"
              number={sports.number}
              title={sports.title}
              intro={sports.intro}
            />
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
              {sports.items.map((sport, index) => (
                <PortfolioCard key={sport.title} item={sport} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl space-y-16">
            <SectionHeading
              id="ventures"
              number={ventures.number}
              title={ventures.title}
              intro={ventures.intro}
            />
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
              {ventures.items.map((venture, index) => (
                <PortfolioCard
                  key={venture.title}
                  item={venture}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/[0.06] px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl space-y-16">
            <SectionHeading
              id="community"
              number={communityService.number}
              title={communityService.title}
              intro={communityService.intro}
            />

            {communityService.comingSoon &&
            communityService.accomplishments.length === 0 ? (
              <div className="border border-white/[0.06] bg-surface-elevated p-12 text-center sm:p-16">
                <p className="font-display text-3xl tracking-[0.08em] text-neutral-600">
                  COMING SOON
                </p>
                <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-neutral-500">
                  {communityService.placeholder}
                </p>
              </div>
            ) : (
              <AchievementList items={communityService.accomplishments} />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
