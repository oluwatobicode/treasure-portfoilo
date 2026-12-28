import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Preloader } from "@/components/home/Preloader";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Preloader />
      <div className="lg:pt-10">
        <Hero />
      </div>
    </>
  );
}
