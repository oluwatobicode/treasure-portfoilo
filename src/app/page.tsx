import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Preloader } from "@/components/home/Preloader";
import { JsonLd } from "@/components/ui/JsonLd";
import { pageMeta, personData } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ path: "/" });

export default function HomePage() {
  return (
    <>
      <JsonLd data={personData} />
      <Preloader />
      <div className="lg:pt-10">
        <Hero />
      </div>
    </>
  );
}
