import { asset } from "@/lib/urls";

/**
 * Responsive photo from public/images/pilot/<name>-480.webp and -960.webp.
 * Photos are portrait 3:4 unless `ratio` says otherwise; `crop` lets CSS frame them.
 */
export function Photo({
  name,
  alt,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  className = "",
  width = 960,
  height = 1280,
}: {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  width?: number;
  height?: number;
}) {
  const base = `/images/pilot/${name}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`${base}-960.webp`)}
      srcSet={`${asset(`${base}-480.webp`)} 480w, ${asset(`${base}-960.webp`)} 960w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...(priority ? { fetchPriority: "high" as const } : {})}
      className={`block w-full object-cover ${className}`}
    />
  );
}
