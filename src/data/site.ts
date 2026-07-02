export const site = {
  name: "Team Trident",
  tagline: "Skilled people for the world's hardest working environments.",
  founded: 2006,
  yearsOperating: new Date().getFullYear() - 2006,
  address: {
    street: "23242 Kingsplace Drive",
    city: "Katy",
    state: "TX",
    zip: "77494",
  },
  phone: "+1 (281) 600-1412",
  phoneHref: "tel:+12816001412",
  fax: "(281) 310-5088",
  emails: {
    sales: "Sales@TeamTrident.com",
    jobs: "Jobs@TeamTrident.com",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/team-trident",
    facebook: "https://www.facebook.com/TeamTridentLLC",
  },
  affiliations: [
    {
      abbr: "IMCA",
      name: "International Marine Contractors Association",
    },
    { abbr: "MTS", name: "Marine Technology Society" },
    { abbr: "ISN", name: "ISNetworld" },
    { abbr: "IADC", name: "International Association of Drilling Contractors" },
  ],
  teamOceanMarkets: ["Guyana", "Brazil", "Suriname", "Namibia"],
} as const;
