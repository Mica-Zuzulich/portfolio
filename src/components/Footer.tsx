import { content } from "../data/content";
import { profile } from "../data/profile";
import { socialIcons } from "../lib/icons";

const Footer = () => (
  <footer data-tone="dark" className="border-t border-line bg-ink px-6 py-8 text-fg md:px-10">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
      <p className="text-xs text-muted">
        © {new Date().getFullYear()} {profile.name} · {profile.location}. {content.footer.rights}
      </p>
      <ul className="flex gap-5 text-xl">
        {profile.socials.map(({ key, label, href }) => {
          const Icon = socialIcons[key];
          return (
            <li key={key}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted transition-colors hover:text-accent"
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  </footer>
);

export default Footer;
