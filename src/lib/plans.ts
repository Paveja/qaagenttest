import { planNames } from "./contact-schema";

export const pricingPlans = [
  {
    name: planNames[0],
    description: "A little structure for your next big idea.",
    monthly: 0,
    annual: 0,
    features: [
      "Up to 3 teammates",
      "3 shared projects",
      "Boards and team discussions",
      "Essential project templates",
    ],
    cta: "Explore Starter",
  },
  {
    name: planNames[1],
    description: "Find your rhythm. Build your momentum.",
    monthly: 15,
    annual: 12,
    features: [
      "Everything in Starter",
      "Unlimited shared projects",
      "Custom project templates",
      "Team updates and priorities",
      "Guided onboarding",
    ],
    cta: "Explore Team",
    featured: true,
  },
  {
    name: planNames[2],
    description: "More room for your growing ambitions.",
    monthly: 29,
    annual: 24,
    features: [
      "Everything in Team",
      "Cross-team project planning",
      "Advanced workspace controls",
      "Migration planning support",
      "Dedicated onboarding support",
    ],
    cta: "Talk about Business",
  },
];
