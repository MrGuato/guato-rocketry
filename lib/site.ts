export const site = {
  name: "Guato Rocketry",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  description:
    "A home rocketry project about learning to think like an engineer, getting better at aerospace security and showing my son how things work. I'm a beginner, teaching myself with AI models and YouTube.",
  github: "https://github.com/MrGuato",
  bottleRocketVideo: "https://www.youtube.com/shorts/kgN3e4JDgQ0",
  safetyCode: "https://nar.org/ModelRocketSafetyCode",
};

export const navigation = [
  { href: "/rockets", label: "Rockets" },
  { href: "/engineering", label: "Engineering" },
  { href: "/stem", label: "STEM" },
  { href: "/log", label: "Build log" },
];
