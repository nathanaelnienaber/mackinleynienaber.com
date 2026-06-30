type SectionHeadingProps = {
  id: string;
  number: string;
  title: string;
  intro: string;
};

export function SectionHeading({
  id,
  number,
  title,
  intro,
}: SectionHeadingProps) {
  return (
    <div id={id} className="scroll-mt-28">
      <div className="flex items-start gap-6 sm:gap-10">
        <span className="font-display text-6xl leading-none text-white/[0.06] sm:text-8xl">
          {number}
        </span>
        <div className="pt-2 sm:pt-4">
          <h2 className="font-display text-4xl tracking-[0.08em] text-white sm:text-5xl lg:text-6xl">
            {title.toUpperCase()}
          </h2>
          <div className="mt-4 h-px w-16 bg-accent" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            {intro}
          </p>
        </div>
      </div>
    </div>
  );
}
