import type { ReactNode } from "react";
import { OpenFieldSectionHeading } from "@/components/ui/OpenFieldSectionHeading";

interface SectionHeaderProps {
  number?: number | string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  accent?: "blue" | "green" | "gold";
  action?: ReactNode;
  id?: string;
  className?: string;
}

export function SectionHeader({
  number = 1,
  title,
  subtitle,
  description,
  tone = "light",
  align = "left",
  action,
  id,
  className,
}: SectionHeaderProps) {
  return (
    <OpenFieldSectionHeading
      number={number}
      title={title}
      subtitle={subtitle}
      description={description}
      tone={tone}
      align={align}
      action={action}
      id={id}
      className={className}
    />
  );
}
