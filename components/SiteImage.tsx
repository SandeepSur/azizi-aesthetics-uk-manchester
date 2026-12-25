import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

interface SiteImageProps {
  filename: string;
  alt: string;
  aspectClass: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
  fallbackBg?: "blush" | "cream";
  shape?: "rounded" | "arch";
}

export function SiteImage({
  filename,
  alt,
  aspectClass,
  sizes = "100vw",
  priority = false,
  className = "",
  objectPosition = "object-center",
  fallbackBg = "blush",
  shape = "rounded",
}: SiteImageProps) {
  const filePath = path.join(process.cwd(), "public", "images", filename);
  const exists = fs.existsSync(filePath);
  const bgClass = fallbackBg === "cream" ? "bg-cream" : "bg-blush";
  const radiusClass =
    shape === "arch" ? "rounded-t-full rounded-b-[24px]" : "rounded-[24px]";

  if (exists) {
    return (
      <div
        className={`relative w-full overflow-hidden ${radiusClass} ${bgClass} ${aspectClass} ${className}`}
      >
        <Image
          src={`/images/${filename}`}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${objectPosition}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full items-center justify-center overflow-hidden ${radiusClass} ${bgClass} ${aspectClass} ${className}`}
    >
      <span className="px-3 py-1 text-xs font-medium tracking-wide text-ink/70">
        {filename}
      </span>
    </div>
  );
}
