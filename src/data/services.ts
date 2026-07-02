import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "recruiting",
    href: "/employers/recruiting",
    name: "Direct Placement Recruitment",
    tagline: "The right hire, the first time",
    description:
      "A specialized search team that locates, vets, and delivers a short list of genuinely qualified candidates for your hardest-to-fill permanent roles.",
    icon: "target",
  },
  {
    slug: "staffing",
    href: "/employers/staffing",
    name: "Specialized Staffing",
    tagline: "Skilled talent, on demand",
    description:
      "Contract and contract-to-hire professionals who flex with your project schedule — niche skills without the permanent headcount commitment.",
    icon: "users",
  },
  {
    slug: "offshore",
    href: "/employers/offshore",
    name: "Offshore & Subsea Crews",
    tagline: "Certified, vetted, ready to mobilize",
    description:
      "Survival-trained, competency-certified offshore personnel for subsea construction, marine operations, and offshore engineering worldwide.",
    icon: "anchor",
  },
  {
    slug: "veterans",
    href: "/jobseekers/veterans",
    name: "Veteran Recruitment",
    tagline: "Veterans helping veterans",
    description:
      "Founded by veterans, we bridge the gap between military service and skilled civilian careers in the industries that need discipline and leadership most.",
    icon: "shield",
  },
];
