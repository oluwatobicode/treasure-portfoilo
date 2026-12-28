"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { navLinks } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function NavBar() {
  const pathname = usePathname();
  // Project pages keep Work highlighted
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      aria-label="Main"
      className="fixed top-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-[18px] border border-rule bg-page p-1.5 sm:gap-0.5 lg:top-10"
    >
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-label={link.name}
          aria-current={isActive(link.href) ? "page" : undefined}
          className="flex size-11 items-center justify-center gap-2 rounded-xl transition-colors hover:bg-surface aria-[current=page]:bg-surface sm:w-auto sm:px-3.5"
        >
          <Icon name={link.icon} />
          <span className="hidden sm:inline">{link.name}</span>
        </Link>
      ))}
      <span aria-hidden className="h-6.5 w-px bg-rule" />
      <ThemeToggle />
    </nav>
  );
}
