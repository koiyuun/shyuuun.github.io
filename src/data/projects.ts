export const reBling: FeaturedProject = {
  id: "re-bling",
  path: "/projects/rebling",
  name: "Re-Bling",
  description: "A reverse luxury auction website",
  overview: "TBA",
  accent: "indigo",
  cover: "/rebling-preview.png",
  links: [{ label: "Website", href: "https://rebling.kr/" }],
};

type GalleryProject = {
  id: string;
  name: string;
  description: string;
  screenshots: [string, ...string[]];
};

export type FeaturedProject = {
  id: "hoppura" | "philgo" | "re-bling";
  path: `/projects/${string}`;
  name: string;
  description: string;
  overview: string;
  overviewHighlight?: string;
  features?: { name: string; description: string }[];
  contributions?: string[];
  cover: string;
  accent: "blue" | "purple" | "indigo";
  links: { label: string; href: string }[];
};

export const hoppura: FeaturedProject = {
  id: "hoppura",
  path: "/projects/hoppura",
  name: "Hoppura: Cosplay Community",
  description: "A social app for cosplayers to share their work, discover events, and connect with other creators.",
  overview:
    "Hoppura is a social platform for the cosplay community, including cosplayers, photographers, crafters, wig stylists, and makeup artists. It gives people a place to share what they make, see how others bring characters to life, and connect with creators who share their interests. Hoppura launched on September 11, 2026, and has grown to",
  overviewHighlight: "more than 100 users and counting",
  features: [
    {
      name: "Post in dedicated categories",
      description: "Choose a category for what you’re sharing. In Showcase, members can post finished cosplays, styled wigs, and handcrafted props.",
    },
    {
      name: "Discover cosplay events",
      description: "Browse upcoming conventions and meetups in the Philippines and the United States.",
    },
    {
      name: "Chat one-on-one",
      description: "Message other members directly to talk about builds, plan meetups, or get to know each other.",
    },
    {
      name: "Customize your profile",
      description: "Make your profile your own with an avatar, cover photo, and bio.",
    },
  ],
  cover: "/hoppura-preview.png",
  accent: "blue",
  links: [
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.kokutaro.hoppura" },
    { label: "Web version", href: "https://www.hoppura.com/feed" },
  ],
};

export const philgo: FeaturedProject = {
  id: "philgo",
  path: "/projects/philgo",
  name: "Philgo",
  description:
    "A community app for Koreans living in the Philippines.",
  overview:
    "Philgo is a web and mobile community for Koreans living in the Philippines. Members can find local information, browse community posts, and connect with people who share the experience of living abroad.",
  contributions: [
    "Maintained the existing Philgo website while developing the mobile app, supporting the web version that the community already used.",
    "Built the Philgo mobile app from scratch using Flutter, with a single codebase for iOS and Android.",
    "Published the Philgo app on the Google Play Store, where it surpassed 100,000 downloads.",
    "Integrated the Philgo API into the app.",
    "Set up deep linking and used Firebase Cloud Messaging to deliver push notifications that encouraged users to return to the app.",
    "Improved the mobile app’s performance so members could browse community posts and look up local information more smoothly.",
  ],
  cover: "/philgo-website.jpg",
  accent: "purple",
  links: [
    { label: "Web version", href: "https://philgo.com" },
    {
      label: "iOS version",
      href: "https://apps.apple.com/us/app/philgo/id1480215987",
    },
    {
      label: "Android version",
      href: "https://play.google.com/store/apps/details?id=com.withcenter.philgo&hl=en",
    },
  ],
};

export const iExplore: GalleryProject = {
  id: "iexplore",
  name: "iExplore",
  description: "A Manila travel planner with AI-generated itineraries.",
  screenshots: [
    "/projects/iexplore-1.webp",
    "/projects/iexplore-2.webp",
    "/projects/iexplore-3.webp",
    "/projects/iexplore-4.webp",
    "/projects/iexplore-5.webp",
    "/projects/iexplore-6.webp",
  ],
};

export const powerWise: GalleryProject = {
  id: "powerwise",
  name: "PowerWise",
  description: "Real-time energy monitoring and cost-saving insights.",
  screenshots: [
    "/projects/powerwise-1.webp",
    "/projects/powerwise-2.webp",
    "/projects/powerwise-3.webp",
    "/projects/powerwise-4.webp",
    "/projects/powerwise-5.webp",
    "/projects/powerwise-6.webp",
  ],
};

export const otherProjects = [iExplore, powerWise];
