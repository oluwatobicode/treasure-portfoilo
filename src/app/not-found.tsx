import Link from "next/link";
import { PageTitle } from "@/components/ui/PageTitle";

export default function NotFound() {
  return (
    <div className="lg:pt-24">
      <PageTitle>Lost?</PageTitle>
      <p className="text-lg leading-[1.7] text-ink-soft sm:text-[1.4375rem]">
        This page doesn&apos;t exist.{" "}
        <Link href="/" className="text-link">
          Go back home
        </Link>
        .
      </p>
    </div>
  );
}
