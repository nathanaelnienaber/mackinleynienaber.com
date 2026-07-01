import { PlaceholderImage } from "@/components/PlaceholderImage";
import type { PortfolioItem } from "@/data/site-content";

const statusLabels: Record<NonNullable<PortfolioItem["status"]>, string> = {
  active: "Active",
  building: "In Development",
  past: "Archive",
};

type VentureShowcaseProps = {
  items: PortfolioItem[];
};

export function VentureShowcase({ items }: VentureShowcaseProps) {
  return (
    <div className="space-y-16">
      {items.map((item, index) => (
        <article
          key={item.title}
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div className={index % 2 === 1 ? "lg:order-2" : ""}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <PlaceholderImage
                src={item.imageSrc}
                alt={item.imageAlt}
                sizes="(max-width: 1024px) 100vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 font-display text-5xl tracking-[0.08em] text-white/90">
                {item.title.toUpperCase()}
              </span>
              {item.status && (
                <span className="absolute right-5 top-5 border border-white/20 bg-black/30 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
                  {statusLabels[item.status]}
                </span>
              )}
            </div>
          </div>

          <div className={index % 2 === 1 ? "lg:order-1" : ""}>
            <h3 className="font-display text-4xl tracking-[0.06em] text-foreground sm:text-5xl">
              {item.title.toUpperCase()}
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              {item.description}
            </p>
            <ul className="mt-6 space-y-3">
              {item.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-xs leading-relaxed text-muted sm:text-sm"
                >
                  <span className="mt-2 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
            {item.cta && (
              <a href={item.ctaHref ?? "#ventures"} className="btn-primary mt-8 inline-flex">
                {item.cta}
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
