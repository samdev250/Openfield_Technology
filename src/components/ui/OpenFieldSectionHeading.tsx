import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface OpenFieldSectionHeadingProps {
  number?: number | string;
  title: string;
  subtitle?: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  action?: ReactNode;
  id?: string;
  className?: string;
}

export function OpenFieldSectionHeading({
  number = 1,
  title,
  subtitle,
  description,
  tone = "light",
  align = "left",
  action,
  id,
  className,
}: OpenFieldSectionHeadingProps) {
  const isDark = tone === "dark";
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        isCentered
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("max-w-4xl", isCentered && "mx-auto flex flex-col items-center")}>
        <div
          className={cn(
            "inline-flex max-w-full flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-4",
            isCentered && "justify-center"
          )}
        >
          {/* Three nested 45-degree rotated diamonds + horizontal blue diamond connector */}
          <div className="flex shrink-0 items-center" aria-hidden="true">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
              <div className="relative h-10 w-10 rotate-45 bg-[#1A73E8] shadow-sm sm:h-[44px] sm:w-[44px]">
                <div className="absolute inset-[3.5px] bg-[#00A651] sm:inset-[4px]" />
                <div className="absolute inset-[7px] bg-[#F4B400] sm:inset-[8px]" />
                <div className="absolute inset-[10.5px] flex items-center justify-center bg-white sm:inset-[12px]">
                  <span className="-rotate-45 font-display text-sm font-extrabold leading-none text-[#0B1F44] tabular-nums sm:text-base">
                    {number}
                  </span>
                </div>
              </div>
            </div>

            <div className="-ml-1 flex items-center">
              <span className="block h-[2px] w-7 bg-[#1A73E8] sm:w-14 md:w-20" />
              <span className="-ml-1 block h-2.5 w-2.5 shrink-0 rotate-45 bg-[#1A73E8]" />
            </div>
          </div>

          <h2
            id={id}
            className={cn(
              "font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2.25rem] lg:leading-[1.15]",
              isDark ? "text-white" : "text-of-navy"
            )}
          >
            {title}
          </h2>
        </div>

        {subtitle ? (
          <p
            className={cn(
              "mt-3.5 max-w-3xl font-display text-lg font-semibold leading-snug sm:text-xl",
              isDark ? "text-white/95" : "text-of-navy",
              isCentered && "mx-auto text-center"
            )}
          >
            {subtitle}
          </p>
        ) : null}

        {description ? (
          <p
            className={cn(
              subtitle ? "mt-2.5" : "mt-3.5",
              "max-w-3xl text-base leading-relaxed sm:text-lg",
              isDark ? "text-of-light/80" : "text-of-navy/75",
              isCentered && "mx-auto text-center"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
