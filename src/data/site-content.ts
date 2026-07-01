import { placeholderImages, placeholderVideos } from "@/data/placeholders";

export const siteConfig = {
  name: "Mackinley Nienaber",
  firstName: "Mackinley",
  lastName: "Nienaber",
  tagline: "Multi-Sport Athlete · Entrepreneur · Future Champion",
  domain: "mackinleynienaber.com",
  age: 9,
};

export type Achievement = {
  title: string;
  description: string;
  year?: string;
};

export type PortfolioItem = {
  title: string;
  description: string;
  highlights: string[];
  status?: "active" | "building" | "past";
  imageSrc: string;
  imageAlt: string;
  cta?: string;
  ctaHref?: string;
};

export type MediaPlaceholder = {
  label: string;
  src: string;
  alt: string;
};

export const socialLinks = [
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "TikTok", href: "#", icon: "tiktok" },
  { label: "X", href: "#", icon: "x" },
] as const;

export const navLinks = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#sports", label: "Sports" },
  { href: "#ventures", label: "Ventures" },
  { href: "#community", label: "Community" },
  { href: "#qa", label: "Q&A" },
];

export const footerNavLinks = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#sports", label: "Sports" },
  { href: "#ventures", label: "Ventures" },
  { href: "#community", label: "Community" },
  { href: "#qa", label: "Q&A" },
];

export const nextEvents = {
  title: "Next Events",
  emptyMessage: "No upcoming events scheduled.",
  items: [] as { date: string; title: string; location?: string }[],
};

export const about = {
  eyebrow: "About Mackinley Nienaber",
  title: "About Me",
  description:
    "Discover the story, drive, and passion behind a young athlete who competes in four sports, builds real businesses, and never stops reaching for more.",
  cta: "Learn the story",
  ctaHref: "#about",
  videoSrc: placeholderVideos.about,
  videoPoster: placeholderImages.posters.about,
};

export const sports = {
  eyebrow: "On the field, court, pool, and gridiron",
  title: "Sports",
  description:
    "Explore the most intense moments and celebrated victories of Mackinley across soccer, basketball, flag football, and swim.",
  cta: "See more",
  ctaHref: "#sports",
  videoSrc: placeholderVideos.sports,
  videoPoster: placeholderImages.posters.sports,
  media: [
    {
      label: "Soccer",
      src: placeholderImages.sports.soccer,
      alt: "Placeholder — professional female soccer player",
    },
    {
      label: "Basketball",
      src: placeholderImages.sports.basketball,
      alt: "Placeholder — female basketball player in action on court",
    },
    {
      label: "Flag Football",
      src: placeholderImages.sports.flagFootball,
      alt: "Placeholder — football on the field",
    },
    {
      label: "Swim",
      src: placeholderImages.sports.swim,
      alt: "Placeholder — female competitive swimmer",
    },
  ] satisfies MediaPlaceholder[],
  items: [
    {
      title: "Soccer",
      imageSrc: placeholderImages.sports.soccer,
      imageAlt: "Placeholder — professional female soccer player",
      description:
        "Speed, vision, and the instinct to find the back of the net. Mackinley thrives in the flow of the beautiful game.",
      highlights: [
        "Add team name, league, or position",
        "Add tournament wins or awards",
        "Add goals, assists, or favorite moments",
      ],
    },
    {
      title: "Basketball",
      imageSrc: placeholderImages.sports.basketball,
      imageAlt: "Placeholder — female basketball player in action on court",
      description:
        "Hustle on every possession. Energy that lifts the whole team. A competitor who shows up when the game gets tight.",
      highlights: [
        "Add team name or league",
        "Add awards or standout games",
        "Add skills she's proud of",
      ],
    },
    {
      title: "Flag Football",
      imageSrc: placeholderImages.sports.flagFootball,
      imageAlt: "Placeholder — football on the field",
      description:
        "Explosive speed and sharp decision-making. Reads the field, creates plays, and never backs down from contact.",
      highlights: [
        "Add team name or league",
        "Add touchdowns or big plays",
        "Add memorable games or seasons",
      ],
    },
    {
      title: "Swim",
      imageSrc: placeholderImages.sports.swim,
      imageAlt: "Placeholder — female competitive swimmer",
      description:
        "Discipline in the lane. Power off the blocks. Every stroke is a chance to beat her best time.",
      highlights: [
        "Add team name or events",
        "Add personal bests or placements",
        "Add meets or awards",
      ],
    },
  ] satisfies PortfolioItem[],
};

export const ventures = {
  eyebrow: "Off the field",
  title: "Ventures",
  description:
    "Champions build more than stats. Mackinley builds businesses, brands, and bold ideas — from a roadside stand to a sneaker app and a sports card portfolio.",
  cta: "Explore ventures",
  ctaHref: "#ventures",
  items: [
    {
      title: "Roadside Stand",
      imageSrc: placeholderImages.ventures.roadsideStand,
      imageAlt: "Placeholder — lemonade stand",
      description:
        "A young CEO in the making. Mackinley runs her own roadside operation — pricing, selling, and serving customers with confidence.",
      highlights: [
        "Runs her own mini business from scratch",
        "Learns pricing, customer service, and hustle",
        "Turns neighborhood walks into sales opportunities",
      ],
      status: "active",
      cta: "Learn more",
      ctaHref: "#ventures",
    },
    {
      title: "Custom Kicks",
      imageSrc: placeholderImages.ventures.customKicks,
      imageAlt: "Placeholder — colorful sneakers",
      description:
        "Founder and creator of Custom Kicks — an app for designing sneakers that match your style and your story.",
      highlights: [
        "Design custom sneaker looks",
        "Bring creative footwear ideas to life",
        "Built with big dreams and a young founder's energy",
      ],
      status: "building",
      cta: "View project",
      ctaHref: "#ventures",
    },
    {
      title: "Sports Cards",
      imageSrc: placeholderImages.ventures.sportsCards,
      imageAlt: "Placeholder — athletic sneakers and collectibles",
      description:
        "A sharp eye for value. Mackinley researches, trades, and builds a sports card portfolio like a seasoned collector.",
      highlights: [
        "Researches players and card values",
        "Negotiates trades and sales",
        "Builds a collection she's proud of",
      ],
      status: "active",
      cta: "Learn more",
      ctaHref: "#ventures",
    },
  ] satisfies PortfolioItem[],
};

export const communityService = {
  eyebrow: "Giving back",
  title: "Community Projects",
  description:
    "See Mackinley's involvement in community projects, helping those who need it most.",
  cta: "Discover more",
  ctaHref: "#community",
  videoSrc: placeholderVideos.community,
  videoPoster: placeholderImages.posters.community,
  comingSoon: true,
  placeholder:
    "Volunteer work, fundraisers, and community impact — coming soon.",
  media: [
    {
      label: "Community 1",
      src: placeholderImages.community[0],
      alt: "Placeholder — community volunteer work",
    },
    {
      label: "Community 2",
      src: placeholderImages.community[1],
      alt: "Placeholder — helping others",
    },
    {
      label: "Community 3",
      src: placeholderImages.community[2],
      alt: "Placeholder — community gathering",
    },
  ] satisfies MediaPlaceholder[],
  accomplishments: [] satisfies Achievement[],
};

export const fans = {
  eyebrow: "Fans of Mackinley Nienaber",
  title: "Fans",
  description:
    "A space for fans to celebrate Mackinley's journey on the field, in the pool, and beyond.",
  cta: "Join the community",
  ctaHref: "#qa",
  imageSrc: placeholderImages.fans,
  imageAlt: "Placeholder — friends celebrating together",
};

export const heroMedia = {
  videoSrc: placeholderVideos.hero,
  poster: placeholderImages.posters.hero,
};

export const qa = {
  eyebrow: "Questions for Mackinley Nienaber",
  title: "Q&A",
  description:
    "Do you have any curiosity about her sports, ventures, or life off the field? This is the space to resolve your doubts.",
  cta: "Ask Mackinley",
  ctaHref: "mailto:hello@mackinleynienaber.com",
};
