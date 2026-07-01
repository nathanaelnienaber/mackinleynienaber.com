import { PlaceholderImage } from "@/components/PlaceholderImage";
import type { MediaPlaceholder } from "@/data/site-content";

type MediaGridProps = {
  items: MediaPlaceholder[];
  columns?: 2 | 3 | 4;
};

export function MediaGrid({ items, columns = 4 }: MediaGridProps) {
  const gridClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : columns === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-2";

  return (
    <div className={`grid gap-3 ${gridClass}`}>
      {items.map((item) => (
        <div key={item.label} className="relative aspect-[4/5] overflow-hidden">
          <PlaceholderImage src={item.src} alt={item.alt} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.25em] text-white/80">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
