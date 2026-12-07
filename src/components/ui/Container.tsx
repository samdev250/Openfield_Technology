
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  const maxWidth =
    size === "narrow"
      ? "max-w-4xl"
      : size === "wide"
        ? "max-w-[1400px] 2xl:max-w-[96vw]"
        : "max-w-7xl 2xl:max-w-[96vw]";

  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        maxWidth,
        className
      )}
    >
      {children}
    </div>
  );
}
