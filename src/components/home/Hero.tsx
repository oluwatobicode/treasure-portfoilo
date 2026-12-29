import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export function Hero() {
  return (
    <>
      <Reveal className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-7">
        <Image
          src="/images/treasure.jpg"
          alt="Treasure taking a photo in a mirror"
          width={520}
          height={520}
          sizes="132px"
          priority
          data-hero-photo
          className="size-28 shrink-0 rounded-full sm:size-33"
        />
        <h1 className="animate-write-slow font-script text-[min(4.4rem,17.6vw)] leading-[1.45] whitespace-nowrap sm:-ml-1 sm:text-[min(8.3rem,13vw)]">
          {site.name}
        </h1>
      </Reveal>

      <Reveal
        delay={90}
        className="mt-1 space-y-4 text-lg leading-[1.6] text-ink-soft sm:mt-4 sm:space-y-6.5 sm:text-[1.4375rem] sm:leading-[1.65]"
      >
        <p>
          I&apos;m a product engineer who loves solving problems. I build web platforms like{" "}
          <ProjectLink slug="tendero">Tendero</ProjectLink> and{" "}
          <ProjectLink slug="atlinix">Atlinix</ProjectLink>, developer tools like{" "}
          <ProjectLink slug="warden">Warden</ProjectLink> and{" "}
          <ProjectLink slug="argus">Argus</ProjectLink>, and mobile apps like{" "}
          <ProjectLink slug="lamba">Lamba</ProjectLink>.
        </p>
        <p>
          I start with the problem, design with Figma and Claude, then build the whole thing: the
          screens, the services behind them and the servers they run on.
        </p>
        <p>
          If you have an idea, or just want to say hi,{" "}
          <a href={`mailto:${site.email}`} className="text-link">
            write to me
          </a>
          . My inbox is always open.
        </p>
      </Reveal>
    </>
  );
}

function ProjectLink({ slug, children }: { slug: string; children: string }) {
  return (
    <Link href={`/work/${slug}`} className="text-link">
      {children}
    </Link>
  );
}
