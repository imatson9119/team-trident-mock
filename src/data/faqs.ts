import type { FaqItem } from "@/types";

export const employerFaq: { intro: string; items: FaqItem[] } = {
  intro:
    "Answers for companies considering direct placement or staffing support.",
  items: [
    {
      question: "What sets Team Trident apart from other agencies?",
      answer:
        "We are a veteran-owned, values-driven firm that would rather place one outstanding professional than ten adequate ones. Our clients' needs and our employees' wellbeing come before our own bottom line — a standard we've kept since 2006.",
    },
    {
      question: "How does hiring through Team Trident work?",
      answer:
        "You share the project scope and role requirements, we return a service agreement, and our recruiters go to work — first through our established portfolio of proven professionals, then through targeted recruitment if the role calls for it. You interview only pre-screened, qualified candidates.",
    },
    {
      question: "Where do your candidates come from?",
      answer:
        "Team Trident was founded in 2006 recruiting U.S. military veterans, and that network has grown for nearly two decades into a deep bench of professionals across technical, skilled-trade, and leadership backgrounds worldwide.",
    },
    {
      question: "How long does sourcing and onboarding take?",
      answer:
        "It depends on the scale, location, and specialization of the operation. Many roles fill from our existing portfolio quickly; highly specialized searches take longer. Contact our recruitment team for a realistic timeline for your specific need.",
    },
    {
      question: "How do you ensure quality and reliability?",
      answer:
        "Every professional we place passes our selection, training, and performance-assessment process before they ever reach a client site, and offshore personnel maintain current competency certifications with post-assignment performance reviews.",
    },
  ],
};

export const jobseekerFaq: { intro: string; items: FaqItem[] } = {
  intro: "Answers for professionals exploring their next role with us.",
  items: [
    {
      question: "What job opportunities do you have available?",
      answer:
        "We partner with clients across several industries and match candidates to roles that fit their specific skill sets. Openings change regularly — check the job board often, and submit your resume even if nothing fits today; we screen every application against future openings for a full year.",
    },
    {
      question: "What industries do you recruit for?",
      answer:
        "Our core sectors are offshore and subsea construction, energy and renewables, and aerospace — from technician and skilled-trade roles through engineering and leadership positions.",
    },
    {
      question: "Do you provide professional development or training?",
      answer:
        "Yes. We run training programs globally so our people can build new skills, keep certifications current, and stay ahead of an evolving industry.",
    },
  ],
};

export const offshoreFaq: { intro: string; items: FaqItem[] } = {
  intro:
    "What to expect from offshore life — rotations, benefits, and living conditions.",
  items: [
    {
      question: "What is a typical offshore rotation?",
      answer:
        "Most rotations average 28 days offshore followed by 28 days at home, though individual assignments can run anywhere from 10 to 35 days depending on the project and vessel schedule.",
    },
    {
      question: "Can I work part-time as a trainee while in school?",
      answer:
        "Generally we advise against it. Offshore schedules are demanding and unpredictable, so we only recommend combining work and study if your coursework is fully online and limited to two or three classes.",
    },
    {
      question: "Is insurance provided? What are the benefits?",
      answer:
        "Trainees begin as 1099 contractors without company coverage. After successfully completing the trainee year, personnel transition to W-2 employment with medical, dental, and vision benefits.",
    },
    {
      question: "I'm a reservist — can you accommodate my drill commitments?",
      answer:
        "Yes. We proudly support military reservists and block out your required weekends or training weeks in advance when planning rotations.",
    },
    {
      question: "What are living conditions like offshore?",
      answer:
        "Expect 12-hour working shifts and shared cabins. Modern vessels offer round-the-clock food service, a gym, internet access, and movie rooms — hard work, but comfortable downtime.",
    },
    {
      question: "Can I shorten my time at home between hitches?",
      answer:
        "Often, yes. If industry demand is strong and work is available, we can put you back in rotation sooner — talk to your coordinator about your availability.",
    },
  ],
};
