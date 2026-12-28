import { site } from "@/data/site";
import { getYear } from "@/lib/year";
import { LagosTime } from "./LagosTime";

// Sits beside the socials pill on wide screens, and above it on phones
export async function Footer() {
  const year = await getYear();
  const [first, last] = site.name.split(" ");

  return (
    <footer className="absolute inset-x-6 bottom-24 flex items-center justify-between gap-4 text-[0.8125rem] text-ink-soft md:bottom-7 md:h-[58px] md:text-base lg:inset-x-24">
      <LagosTime />
      {/* Phones only have room for the surname */}
      <p>
        © {year} <span className="max-sm:hidden">{first} </span>
        {last}
      </p>
    </footer>
  );
}
