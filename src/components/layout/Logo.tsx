import Link from "next/link";
import { site } from "@/data/site";

// My initials in handwriting, with the rust dot from the intro
export function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className="group -ml-1 flex items-baseline gap-2.5 font-script text-[3.25rem] leading-none"
    >
      <span className="animate-write tracking-[-0.08em]">TO</span>
      <span className="size-1.5 rounded-full bg-rust transition-transform duration-300 group-hover:scale-150" />
    </Link>
  );
}
