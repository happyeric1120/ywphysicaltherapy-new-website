export const physicalTherapyPricing = [
  {
    service: "PT Evaluation",
    price: "$200",
    tag: "Insurance-eligible",
    desc: "Dr. Wu checks your movement and strength, reviews your goals and works out a treatment plan with you.",
  },
  {
    service: "Follow-Up PT Session (50 min)",
    price: "$150",
    tag: "Insurance-eligible",
    desc: "You and Dr. Wu check what has changed and adjust your exercises and hands-on care together.",
  },
  {
    service: "Focused Shockwave Only — One Area",
    price: "$150",
    tag: "Self-pay only",
    desc: "Focused shockwave alone costs $150 per treatment area. An initial evaluation with shockwave for one area costs $200 total.",
  },
  {
    service: "Class IV Laser or Radial Shockwave",
    price: "$60",
    tag: "Self-pay only",
    desc: "Dr. Wu recommends Class IV laser or radial shockwave based on your needs for this 30-minute visit. Focused shockwave is a separate service at $150 per area.",
  },
  {
    service: "AI Movement Assessment Only",
    price: "$100",
    tag: "Self-pay only",
    desc: "10-movement AI scan + auto-generated corrective exercise plan. Great for injury prevention and movement baselines.",
  },
];

export const recoveryWellnessPricing = [
  {
    service: "Neural Regulation (60 min)",
    price: "$150",
    tag: "Self-pay only",
    desc: "HRV-based Human System Profile™, guided recovery-focused support session, and post-session reassessment. Wellness-focused and self-pay.",
  },
];

export const recoverySessions = [
  {
    name: "Recovery Reset",
    minutes: 30,
    price: 100,
    desc: "Theragun percussion across the major muscle groups, with pressure adjusted to your comfort.",
  },
  {
    name: "Recovery Reset + Scraping",
    minutes: 45,
    price: 125,
    desc: "Theragun percussion followed by heated scraping (IASTM) on tight areas. Scraping may leave temporary marks.",
  },
  {
    name: "Recovery Reset Complete",
    minutes: 60,
    price: 150,
    desc: "Theragun percussion, heated scraping, and smart cupping. Scraping and cupping may leave temporary marks.",
  },
];
