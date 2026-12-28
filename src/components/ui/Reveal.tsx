"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  // Wait this many milliseconds, so items next to each other follow in turn
  delay?: number;
  className?: string;
}

// Fades its content up when it scrolls into view
export function Reveal({ children, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Anything already on screen has played its animation
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;

    const show = () => {
      el.style.animationName = "";
      el.style.opacity = "";
    };
    el.style.animationName = "none";
    el.style.opacity = "0";

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also show it if the visitor jumped past it
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        show();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    // Tabbing to a link inside should never land on something hidden
    el.addEventListener("focusin", show);

    return () => {
      observer.disconnect();
      el.removeEventListener("focusin", show);
      show();
    };
  }, []);

  return (
    <div ref={ref} className={`animate-rise ${className}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
