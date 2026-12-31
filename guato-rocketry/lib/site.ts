export const site = {
  name: "Guato Rocketry",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  description:
    "A home rocketry project about learning to think like an engineer, getting better at aerospace security and showing my son how things work.",
  github: "https://github.com/MrGuato",
  safetyCode: "https://nar.org/ModelRocketSafetyCode",
};

export const navigation = [
  { href: "/rockets", label: "Rockets" },
  { href: "/engineering", label: "Engineering" },
  { href: "/stem", label: "STEM" },
  { href: "/log", label: "Build log" },
];
