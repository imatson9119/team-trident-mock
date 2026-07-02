import type { NewsArticle } from "@/types";

export const news: NewsArticle[] = [
  {
    slug: "client-success-geotechnical-solutions",
    title: "Client Success Story: Crewing a Global Leader in Geotechnical Solutions",
    date: "2024-09-30",
    category: "Client Success",
    excerpt:
      "Since 2018 we've supplied specialist personnel to a geotechnical firm whose offshore wind surveys and seabed soil analysis underpin renewable projects around the world.",
    body: [
      {
        type: "p",
        text: "Offshore wind farms begin long before the first turbine is installed — they begin with the seabed. One of our longest-standing clients is a global leader in geotechnical solutions, running survey campaigns and soil investigations that tell developers exactly what lies beneath a proposed site.",
      },
      {
        type: "p",
        text: "Since 2018, Team Trident has supplied survey technicians, drillers, and marine crew to support these campaigns across multiple continents. The work is exacting: soil sampling and cone penetration testing in open water, with data quality standards that leave no room for improvisation.",
      },
      { type: "h2", text: "Why the partnership works" },
      {
        type: "ul",
        items: [
          "Personnel arrive with current offshore certifications and campaign-specific briefings already complete.",
          "Rotations are planned around vessel schedules, not the other way around.",
          "Post-assignment performance reviews feed directly into the next crew selection.",
        ],
      },
      {
        type: "p",
        text: "As renewable energy investment accelerates, the demand for reliable geotechnical crews keeps growing — and we're proud that when this client mobilizes a vessel, our people are on it.",
      },
    ],
  },
  {
    slug: "veteran-spotlight-marcus-miller",
    title: "Veteran Spotlight: Marcus Miller",
    date: "2024-09-20",
    category: "Veteran Spotlight",
    excerpt:
      "From Navy Boatswain's Mate to offshore professional — how one veteran turned deck seamanship into a subsea construction career.",
    body: [
      {
        type: "p",
        text: "Marcus Miller spent his Navy years as a Boatswain's Mate — running deck operations, rigging, and small-boat handling. When he left the service, he had world-class seamanship and no clear map for where to use it.",
      },
      {
        type: "p",
        text: "That's exactly the gap Team Trident was founded to close. Our recruiters matched Marcus's deck leadership experience with a subsea construction client, and he entered our trainee pathway: survival training, competency certifications, and a structured first year offshore.",
      },
      {
        type: "quote",
        text: "The military taught me how to work a deck. Team Trident showed me what that experience was worth on the outside.",
        cite: "Marcus Miller",
      },
      {
        type: "p",
        text: "Today Marcus works a regular rotation on subsea campaigns, with W-2 benefits and a career track in front of him. We are veterans assisting veterans — and stories like his are the reason.",
      },
    ],
  },
  {
    slug: "the-team-you-can-trust",
    title: "The Team You Can Trust",
    date: "2024-03-11",
    category: "Company",
    excerpt:
      "Trust isn't a slogan — it's the operating principle behind every placement we make.",
    body: [
      {
        type: "p",
        text: "For nearly two decades, companies have handed us their hardest staffing problems: crews for remote campaigns, specialists for demanding environments, leaders for high-visibility roles. They keep coming back for one reason — trust.",
      },
      { type: "h2", text: "What trust looks like in staffing" },
      {
        type: "ul",
        items: [
          "We would rather send you four right candidates than forty resumes.",
          "Every offshore professional we place is vetted, survival-trained, and competency-certified before mobilization.",
          "When something changes mid-project, you hear it from us first.",
        ],
      },
      {
        type: "p",
        text: "Our people are our strength, and our clients' confidence is our track record. That's the team you trust.",
      },
    ],
  },
  {
    slug: "energy-investment-emerging-markets-guyana",
    title: "Major Energy Companies Are Betting Big on Emerging Markets Like Guyana",
    date: "2024-02-11",
    category: "Industry",
    excerpt:
      "Significant offshore discoveries are drawing major operators to Guyana and its neighbors — and creating a wave of demand for skilled local and international crews.",
    body: [
      {
        type: "p",
        text: "Few energy stories of the past decade rival Guyana's. Major offshore discoveries have transformed the country into one of the world's fastest-growing production frontiers, with neighboring Suriname and Brazil drawing fresh investment of their own — and Namibia emerging on the Atlantic's opposite margin.",
      },
      {
        type: "p",
        text: "For the staffing world, the implications are enormous. Every new development needs subsea construction support, marine crews, and technicians — and operators increasingly want local-content workforces developed alongside international specialists.",
      },
      { type: "h2", text: "Where Team Ocean comes in" },
      {
        type: "p",
        text: "Our Team Ocean division was built for exactly this moment: identifying, training, and deploying skilled technicians in emerging markets, to IMCA competency standards, in partnership with major energy companies. We develop local workforce leadership rather than simply flying crews in.",
      },
      {
        type: "p",
        text: "Emerging markets reward companies that invest in people early. We've been doing it since 2006.",
      },
    ],
  },
  {
    slug: "shoutout-to-the-team",
    title: "Shoutout to the Team",
    date: "2022-12-01",
    category: "Company",
    excerpt:
      "As the year closes, a thank-you to the offshore professionals whose sacrifices keep the world's energy moving.",
    body: [
      {
        type: "p",
        text: "Every December, office workers head home for the holidays. Offshore, the rotation continues — birthdays celebrated over satellite calls, holidays worked in twelve-hour shifts, families holding things together at home.",
      },
      {
        type: "p",
        text: "To every member of the Team Trident family on a vessel or platform this season: thank you. Your skill and sacrifice don't go unnoticed, and they're the foundation everything else we do is built on.",
      },
      {
        type: "quote",
        text: "We put the needs of our offshore team and our clients ahead of our own. That's not a policy — it's who we are.",
      },
      {
        type: "p",
        text: "Here's to a safe close of the year, and to the people who make this company what it is.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return news.find((article) => article.slug === slug);
}
