import Link from "next/link";
import { ArmchairIcon } from "./icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <ArmchairIcon className="h-8 w-8 shrink-0 text-navy-800" />
      <span className="font-serif leading-tight text-navy-800">
        <span className="block text-[0.65rem] tracking-[0.2em]">MUEBLERÍA</span>
        <span className="block text-base font-semibold tracking-wide">
          MUEBLE·MART
        </span>
      </span>
    </Link>
  );
}
