import type { PortfolioItem } from "@/data/site-content";

const statusLabels: Record<NonNullable<PortfolioItem["status"]>, string> = {
  active: "Active",
  building: "In Development",
  past: "Archive",
};

type PortfolioCardProps = {
  item: PortfolioItem;
  index: number;
};

export function PortfolioCard({ item, index }: PortfolioCardProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden bg-surface-elevated transition-all duration-300 hover:bg-[#1a1a1a]">
      <div
        className={`relative h-36 bg-gradient-to-br ${item.accent}`}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.06%22/%3E%3C/svg%3E')] opacity-50" />
        <span className="absolute bottom-4 left-5 font-display text-7xl leading-none text-white/[0.08]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="card-accent" />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-3xl tracking-[0.06em] text-white">
            {item.title.toUpperCase()}
          </h3>
          {item.status && (
            <span className="shrink-0 border border-white/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-400">
              {statusLabels[item.status]}
            </span>
          )}
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-400">
          {item.description}
        </p>

        <ul className="mt-8 space-y-3 border-t border-white/[0.06] pt-6">
          {item.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-3 text-xs leading-relaxed text-neutral-500"
            >
              <span className="mt-1.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
