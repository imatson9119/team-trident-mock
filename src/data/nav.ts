export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href?: string;
  links?: NavLink[];
}

export const headerNav: NavGroup[] = [
  {
    label: "Employers",
    href: "/employers",
    links: [
      {
        label: "Employer Overview",
        href: "/employers",
        description: "How we help you hire",
      },
      {
        label: "Recruitment Services",
        href: "/employers/recruiting",
        description: "Direct placement search",
      },
      {
        label: "Staffing Services",
        href: "/employers/staffing",
        description: "Contract & contract-to-hire",
      },
      {
        label: "Offshore Staffing",
        href: "/employers/offshore",
        description: "Certified subsea crews",
      },
    ],
  },
  {
    label: "Jobseekers",
    href: "/jobseekers",
    links: [
      {
        label: "Jobseeker Overview",
        href: "/jobseekers",
        description: "How we support your search",
      },
      {
        label: "Open Positions",
        href: "/jobs",
        description: "Browse and apply",
      },
      {
        label: "Military & Veterans",
        href: "/jobseekers/veterans",
        description: "Veterans helping veterans",
      },
    ],
  },
  {
    label: "About",
    href: "/about",
    links: [
      { label: "Our Story", href: "/about", description: "Since 2006" },
      {
        label: "Mission & Values",
        href: "/about/mission",
        description: "What drives us",
      },
      {
        label: "Our Team",
        href: "/about/team",
        description: "The people behind the placements",
      },
    ],
  },
  { label: "News", href: "/news" },
  {
    label: "FAQ",
    href: "/faq/employers",
    links: [
      {
        label: "Employer FAQ",
        href: "/faq/employers",
        description: "Direct placement & staffing",
      },
      {
        label: "Jobseeker FAQ",
        href: "/faq/jobseekers",
        description: "Finding your next role",
      },
      {
        label: "Offshore FAQ",
        href: "/faq/offshore",
        description: "Rotations, benefits, life at sea",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "For Employers",
    links: [
      { label: "Recruitment Services", href: "/employers/recruiting" },
      { label: "Staffing Services", href: "/employers/staffing" },
      { label: "Offshore Staffing", href: "/employers/offshore" },
      { label: "Employer FAQ", href: "/faq/employers" },
      { label: "Talk to a Recruiter", href: "/contact" },
    ],
  },
  {
    heading: "For Jobseekers",
    links: [
      { label: "Open Positions", href: "/jobs" },
      { label: "Apply Today", href: "/jobs" },
      { label: "Military & Veterans", href: "/jobseekers/veterans" },
      { label: "Jobseeker FAQ", href: "/faq/jobseekers" },
      { label: "Offshore FAQ", href: "/faq/offshore" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Mission & Values", href: "/about/mission" },
      { label: "Our Team", href: "/about/team" },
      { label: "News", href: "/news" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
