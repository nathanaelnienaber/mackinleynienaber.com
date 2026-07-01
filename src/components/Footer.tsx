import { BackToTop } from "@/components/BackToTop";
import { SocialLinks } from "@/components/SocialLinks";
import { footerNavLinks, siteConfig } from "@/data/site-content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl tracking-[0.1em] text-foreground">
              {siteConfig.firstName.toUpperCase()} {siteConfig.lastName.toUpperCase()}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Official website of multi-sport athlete {siteConfig.name}.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-foreground">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {footerNavLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-foreground">
              Legal
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <span className="text-sm text-muted">Privacy Policy</span>
              </li>
              <li>
                <span className="text-sm text-muted">Terms of Use</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            {year} {siteConfig.name}. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
