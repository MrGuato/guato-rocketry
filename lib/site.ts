export const site = {
  name: "Guato Rocketry",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  description:
    "A home rocketry project to understand aerospace work from the ground up and show my son how things work.",
  github: "https://github.com/MrGuato",
  saberguard: "https://www.saberguard.tech",
  pisentry: "https://pisentry.dev",
  bottleRocketVideo: "https://www.youtube.com/shorts/kgN3e4JDgQ0",
  safetyCode: "https://nar.org/ModelRocketSafetyCode",
};

export const navigation = [
  { href: "/rockets", label: "Rockets" },
  { href: "/engineering", label: "Engineering" },
  { href: "/stem", label: "STEM" },
  { href: "/log", label: "Build log" },
  { href: "/about", label: "About" },
];
