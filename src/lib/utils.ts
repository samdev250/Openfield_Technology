export function cn(
  ...inputs: Array<string | false | null | undefined>
): string {
  return inputs.filter(Boolean).join(" ");
}

export function getAccentClasses(accent: "blue" | "green" | "gold" | "navy") {
  switch (accent) {
    case "blue":
      return {
        badge: "bg-of-blue/10 text-of-blue border-of-blue/25",
        dot: "bg-of-blue",
        border: "border-of-blue/30",
        ring: "ring-of-blue/20",
        text: "text-of-blue",
      };
    case "green":
      return {
        badge: "bg-of-green/10 text-of-green border-of-green/25",
        dot: "bg-of-green",
        border: "border-of-green/30",
        ring: "ring-of-green/20",
        text: "text-of-green",
      };
    case "gold":
      return {
        badge: "bg-of-gold/20 text-of-navy border-of-gold/50",
        dot: "bg-of-gold",
        border: "border-of-gold/45",
        ring: "ring-of-gold/25",
        text: "text-of-gold",
      };
    case "navy":
    default:
      return {
        badge: "bg-of-navy/10 text-of-navy border-of-navy/20",
        dot: "bg-of-navy",
        border: "border-of-navy/25",
        ring: "ring-of-navy/15",
        text: "text-of-navy",
      };
  }
}
