type VideoBlockProps = {
  label?: string;
  src: string;
  poster: string;
  className?: string;
};

export function VideoBlock({
  label = "Video",
  src,
  poster,
  className = "",
}: VideoBlockProps) {
  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-black ${className}`}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={poster}
        className="h-full w-full object-cover"
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video.
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
      <span className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.25em] text-white/70">
        {label}
      </span>
    </div>
  );
}
