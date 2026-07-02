import type { TeamMember } from "@/types";

export const team: TeamMember[] = [
  {
    name: "Rod Long",
    role: "Co-Founder & President",
    group: "Leadership",
    veteranBranch: "U.S. Marine Corps",
    bio: "A 22-year Marine Corps veteran, Rod has led Team Trident since founding it in 2006, guiding the company with conviction and faith-based decision-making.",
  },
  {
    name: "Rick Restivo",
    role: "Co-Founder & Executive Vice President",
    group: "Leadership",
    veteranBranch: "U.S. Navy",
    bio: "A Navy veteran with deep offshore experience, Rick built the company's operational backbone and champions people-first leadership.",
  },
  {
    name: "Brooke Lynch",
    role: "Director of Finance",
    group: "Finance & Administration",
    bio: "A CPA who rose from intern to the executive team, Brooke directs the company's financial resources and accounting operations.",
  },
  {
    name: "Steele Coleman",
    role: "Operations Supervisor",
    group: "Operations & Recruiting",
    veteranBranch: "U.S. Air Force",
    bio: "An Air Force veteran who keeps day-to-day operations running smoothly while tracking the market trends that shape client demand.",
  },
  {
    name: "Jill Miller",
    role: "Operations Supervisor",
    group: "Operations & Recruiting",
    bio: "With Team Trident since 2012, Jill is the link between client requirements and offshore personnel availability, managing logistics worldwide.",
  },
  {
    name: "Senia Harrick",
    role: "Senior Operations Coordinator",
    group: "Operations & Recruiting",
    bio: "Since 2021, Senia has managed offshore personnel rotations across Trinidad, Guyana, and Brazil.",
  },
  {
    name: "Adam Seymour",
    role: "Operations Coordinator",
    group: "Operations & Recruiting",
    bio: "Adam coordinates travel and staffing between clients and offshore personnel so crews arrive where they're needed, when they're needed.",
  },
  {
    name: "Hunter Miller",
    role: "Operations Coordinator",
    group: "Operations & Recruiting",
    bio: "Hunter supports crewing and rotation logistics across active offshore projects.",
  },
  {
    name: "Johnna Sayer",
    role: "Senior Recruiter",
    group: "Operations & Recruiting",
    bio: "A Texas A&M graduate who identifies and matches skilled offshore candidates to the roles where they'll thrive.",
  },
  {
    name: "Reid Aldridge",
    role: "Recruiter",
    group: "Operations & Recruiting",
    bio: "A Baylor graduate who sources and interviews candidates across the industries Team Trident serves.",
  },
  {
    name: "Jennifer Liaros",
    role: "Accounting Supervisor",
    group: "Finance & Administration",
    bio: "With more than a decade at Team Trident, Jennifer manages accounts receivable and payable.",
  },
  {
    name: "Lesley Melvin",
    role: "Payroll Coordinator",
    group: "Finance & Administration",
    bio: "Lesley has processed payroll for offshore staff since 2020, keeping every rotation paid accurately and on time.",
  },
  {
    name: "Jared Jackson",
    role: "Billing Coordinator",
    group: "Finance & Administration",
    bio: "Jared handles client billing communications, orders, and invoicing.",
  },
  {
    name: "Crystal O'Neill",
    role: "Training & Operations Manager",
    group: "Finance & Administration",
    bio: "With over 11 years in the industry, Crystal oversees employee training, onboarding, and certification compliance.",
  },
];

export const teamGroups = [
  "Leadership",
  "Operations & Recruiting",
  "Finance & Administration",
] as const;
