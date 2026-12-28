import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { PageTitle } from "@/components/ui/PageTitle";
import { Reveal } from "@/components/ui/Reveal";
import { isSample, visibleReviews } from "@/data/reviews";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    path: "/reviews",
    title: "Reviews",
    description: "What it's like to work with Treasure Odetokun, in his clients' words.",
  }),
  // Keeps the sample cards out of Google
  ...(isSample && { robots: { index: false } }),
};

export default function ReviewsPage() {
  // Hidden when there is nothing to show
  if (visibleReviews.length === 0) notFound();

  return (
    <>
      <Reveal>
        <PageTitle>Reviews</PageTitle>
        <p className="text-lg leading-[1.65] text-ink-soft sm:text-[1.4375rem]">
          What it&apos;s like to work with me, in my clients&apos; words.
        </p>
        {isSample && (
          <p className="mt-3 text-rust">Sample cards for now. Real reviews are on the way.</p>
        )}
      </Reveal>
      <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
        {visibleReviews.map((review) => (
          <Reveal key={review.project + review.name} delay={90}>
            <ReviewCard review={review} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
