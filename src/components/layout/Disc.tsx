// Vinyl record that spins while a song plays
export function Disc({ spinning }: { spinning: boolean }) {
  return (
    <svg
      viewBox="0 0 84 84"
      className={`size-21 shrink-0 animate-disc ${spinning ? "" : "[animation-play-state:paused]"}`}
      aria-hidden
    >
      <circle cx="42" cy="42" r="42" fill="#171412" />
      <g fill="none" stroke="#fff" strokeOpacity="0.12">
        <circle cx="42" cy="42" r="41.5" />
        <circle cx="42" cy="42" r="35" />
        <circle cx="42" cy="42" r="29" />
        <circle cx="42" cy="42" r="23" />
      </g>
      <path
        d="M42 42 77 28A38 38 0 0 1 80 46ZM42 42 7 56A38 38 0 0 1 4 38Z"
        fill="#fff"
        fillOpacity="0.16"
      />
      <circle cx="42" cy="42" r="16" className="fill-rust" />
      <circle cx="42" cy="32" r="2.5" fill="#fff" />
      <circle cx="42" cy="42" r="3" className="fill-page" />
    </svg>
  );
}
