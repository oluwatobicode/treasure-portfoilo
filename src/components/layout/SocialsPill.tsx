import { Icon } from "@/components/ui/Icon";
import { socials } from "@/data/site";

// Glass pill fixed to the bottom of every page
export function SocialsPill() {
  return (
    <ul className="glass fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-1 rounded-full px-2 py-1.5 lg:bottom-7">
      {socials.map((social) => (
        <li key={social.name}>
          <a
            href={social.href}
            aria-label={social.name}
            className="flex size-11 items-center justify-center rounded-full transition-colors hover:text-rust"
            {...(social.icon !== "mail" && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Icon name={social.icon} size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
