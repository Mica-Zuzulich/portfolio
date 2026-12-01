import { useState } from "react";
import { content } from "../data/content";
import { profile } from "../data/profile";
import { env } from "../config/env";
import { socialIcons } from "../lib/icons";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

const { form } = content.contact;
const fieldClass =
  "w-full rounded-lg border border-line bg-ink px-4 py-3 text-fg placeholder:text-muted";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const EmailIcon = socialIcons.email;

  return (
    <Section id="contact" tone="dark" labelledBy="contact-title">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow={content.contact.eyebrow}
            title={content.contact.title}
            description={content.contact.description}
          />

          <ul className="mt-8 space-y-4">
            <li>
              <button type="button" onClick={copyEmail} className="inline-flex items-center gap-3 text-fg transition-colors hover:text-accent">
                <EmailIcon aria-hidden="true" className="text-xl text-accent" />
                <span>{profile.email}</span>
                <span className="sr-only">{content.contact.copyEmail}</span>
                <span role="status" className="text-xs text-accent">
                  {copied && `✔ ${content.contact.copied}`}
                </span>
              </button>
            </li>
            {profile.socials.map(({ key, label, href }) => {
              const Icon = socialIcons[key];
              return (
                <li key={key}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-fg transition-colors hover:text-accent">
                    <Icon aria-hidden="true" className="text-xl text-accent" />
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {env.formEndpoint && (
          <Reveal delay={0.1}>
            <form action={env.formEndpoint} method="POST" className="space-y-5 rounded-2xl border border-line bg-card p-6 md:p-8">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.15em] text-muted">{form.name}</label>
                <input id="name" name="name" type="text" autoComplete="name" required placeholder={form.namePlaceholder} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.15em] text-muted">{form.email}</label>
                <input id="email" name="email" type="email" autoComplete="email" required placeholder={form.emailPlaceholder} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.15em] text-muted">{form.message}</label>
                <textarea id="message" name="message" rows={4} required placeholder={form.messagePlaceholder} className={fieldClass} />
              </div>
              <button type="submit" className="w-full rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-gold-strong">
                {form.submit}
              </button>
            </form>
          </Reveal>
        )}
      </div>
    </Section>
  );
};

export default Contact;
