"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { INTRO_KEY } from "@/lib/intro";

const GREETINGS = ["Hello", "Ẹ káàbọ̀", "Nnọọ", "Sannu", "How far"];
const FIRST_MS = 500;
const NEXT_MS = 300;
const PHOTO_MS = 450;
const MOVE_MS = 800;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Greets in five languages, then moves the photo into its place
export function Preloader() {
  const [step, setStep] = useState(0);
  const cover = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === "done") return;
    let stopped = false;

    const finish = () => {
      stopped = true;
      root.dataset.intro = "done";
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // Private windows can block storage
      }
    };

    const play = async () => {
      for (let i = 0; i < GREETINGS.length; i++) {
        if (stopped) return;
        setStep(i);
        await wait(i === 0 ? FIRST_MS : NEXT_MS);
      }
      if (stopped) return;
      setStep(GREETINGS.length);
      await wait(PHOTO_MS);

      const target = document.querySelector("[data-hero-photo]");
      if (stopped || !target || !photo.current || !cover.current) return finish();

      // Work out how far the photo has to travel
      const from = photo.current.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const x = to.x + to.width / 2 - (from.x + from.width / 2);
      const y = to.y + to.height / 2 - (from.y + from.height / 2);
      const options = { duration: MOVE_MS, easing: EASE, fill: "forwards" } as const;

      cover.current.animate({ opacity: [1, 1, 0] }, options);
      await photo.current.animate(
        { transform: ["none", `translate(${x}px, ${y}px) scale(${to.width / from.width})`] },
        options,
      ).finished;
      finish();
    };

    play();
    // Any key or tap skips the intro
    window.addEventListener("keydown", finish, { once: true });
    window.addEventListener("pointerdown", finish, { once: true });
    return () => {
      stopped = true;
      window.removeEventListener("keydown", finish);
      window.removeEventListener("pointerdown", finish);
    };
  }, []);

  const greeting = GREETINGS[step];

  return (
    <div data-preloader aria-hidden className="fixed inset-0 z-50">
      <div ref={cover} className="absolute inset-0 bg-page" />
      {greeting ? (
        <p className="absolute inset-0 flex items-center justify-center gap-4 font-greetings text-4xl font-medium tracking-tight sm:text-5xl">
          <span className="size-3 rounded-full bg-rust" />
          {greeting}
        </p>
      ) : (
        <div ref={photo} className="absolute top-1/2 left-1/2 -mt-12 -ml-12 size-24">
          <Image
            src="/images/treasure.jpg"
            alt=""
            width={520}
            height={520}
            sizes="132px"
            className="rounded-full"
          />
        </div>
      )}
    </div>
  );
}
