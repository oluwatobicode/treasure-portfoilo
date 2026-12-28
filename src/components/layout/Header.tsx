import { Logo } from "./Logo";
import { NavBar } from "./NavBar";
import { NowPlaying } from "./NowPlaying";

export function Header() {
  return (
    <header>
      <NavBar />
      <div className="absolute inset-x-6 top-24 z-20 flex h-11 items-center justify-between lg:inset-x-24 lg:top-12">
        <Logo />
        <NowPlaying />
      </div>
    </header>
  );
}
