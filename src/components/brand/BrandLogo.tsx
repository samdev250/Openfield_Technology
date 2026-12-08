import Image from "next/image";
import { BRAND_CONFIG } from "@/lib/brand";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "horizontal" | "emblem";
  tone?: "light" | "dark";
  size?: "header" | "footer";
  className?: string;
  showPlaceholderTag?: boolean;
}

/**
 * BrandLogo
 *
 * STRICT BRAND PROTECTION:
 * Renders the approved official horizontal logo (`openfieldlogo-transparent.png`, 1228x432)
 * directly with transparent alpha channel and zero added background container.
 */
export function BrandLogo({
  variant = "horizontal",
  tone = "light",
  size = "header",
  className,
  showPlaceholderTag = true,
}: BrandLogoProps) {
  const { assets, companyName, publicBrand } = BRAND_CONFIG;
  const isDarkSurface = tone === "dark";

  if (variant === "horizontal" && assets.hasOfficialHorizontalLogo) {
    const sizeClasses =
      size === "footer"
        ? "h-[64px] w-auto sm:h-[76px]"
        : "h-14 w-auto sm:h-[64px]";

    return (
      <span
        className={cn(
          "inline-flex",
          isDarkSurface && "rounded-xl border border-transparent bg-white/[0.07] px-4 py-3 shadow-[0_0_24px_rgba(255,255,255,0.08)]",
          className
        )}
      >
        <Image
          src={assets.horizontalLogoPath}
          alt={companyName}
          width={1227}
          height={431}
          priority
          quality={100}
          sizes={size === "footer" ? "(max-width: 640px) 260px, 340px" : "(max-width: 640px) 200px, 280px"}
          className={cn(
            sizeClasses,
            "object-contain",
            isDarkSurface && "[filter:drop-shadow(0_1px_10px_rgba(255,255,255,0.18))]"
          )}
        />
      </span>
    );
  }

  if (variant === "emblem" && assets.hasOfficialEmblem) {
    return (
      <Image
        src={assets.emblemPath}
        alt={`${companyName} Emblem`}
        width={44}
        height={44}
        priority
        className={cn("h-10 w-10 object-contain", className)}
      />
    );
  }

  if (variant === "emblem") {
    return (
      <span
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-full border border-dashed text-[10px] font-mono font-semibold tracking-tight select-none",
          isDarkSurface
            ? "border-white/35 bg-white/5 text-white"
            : "border-of-navy/30 bg-of-light text-of-navy",
          className
        )}
        aria-label={`${companyName} official emblem placeholder`}
        title="Temporary neutral placeholder — awaiting official emblem in public/branding/"
      >
        OF
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 select-none",
        className
      )}
      aria-label={`${companyName} official logo placeholder`}
      title="Temporary neutral placeholder — awaiting official horizontal logo in public/branding/"
    >
      <span
        className={cn(
          "inline-flex h-9 items-center rounded-md border border-dashed px-3 font-display text-sm font-bold tracking-wider uppercase",
          isDarkSurface
            ? "border-white/35 bg-white/5 text-white"
            : "border-of-navy/25 bg-of-light text-of-navy"
        )}
      >
        {publicBrand}
      </span>
      {showPlaceholderTag ? (
        <span
          className={cn(
            "hidden sm:inline-flex flex-col leading-none",
            isDarkSurface ? "text-white/70" : "text-of-navy/65"
          )}
        >
          <span className="text-[11px] font-semibold tracking-wide">
            TECHNOLOGIES
          </span>
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-wider opacity-75">
            Logo Slot
          </span>
        </span>
      ) : null}
    </span>
  );
}
