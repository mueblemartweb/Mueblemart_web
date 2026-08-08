export type IconProps = { className?: string };

export function SofaIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M10 34v14a4 4 0 0 0 4 4h36a4 4 0 0 0 4-4V34"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M8 30a6 6 0 0 1 6-6h4v10H8v-4Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M56 30a6 6 0 0 0-6-6h-4v10h10v-4Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M18 24a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v10H18V24Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M14 48v6M50 48v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function ArmchairIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M16 32V20a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M10 32a4 4 0 0 1 4-4v14a4 4 0 0 1-4-4v-6ZM54 32a4 4 0 0 0-4-4v14a4 4 0 0 0 4-4v-6Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 32v14a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V32"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M18 50v4M46 50v4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function TableIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <rect x="8" y="20" width="48" height="6" rx="1.5" stroke="currentColor" strokeWidth="2.5" />
      <path d="M14 26v22M50 26v22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function BedIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path d="M8 52V26M8 40h48M56 52V34a4 4 0 0 0-4-4H8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="12" y="26" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <path d="M56 52v-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function LampIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path d="M22 16h20l6 12H16l6-12Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M32 28v26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 54h24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function ChairIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path d="M16 10v24M48 10v34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 34h32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 34v20M46 34v20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 44h32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function ShelfIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <rect x="10" y="10" width="44" height="44" rx="1" stroke="currentColor" strokeWidth="2.5" />
      <path d="M10 24h44M10 38h44M32 10v44" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function VaseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className}>
      <path
        d="M26 12h12l2 8-4 6a10 10 0 0 1 6 9.5V44a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8v-8.5A10 10 0 0 1 28 26l-4-6 2-8Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M22 54h20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export const productIcons = {
  sofa: SofaIcon,
  armchair: ArmchairIcon,
  table: TableIcon,
  bed: BedIcon,
  lamp: LampIcon,
  chair: ChairIcon,
  shelf: ShelfIcon,
  vase: VaseIcon,
};

export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function UserIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CartIconSvg({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M3 4h2l2.4 12.4A2 2 0 0 0 9.4 18h8.2a2 2 0 0 0 2-1.6L21 8H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="21" r="1.5" fill="currentColor" />
      <circle cx="18" cy="21" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function HeartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 20.5S3.5 15 3.5 8.9A4.4 4.4 0 0 1 12 6.3a4.4 4.4 0 0 1 8.5 2.6c0 6.1-8.5 11.6-8.5 11.6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function MinusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TruckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M2 6h11v10H2V6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 10h4l4 3.5V16h-8v-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="6.5" cy="18" r="1.8" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="18" r="1.8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function HammerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M14 6l4 4-2 2-4-4 2-2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 8l-8 8 4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M15 3h-2.5C10.6 3 9 4.6 9 6.9V9H6.5v3.5H9V21h3.5v-8.5h2.7L15.5 9h-3V7.3c0-.7.4-1.1 1.2-1.1H15V3Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function YoutubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2.5" y="6" width="19" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M10.5 9.5l5 2.5-5 2.5v-5Z" fill="currentColor" />
    </svg>
  );
}
