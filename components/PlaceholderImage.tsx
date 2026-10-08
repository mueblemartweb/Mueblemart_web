import { ArmchairIcon } from "./icons";

function shade(hex: string, amount: number) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  let r = (num >> 16) + amount;
  let g = ((num >> 8) & 0xff) + amount;
  let b = (num & 0xff) + amount;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function PlaceholderImage({
  swatch = "#1b2a4a",
  alt,
  className = "",
}: {
  swatch?: string;
  alt: string;
  className?: string;
}) {
  const from = shade(swatch, 60);
  const to = shade(swatch, -20);

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <ArmchairIcon className="h-1/2 w-1/2 text-white/90" />
    </div>
  );
}
