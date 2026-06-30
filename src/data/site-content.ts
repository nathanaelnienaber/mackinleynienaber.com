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
  /** Accent gradient for card header — update when adding photos */
  accent: string;
};

export const heroStats = [
  { value: "4", label: "Sports" },
  { value: "3", label: "Ventures" },
  { value: String(siteConfig.age), label: "Years Old" },
];

export const sports = {
  number: "01",
  title: "The Athlete",
  intro:
    "Four sports. One relentless drive to compete, improve, and lead.",
  items: [
    {
      title: "Soccer",
      accent: "from-emerald-600/40 via-emerald-900/20 to-transparent",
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
      accent: "from-orange-600/40 via-orange-900/20 to-transparent",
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
      accent: "from-sky-600/40 via-sky-900/20 to-transparent",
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
      accent: "from-cyan-600/40 via-cyan-900/20 to-transparent",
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
  number: "02",
  title: "Off the Field",
  intro:
    "Champions build more than stats. Mackinley builds businesses, brands, and bold ideas.",
  items: [
    {
      title: "Roadside Stand",
      accent: "from-amber-500/40 via-amber-900/20 to-transparent",
      description:
        "A young CEO in the making. Mackinley runs her own roadside operation — pricing, selling, and serving customers with confidence.",
      highlights: [
        "Runs her own mini business from scratch",
        "Learns pricing, customer service, and hustle",
        "Turns neighborhood walks into sales opportunities",
      ],
      status: "active",
    },
    {
      title: "Custom Kicks",
      accent: "from-violet-600/40 via-violet-900/20 to-transparent",
      description:
        "Founder and creator of Custom Kicks — an app for designing sneakers that match your style and your story.",
      highlights: [
        "Design custom sneaker looks",
        "Bring creative footwear ideas to life",
        "Built with big dreams and a young founder's energy",
      ],
      status: "building",
    },
    {
      title: "Sports Cards",
      accent: "from-rose-600/40 via-rose-900/20 to-transparent",
      description:
        "A sharp eye for value. Mackinley researches, trades, and builds a sports card portfolio like a seasoned collector.",
      highlights: [
        "Researches players and card values",
        "Negotiates trades and sales",
        "Builds a collection she's proud of",
      ],
      status: "active",
    },
  ] satisfies PortfolioItem[],
};

export const communityService = {
  number: "03",
  title: "Community",
  intro:
    "Great athletes give back. This chapter is just getting started.",
  comingSoon: true,
  placeholder:
    "Volunteer work, fundraisers, and community impact — coming soon.",
  accomplishments: [] satisfies Achievement[],
};

export const navLinks = [
  { href: "#sports", label: "Athlete" },
  { href: "#ventures", label: "Ventures" },
  { href: "#community", label: "Community" },
];

export const marqueeItems = [
  "Soccer",
  "Basketball",
  "Flag Football",
  "Swim",
  "Custom Kicks",
  "Sports Cards",
];
