import type { Job, JobCategory, JobType } from "@/types";

export const jobCategories: JobCategory[] = [
  "Offshore & Subsea",
  "Energy & Renewables",
  "Aerospace",
  "Marine Operations",
];

export const jobTypes: JobType[] = [
  "Contract",
  "Contract-to-Hire",
  "Direct Hire",
];

export const jobs: Job[] = [
  {
    slug: "rov-technician",
    title: "ROV Technician",
    location: "Gulf of Mexico (Houston mobilization)",
    type: "Contract",
    category: "Offshore & Subsea",
    postedDate: "2026-06-18",
    rotation: "28/28",
    summary:
      "Maintain, troubleshoot, and fly work-class ROV systems supporting subsea construction and inspection campaigns.",
    responsibilities: [
      "Perform pre- and post-dive checks on ROV systems, tooling, and tether management systems",
      "Diagnose and repair hydraulic, electrical, and fiber-optic faults offshore",
      "Pilot ROVs during inspection, survey, and construction support tasks",
      "Maintain accurate maintenance logs and spares inventories",
    ],
    qualifications: [
      "2+ years work-class ROV experience or strong electronics/hydraulics background",
      "Current BOSIET/HUET and offshore medical",
      "Comfortable with 12-hour shifts and 28-day rotations",
    ],
  },
  {
    slug: "subsea-technician-trainee",
    title: "Subsea Technician Trainee",
    location: "Guyana & Trinidad campaigns",
    type: "Contract-to-Hire",
    category: "Offshore & Subsea",
    postedDate: "2026-06-25",
    rotation: "28/28",
    summary:
      "Entry path into the subsea industry — learn tooling, rigging, and deck operations under senior technicians. Veterans strongly encouraged to apply.",
    responsibilities: [
      "Assist senior technicians with subsea tooling preparation and maintenance",
      "Support deck operations, rigging, and load handling",
      "Complete the structured trainee curriculum and certification milestones",
    ],
    qualifications: [
      "Mechanical aptitude and a formal technical background (military technical training a plus)",
      "Willingness to complete survival training and obtain offshore certifications",
      "Strong work ethic and ability to live/work offshore up to 35 days",
    ],
  },
  {
    slug: "commercial-diver",
    title: "Commercial Diver",
    location: "Gulf of Mexico",
    type: "Contract",
    category: "Offshore & Subsea",
    postedDate: "2026-06-10",
    rotation: "Project-based",
    summary:
      "Surface-supplied air diving in support of inshore and offshore construction, inspection, and salvage scopes.",
    responsibilities: [
      "Conduct surface-supplied dives for inspection, burning, welding, and rigging tasks",
      "Serve as standby diver and tend as rotation requires",
      "Maintain dive gear and support chamber operations",
    ],
    qualifications: [
      "Commercial dive school certificate and current dive physical",
      "ADCI card in good standing",
      "Offshore construction experience preferred",
    ],
  },
  {
    slug: "marine-electrician",
    title: "Marine Electrician",
    location: "Port Fourchon, LA",
    type: "Contract-to-Hire",
    category: "Marine Operations",
    postedDate: "2026-06-02",
    summary:
      "Install, maintain, and repair electrical systems aboard offshore support vessels and construction barges.",
    responsibilities: [
      "Troubleshoot AC/DC power distribution, motor controls, and generator systems",
      "Read and mark up electrical schematics and one-lines",
      "Support vessel audits and classification surveys",
    ],
    qualifications: [
      "3+ years marine or industrial electrical experience",
      "Familiarity with ABS/USCG requirements a plus",
      "TWIC card required",
    ],
  },
  {
    slug: "crane-operator-offshore",
    title: "Offshore Crane Operator",
    location: "West Africa rotation",
    type: "Contract",
    category: "Marine Operations",
    postedDate: "2026-05-28",
    rotation: "28/28",
    summary:
      "Operate pedestal cranes aboard a subsea construction vessel, supporting deck and overboarding operations.",
    responsibilities: [
      "Execute static and dynamic lifts including personnel transfers",
      "Perform daily crane inspections and maintenance checks",
      "Coordinate with deck foremen, riggers, and bridge on all lift plans",
    ],
    qualifications: [
      "Stage 3/API RP 2D offshore crane certification",
      "5+ years offshore crane experience, subsea construction preferred",
      "Valid passport and offshore survival certificates",
    ],
  },
  {
    slug: "survey-technician",
    title: "Survey Technician (Geophysical)",
    location: "Offshore wind — U.S. East Coast",
    type: "Contract",
    category: "Energy & Renewables",
    postedDate: "2026-06-20",
    rotation: "21/21",
    summary:
      "Acquire and process geophysical survey data supporting offshore wind site characterization.",
    responsibilities: [
      "Mobilize, calibrate, and operate multibeam, side-scan, and sub-bottom systems",
      "Monitor data quality during acquisition and maintain survey logs",
      "Assist with processing deliverables to client specifications",
    ],
    qualifications: [
      "Degree in geoscience/survey or equivalent field experience",
      "Experience with hydrographic acquisition software",
      "Offshore certs (or willingness to obtain before mobilization)",
    ],
  },
  {
    slug: "wind-turbine-technician",
    title: "Wind Turbine Technician",
    location: "Texas Panhandle",
    type: "Direct Hire",
    category: "Energy & Renewables",
    postedDate: "2026-06-08",
    summary:
      "Perform scheduled maintenance and troubleshooting on utility-scale wind turbines for a growing renewables operator.",
    responsibilities: [
      "Execute preventive maintenance per OEM procedures",
      "Troubleshoot electrical, hydraulic, and mechanical faults up-tower",
      "Document work orders in CMMS and maintain safety compliance",
    ],
    qualifications: [
      "GWO certifications (or wind tech school graduate)",
      "Comfortable working at heights and in confined spaces",
      "1+ years turbine experience preferred; strong trainees considered",
    ],
  },
  {
    slug: "quality-inspector-energy",
    title: "Quality Inspector",
    location: "Houston, TX (fabrication yard)",
    type: "Contract-to-Hire",
    category: "Energy & Renewables",
    postedDate: "2026-05-15",
    summary:
      "Inspect welded structures and pressure equipment destined for offshore energy projects.",
    responsibilities: [
      "Perform dimensional and visual weld inspections against drawings and codes",
      "Review NDE reports and maintain inspection records",
      "Interface with client representatives during hold-point inspections",
    ],
    qualifications: [
      "CWI (AWS) or equivalent certification",
      "5+ years QA/QC experience in energy fabrication",
      "Working knowledge of ASME and API standards",
    ],
  },
  {
    slug: "aerospace-structures-technician",
    title: "Aerospace Structures Technician",
    location: "Fort Worth, TX",
    type: "Contract",
    category: "Aerospace",
    postedDate: "2026-06-12",
    summary:
      "Assemble and repair airframe structures on commercial and defense programs.",
    responsibilities: [
      "Drill, ream, countersink, and install fasteners to engineering specs",
      "Perform structural repairs and modifications per work instructions",
      "Maintain FOD-free work areas and complete build documentation",
    ],
    qualifications: [
      "3+ years airframe structures experience (military aviation maintenance welcomed)",
      "Able to read blueprints and engineering drawings",
      "U.S. person status per ITAR requirements",
    ],
  },
  {
    slug: "avionics-technician",
    title: "Avionics Technician",
    location: "San Antonio, TX",
    type: "Direct Hire",
    category: "Aerospace",
    postedDate: "2026-05-30",
    summary:
      "Install, test, and troubleshoot avionics systems during aircraft modification programs.",
    responsibilities: [
      "Fabricate and route wire harnesses per engineering drawings",
      "Perform functional tests and troubleshoot discrepancies",
      "Complete FAA-compliant maintenance documentation",
    ],
    qualifications: [
      "A&P license or military avionics training",
      "Experience with modification/completion programs preferred",
      "Strong soldering and crimping skills (NASA-STD-8739 a plus)",
    ],
  },
];

export function getJob(slug: string) {
  return jobs.find((job) => job.slug === slug);
}
