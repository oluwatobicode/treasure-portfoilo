import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface Props {
  title: string;
  children: ReactNode;
}

export function ProjectSection({ title, children }: Props) {
  return (
    <Reveal>
      <section className="mt-9 sm:mt-11">
        <h2 className="mb-2.5 text-rust">{title}</h2>
        <div className="space-y-2.5 text-lg leading-[1.7] text-ink-soft">{children}</div>
      </section>
    </Reveal>
  );
}
