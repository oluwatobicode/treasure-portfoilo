export interface Review {
  // The project's slug from projects.ts, like "tendero"
  project: string;
  quote: string;
  name: string;
  role: string;
}

// Add real reviews here. They replace the sample cards by themselves
export const reviews: Review[] = [];

// Set this to false to hide the Reviews page until real reviews arrive
const showSamples = false;

const samples: Review[] = ["tendero", "atlinix", "saint-valor"].map((project) => ({
  project,
  quote:
    "Sample only. Your client's own words go here: two or three sentences about what you built for them and what it was like to work with you.",
  name: "Client name",
  role: "Their role",
}));

// True while the page is showing sample cards
export const isSample = reviews.length === 0;

export const visibleReviews = isSample ? (showSamples ? samples : []) : reviews;
