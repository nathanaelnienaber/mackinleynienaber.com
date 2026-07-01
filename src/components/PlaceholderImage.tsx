import Image from "next/image";

type PlaceholderImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function PlaceholderImage({
  src,
  alt,
  className = "object-cover",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
}: PlaceholderImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
