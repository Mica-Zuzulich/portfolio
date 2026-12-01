import { useState } from "react";
import { content } from "../data/content";
import { navCta, navItems } from "../data/navigation";
import { profile } from "../data/profile";
import { useActiveSection } from "../lib/useActiveSection";
import Button from "./ui/Button";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection([...navItems.map((i) => i.id), navCta.id]);

  const linkClass = (id: string) =>
    `text-xs font-medium uppercase tracking-[0.18em] transition-colors hover:text-gold ${
      active === id ? "text-gold" : "text-on-dark"
    }`;

  return (
    <header
      data-tone="dark"
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-md"
    >
      <nav
        aria-label={content.nav.ariaLabel}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10"
      >
        <a
          href="#hero"
          aria-label={profile.brand.name}
          className="flex items-center gap-3 text-on-dark"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold font-serif text-sm text-gold"
          >
            {profile.brand.monogram}
          </span>
          <span className="font-serif text-lg tracking-wide">{profile.brand.name}</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={active === item.id ? "true" : undefined}
                className={linkClass(item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <Button href={navCta.href} variant="outline" className="px-5 py-2">
              {navCta.label}
            </Button>
          </li>
        </ul>

        <button
          type="button"
          className="rounded-md p-2 text-2xl text-on-dark md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? content.nav.closeMenu : content.nav.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-line bg-ink px-6 py-4 md:hidden">
          {[...navItems, navCta].map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-3 ${linkClass(item.id)}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
