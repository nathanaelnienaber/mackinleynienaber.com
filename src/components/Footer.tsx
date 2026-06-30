import { siteConfig } from "@/data/site-content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 sm:flex-row lg:px-10">
        <div>
          <p className="font-display text-3xl tracking-[0.1em] text-white">
            {siteConfig.firstName.toUpperCase()} {siteConfig.lastName.toUpperCase()}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-neutral-600">
            {siteConfig.domain}
          </p>
        </div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-600">
          © {year} · All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
