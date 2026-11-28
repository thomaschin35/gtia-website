import {
  Briefcase,
  Handshake,
  HeartPulse,
  House,
  IdCard,
  Mail,
  PlaneLanding,
  Users,
} from "lucide-react";
import { CONTACT_EMAIL } from "../shared/contact";

const ISSS = "https://isss.oie.gatech.edu";
const F1_EMPLOYMENT = `${ISSS}/isss/f-1-employment-overview`;
const CAREER_EVENTS = "https://career.gatech.edu/events/";

/** Top of the Resources page: pick a need, go straight to it. */
export const start = {
  eyebrow: "Resources for international students",
  title: "What do you need help with?",
  urgent: {
    title: "Need help now?",
    // Numbers from gatech.edu/emergency and mentalhealth.gatech.edu.
    contacts: [
      {
        name: "Campus Police",
        number: "404.894.2500",
        tel: "+14048942500",
        note: "911 off campus",
      },
      {
        name: "Counseling",
        number: "404.894.2575",
        tel: "+14048942575",
        note: "also after hours",
      },
    ],
  },
  // `source` names the site an outside link opens. `anchor` keeps old
  // bookmarks working. `featured` is the navy tile.
  needs: [
    {
      icon: IdCard,
      title: "Visa and work permission",
      detail: "I-20, CPT, OPT, travel",
      href: `${ISSS}/`,
      source: "ISSS",
      anchor: "visa",
      featured: true,
    },
    {
      icon: PlaneLanding,
      title: "I just arrived",
      detail: "Check-in and first steps",
      href: `${ISSS}/content/new-international-student-checklist`,
      source: "ISSS",
    },
    {
      icon: HeartPulse,
      title: "Health and insurance",
      detail: "Insurance, shots, clinic",
      href: `${ISSS}/content/health-insurance-health-services-georgia-tech`,
      source: "ISSS",
    },
    {
      icon: House,
      title: "Housing",
      detail: "On and off campus",
      href: `${ISSS}/content/housing-campus-and-around-gt`,
      source: "ISSS",
    },
    {
      icon: Briefcase,
      title: "Jobs and internships",
      detail: "Career help and alumni",
      href: "/resources#career",
    },
    {
      icon: Users,
      title: "Friends and community",
      detail: "Clubs, events, Atlanta",
      href: "/resources#community",
    },
    {
      icon: Handshake,
      title: "A student mentor",
      detail: "Get paired with someone",
      href: "/resources#mentorship",
    },
    {
      icon: Mail,
      title: "Ask a person",
      detail: "Not listed? Write to us",
      href: "/resources#help",
    },
  ],
  note: "ISSS gives the official visa answer. GTIA does not advise on your case.",
  guidesTitle: "More official guides",
  guides: [
    {
      title: "Arriving at the airport",
      href: `${ISSS}/content/arriving-airport-getting-gt`,
    },
    {
      title: "Social Security number",
      href: `${ISSS}/content/social-security-numbers`,
    },
    {
      title: "Immunizations",
      href: "https://health.gatech.edu/immunization/requirements",
    },
    { title: "On-campus jobs", href: `${ISSS}/content/campus-employment` },
    { title: "Getting around", href: `${ISSS}/content/campus-transportation` },
    { title: "Money", href: `${ISSS}/content/financial-resources` },
    { title: "Wellness", href: `${ISSS}/content/wellness-resources` },
  ],
};

export const careerHub = {
  eyebrow: "01 · CAREER",
  title: "Jobs and internships",
  subtitle: "Finding work here is a different game.",
  body: "Ambassadors share their own job search experience. For visa and work permission rules, always ask ISSS and the Career Center.",
  cards: [
    {
      id: "internships",
      overline: "THIS YEAR",
      title: "Internships while you’re here",
      body: "Find out where to start and who to ask. Workshops for international students are a good first step.",
      cta: "See career events",
      href: CAREER_EVENTS,
      variant: "primary",
    },
    {
      id: "jobs",
      overline: "AFTER GRAD",
      title: "Jobs after you graduate",
      body: "Learn from alumni who went through the full-time search, including the advice a handbook leaves out.",
      cta: "Talk to alumni",
      href: `mailto:${CONTACT_EMAIL}?subject=Talk%20to%20alumni`,
      variant: "secondary",
    },
  ],
  doors: [
    {
      overline: "WORK PERMISSION",
      title: "ISSS: F-1 employment",
      href: F1_EMPLOYMENT,
    },
    {
      overline: "CAMPUS",
      title: "Career Center",
      href: "https://career.gatech.edu/",
    },
    {
      overline: "WORKSHOPS",
      title: "Career Center events",
      href: CAREER_EVENTS,
    },
    {
      overline: "JOB BOARD",
      title: "CareerBuzz",
      tag: "GT login",
      href: "https://gatech-csm.symplicity.com/",
    },
  ],
  more: {
    body: "Work permission, employer sponsors and how to talk about both",
    cta: "Open the career guide",
    href: "/resources/career",
  },
};

export const community = {
  eyebrow: "02 · COMMUNITY",
  title: "Find your community",
  subtitle: "Campus is smaller once you know people.",
  body: "Use Engage to find your crowd. Use GTIA and campus resources to map out your semester.",
  postcard: {
    image: "/assets/images/resources/community-orgs.jpg",
    imageAlt:
      "Georgia Tech International Ambassadors gathered on campus around a GT-branded vehicle",
    overline: "STUDENT ORGS",
    title: "Cultural organizations",
    body: "From country associations to faith groups, explore hundreds of organizations on Engage to find a community that feels like home.",
    cta: "Browse on Engage",
    href: "https://gatech.campuslabs.com/engage/organizations",
  },
  grid: [
    [
      {
        variant: "ink",
        overline: "OUR EVENTS",
        title: "GTIA Events & Socials",
        body: "From our flagship cultural festivals to casual weekend meetups, see what we have planned this semester to help you connect, unwind, and celebrate.",
        cta: "View our calendar",
        href: "/events",
      },
      {
        variant: "light",
        overline: "LIVING ON CAMPUS",
        title: "International House (I-House)",
        body: "A unique living-learning community located right on campus where international and domestic students live, learn, and grow together.",
        cta: "Learn about I-House",
        href: "https://oci.oie.gatech.edu/ihouse/home",
      },
    ],
    [
      {
        variant: "ink",
        overline: "CAMPUS PROGRAMS",
        title: "OIE Intercultural Programs",
        body: "Connect across cultures through campus-wide festivals, language exchanges, and the Intercultural Lounge hosted by the Office of International Education.",
        cta: "Explore OIE programs",
        href: "https://oci.oie.gatech.edu/",
      },
      {
        variant: "light",
        overline: "OFF CAMPUS",
        title: "Discovering Atlanta",
        body: "Community doesn't stop at the campus edge. Find international markets, authentic restaurants, and cultural hubs across the city.",
        cta: "Ask us for recommendations",
        href: `mailto:${CONTACT_EMAIL}?subject=Atlanta%20recommendations`,
      },
    ],
  ],
};

export const mentorship = {
  eyebrow: "03 · MENTORSHIP",
  title: "Get a student mentor",
  subtitle: "Someone who has walked in your shoes changes everything.",
  body: "Connect with a current student who can help you navigate life at Tech.",
  image: "/assets/images/resources/mentorship.jpg",
  imageAlt: "GTIA members together at a social event",
  overline: "FOR MENTEES",
  cardTitle: "Get an ambassador",
  cardBody:
    "Get paired with a GTIA member who can help you find your community, adjust to life in the US, or even just show you the best study spots on campus.",
  cta: "Request a mentor",
  href: `mailto:${CONTACT_EMAIL}?subject=Request%20a%20mentor`,
};

export const join = {
  eyebrow: "04 · BECOME AN AMBASSADOR",
  title: "Join GTIA",
  subtitle: "Become the person you needed.",
  body: "No secret handshake. Three steps, then you’re in the room with us.",
  steps: [
    {
      number: "01",
      title: "Apply",
      body: "Email us who you are and why you want to join GTIA.",
    },
    {
      number: "02",
      title: "Meet us",
      body: "A conversation — not an interrogation. Come as you are.",
    },
    {
      number: "03",
      title: "Welcome in",
      body: "A committee, a community of like-minded peers, and a shared mission.",
    },
  ],
  cta: "JOIN US",
  href: `mailto:${CONTACT_EMAIL}?subject=Join%20GTIA`,
};

export const help = {
  ask: {
    overline: "STILL LOOKING?",
    title: "Ask an ambassador.",
    body: "If it isn’t on this page, it still matters. Write to us and someone will help you find the next step.",
    cta: "Email us",
    href: `mailto:${CONTACT_EMAIL}`,
  },
};

export const careerExtension = {
  hero: {
    eyebrow: "CAREER",
    breadcrumbParent: "Resources",
    breadcrumbParentHref: "/resources",
    breadcrumbCurrent: "Career",
    title: "Official career offices",
    helper:
      "The offices, the calendar, and how to talk about work authorization.",
    noteLabel: "A NOTE",
    note: "GTIA shares general help. We do not advise on your case, your authorization, or your job search. ISSS and the Career Center are the official offices.",
  },
  doors: {
    eyebrow: "CAMPUS",
    title: "Start with these three offices.",
    body: "Authorization and calendars live here. Ambassadors can walk you to the door — they cannot open it for you.",
    rows: [
      {
        label: "ISSS",
        title: "International student employment",
        body: "CPT, OPT, and J-1 academic training. Authorization starts here, not with GTIA.",
        href: F1_EMPLOYMENT,
      },
      {
        label: "CAREER CENTER",
        title: "International student career page",
        body: "Advisors, fairs, and search skills. Book counseling from CareerBuzz.",
        href: "https://career.gatech.edu/register-internships/international-students/",
      },
      {
        label: "CAREERBUZZ",
        title: "Jobs, interviews, and events",
        body: "Tech’s posting and interview system. Sign in with GT credentials.",
        href: "https://career.gatech.edu/careerbuzz/",
      },
    ],
  },
  practice: {
    eyebrow: "NEXT",
    title: "Workshops and work permission",
    body: "Workshops first. Then how you talk about authorization, and how you research sponsors — not a GTIA list.",
    workshops: {
      overline: "WORKSHOPS",
      title: "International-student workshops",
      body: "Career Center runs them. Dates are on its events page, so we do not reprint them here.",
      cta: "Open Career Center events",
      href: CAREER_EVENTS,
    },
    pair: [
      {
        overline: "VIDEO FROM UC BERKELEY · PART 1",
        title: "When work authorization comes up",
        body: "How and when to talk about it with employers. Watch this, then confirm the latest with ISSS.",
        cta: "Watch the video",
        href: "https://www.youtube.com/watch?v=1StAhgiJ2Kc",
      },
      {
        overline: "RESEARCHING SPONSORS",
        title: "H-1B Employer Data Hub",
        body: "USCIS data on who has filed petitions. Not a GTIA list, and not a promise they will sponsor you.",
        cta: "Open the Data Hub",
        href: "https://www.uscis.gov/tools/reports-and-studies/h-1b-employer-data-hub",
      },
    ],
  },
};
