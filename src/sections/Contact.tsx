import { useEffect, useRef, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { content } from "../data/content";
import { profile } from "../data/profile";
import { socialIcons } from "../lib/icons";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

const EmailIcon = socialIcons.email;
const COPIED_MS = 2000;

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      return; // Sin permisos de portapapeles: el link mailto sigue disponible.
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <Section id="contact" tone="dark" labelledBy="contact-title">
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <SectionHeading
          id="contact-title"
          eyebrow={content.contact.eyebrow}
          title={content.contact.title}
          description={content.contact.description}
          className="flex flex-col items-center"
        />

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            aria-label={`${content.contact.sendEmail}: ${profile.email}`}
            className="inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold-strong"
          >
            <EmailIcon aria-hidden="true" className="text-lg" />
            {profile.email}
          </a>

          <button
            type="button"
            onClick={copyEmail}
            aria-label={content.contact.copyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-accent px-5 py-3 text-xs font-semibold tracking-[0.15em] text-accent uppercase transition-colors hover:bg-accent hover:text-ink"
          >
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            {copied ? content.contact.copied : content.contact.copyEmail}
          </button>
          <span role="status" className="sr-only">
            {copied && content.contact.copied}
          </span>
        </div>

        <ul className="mt-10 flex gap-8">
          {profile.socials.map(({ key, label, href }) => {
            const Icon = socialIcons[key];
            return (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-fg transition-colors hover:text-accent"
                >
                  <Icon aria-hidden="true" className="text-xl text-accent" />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
};

export default Contact;
