import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/PageTitle";
import { Reveal } from "@/components/ui/Reveal";
import { ToolList } from "@/components/ui/ToolList";
import { toolGroups } from "@/data/tools";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/tools",
  title: "Tools",
  description: "What I design and build with, on web and mobile.",
});

export default function ToolsPage() {
  return (
    <>
      <Reveal>
        <PageTitle>Tools</PageTitle>
        <p className="text-lg leading-[1.65] text-ink-soft sm:text-[1.4375rem]">
          What I design and build with, on web and mobile.
        </p>
      </Reveal>
      <div className="mt-8 space-y-9 sm:mt-11 sm:space-y-12">
        {toolGroups.map((group) => (
          <Reveal key={group.name} delay={90}>
            <section>
              <h2 className="mb-5 text-rust">{group.name}</h2>
              <ToolList tools={group.tools} large />
            </section>
          </Reveal>
        ))}
      </div>
    </>
  );
}
