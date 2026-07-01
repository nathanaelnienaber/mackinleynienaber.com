import { MediaGrid } from "@/components/MediaGrid";
import { VideoBlock } from "@/components/VideoBlock";
import type { MediaPlaceholder } from "@/data/site-content";

type FeatureSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  ctaHref: string;
  media?: MediaPlaceholder[];
  mediaColumns?: 2 | 3 | 4;
  video?: boolean;
  videoSrc?: string;
  videoPoster?: string;
  videoLabel?: string;
  reverse?: boolean;
  dark?: boolean;
};

export function FeatureSection({
  id,
  eyebrow,
  title,
  description,
  cta,
  ctaHref,
  media,
  mediaColumns = 4,
  video = false,
  videoSrc,
  videoPoster,
  videoLabel,
  reverse = false,
  dark = false,
}: FeatureSectionProps) {
  const content = (
    <div className="flex flex-col justify-center">
      <p className="font-serif text-lg italic text-muted sm:text-xl">{eyebrow}</p>
      <h2 className="mt-4 font-display text-5xl tracking-[0.06em] text-foreground sm:text-6xl lg:text-7xl">
        {title.toUpperCase()}
      </h2>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
        {description}
      </p>
      <a href={ctaHref} className="btn-primary mt-8 w-fit">
        {cta}
      </a>
    </div>
  );

  const visual = (
    <div className="space-y-4">
      {video && videoSrc && videoPoster && (
        <VideoBlock
          label={videoLabel ?? title}
          src={videoSrc}
          poster={videoPoster}
        />
      )}
      {media && media.length > 0 && (
        <MediaGrid items={media} columns={mediaColumns} />
      )}
    </div>
  );

  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-border px-6 py-20 lg:px-10 lg:py-28 ${dark ? "bg-surface" : ""}`}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {reverse ? (
          <>
            <div className="lg:order-2">{content}</div>
            <div className="lg:order-1">{visual}</div>
          </>
        ) : (
          <>
            {content}
            {visual}
          </>
        )}
      </div>
    </section>
  );
}
