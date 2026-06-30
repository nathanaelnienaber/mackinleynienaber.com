import type { Achievement } from "@/data/site-content";

type AchievementListProps = {
  items: Achievement[];
};

export function AchievementList({ items }: AchievementListProps) {
  return (
    <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
      {items.map((item, index) => (
        <li
          key={`${item.title}-${index}`}
          className="bg-surface-elevated p-8 transition-colors hover:bg-[#1a1a1a]"
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-xl tracking-[0.06em] text-white">
              {item.title.toUpperCase()}
            </h3>
            {item.year && (
              <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                {item.year}
              </span>
            )}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-neutral-500">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
