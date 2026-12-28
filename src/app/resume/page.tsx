import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { PageTitle } from "@/components/ui/PageTitle";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/resume",
  title: "Résumé",
  description:
    "The short version of Treasure Odetokun's work as a full-stack engineer, one click away.",
});

export default function ResumePage() {
  return (
    <Reveal className="lg:pt-24">
      <PageTitle>Résumé</PageTitle>
      <p className="text-lg leading-[1.7] text-ink-soft sm:text-[1.4375rem] sm:leading-[1.65]">
        If you&apos;re hiring, or just want the short version of all this, my résumé is one click
        away.
      </p>
      <a
        href={site.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2.5 rounded-[14px] bg-ink px-5 py-3.5 text-page transition-opacity hover:opacity-85"
      >
        Read my résumé
        <Icon name="arrowUpRight" size={18} />
      </a>
    </Reveal>
  );
}
