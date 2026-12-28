"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Track } from "@/types/music";
import { Disc } from "./Disc";

const REFRESH_MS = 15_000;

export function NowPlaying() {
  const [track, setTrack] = useState<Track | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Ask for the song now, then every 15 seconds while the tab is visible
  useEffect(() => {
    const load = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch("/api/now-playing");
        if (res.ok) setTrack(await res.json());
      } catch {
        // Keep showing the last song we know
      }
    };
    load();
    const timer = setInterval(load, REFRESH_MS);
    // Catch up as soon as the visitor comes back to the tab
    document.addEventListener("visibilitychange", load);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, []);

  // Close on Escape or a tap outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onTap = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onTap);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onTap);
    };
  }, [open]);

  // Nothing to show until Spotify is connected
  if (!track) return null;

  const hover = (next: boolean) => (e: React.PointerEvent) =>
    e.pointerType === "mouse" && setOpen(next);

  return (
    <div ref={box} className="relative" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <button
        type="button"
        aria-expanded={open}
        // A mouse already opened it by hovering
        onClick={(e) => setOpen((e.nativeEvent as PointerEvent).pointerType === "mouse" || !open)}
        className="-mr-3 flex h-11 cursor-pointer items-center gap-2 rounded-xl px-3 transition-colors hover:bg-surface aria-expanded:bg-surface"
      >
        <span className="relative">
          <Icon name="music" />
          {track.isPlaying && (
            <span className="absolute -top-1.5 -right-0.5 size-[7px] rounded-full bg-rust" />
          )}
        </span>
        {track.isPlaying ? "Now playing" : "Last played"}
      </button>

      {/* The top padding keeps the card open while the mouse moves to it */}
      <div
        className={`absolute top-full right-0 pt-4 transition duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
        }`}
      >
        <div className="flex w-[min(20.75rem,calc(100vw-3rem))] items-center gap-4 rounded-[20px] border border-rule bg-page p-4 shadow-[0_10px_30px_rgb(26_15_8/0.14)]">
          {track.coverUrl ? (
            // The disc slides out from behind the album cover
            <div className="relative w-27 shrink-0">
              <div className="absolute right-0">
                <Disc spinning={track.isPlaying && open} />
              </div>
              <Image
                src={track.coverUrl}
                alt=""
                width={84}
                height={84}
                unoptimized
                className="relative size-21 rounded-sm object-contain"
              />
            </div>
          ) : (
            <Disc spinning={track.isPlaying && open} />
          )}
          <div className="min-w-0">
            <p className="text-rust">{track.isPlaying ? "Listening now" : "Last played"}</p>
            <p className="truncate text-lg font-medium">{track.song}</p>
            <p className="truncate text-ink-soft">{track.artist}</p>
            <a
              href={track.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-2 inline-flex items-center gap-1"
            >
              Open in Spotify
              <Icon name="arrowUpRight" size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
