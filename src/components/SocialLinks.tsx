import { socialLinks } from "@/data/site-content";

function SocialIcon({ icon }: { icon: (typeof socialLinks)[number]["icon"] }) {
  switch (icon) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M16.5 3c.4 2.2 1.7 4.2 3.7 5.3V12c-2.2 0-4.2-.7-5.9-1.9v6.4c0 3.8-3.1 6.9-6.9 6.9S.5 20.3.5 16.5 3.6 9.6 7.4 9.6c.5 0 1 .1 1.5.2v3.5c-.5-.2-1-.3-1.5-.3-1.8 0-3.2 1.4-3.2 3.2s1.4 3.2 3.2 3.2 3.2-1.4 3.2-3.2V3h3.4z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M17.3 3h3.3l-7.4 8.5L21.5 21h-6.5l-5.1-6.7L4 21H.7l8-9.2L2.5 3h6.7l4.6 6.1L17.3 3zm-1.1 16.2h1.8L7.1 4.7H5.2l11 14.5z" />
        </svg>
      );
  }
}

type SocialLinksProps = {
  className?: string;
};

export function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          className="text-muted transition-colors hover:text-foreground"
        >
          <SocialIcon icon={link.icon} />
        </a>
      ))}
    </div>
  );
}
