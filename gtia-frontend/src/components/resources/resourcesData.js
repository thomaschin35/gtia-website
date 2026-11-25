export const CONTACT_EMAIL = "info@gtiambassadors.com";

export const careerHub = {
  eyebrow: "01 · CAREER",
  title: "Finding work here is a different game.",
  body: "Ambassadors share their firsthand job search experiences. For official authorization and visa rules, always consult ISSS and the Career Center.",
  cards: [
    {
      id: "internships",
      overline: "THIS YEAR",
      title: "Internships while you’re here",
      body: "Find out where to start and who to ask. International student workshops on CareerBuzz are your best first step.",
      cta: "See workshops",
      href: "/resources/career#workshops",
      ctaClass: "text-ink",
    },
    {
      id: "jobs",
      overline: "AFTER GRAD",
      title: "Jobs after you graduate",
      body: "Learn from alumni who successfully navigated the full-time search and get the unwritten advice you won't find in a handbook.",
      cta: "Talk to alumni",
      href: `mailto:${CONTACT_EMAIL}?subject=Talk%20to%20alumni`,
      ctaClass: "text-gold-text",
    },
  ],
  doors: [
    {
      overline: "CAMPUS",
      title: "Career Center",
      href: "https://career.gatech.edu/",
    },
    {
      overline: "PLATFORM",
      title: "CareerBuzz",
      href: "https://career.gatech.edu/careerbuzz/",
    },
    {
      overline: "WORKSHOPS",
      title: "Career workshops",
      href: "https://career.gatech.edu/careerbuzz/",
    },
  ],
  more: {
    body: "Official doors, workshops, and the authorization conversation",
    cta: "Open career resources",
    href: "/resources/career",
  },
};

export const community = {
  eyebrow: "02 · COMMUNITY",
  title: "Campus is smaller once you know people.",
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
  title: "Someone who has walked in your shoes changes everything.",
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
  eyebrow: "04 · JOIN GTIA",
  title: "Become the person you needed.",
  body: "No secret handshake. Three steps, then you’re in the room with us.",
  steps: [
    {
      number: "01",
      title: "Apply",
      body: "A short form about who you are and why you want to join GTIA.",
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
  oie: {
    label: "VISA & IMMIGRATION",
    body: "We walk you to OIE. We do not advise on your case.",
    cta: "Go to OIE",
    href: "https://isss.oie.gatech.edu/",
  },
  ask: {
    overline: "STILL LOOKING?",
    title: "Ask an ambassador.",
    body: "If it isn’t on this page, it still matters. Write us — someone will help you find the next step.",
    cta: "Ask us anything",
    href: `mailto:${CONTACT_EMAIL}`,
  },
};

export const careerExtension = {
  hero: {
    eyebrow: "CAREER",
    breadcrumbParent: "Resources",
    breadcrumbParentHref: "/resources",
    breadcrumbCurrent: "Career",
    title: "THE OFFICIAL DOORS.",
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
        href: "https://isss.oie.gatech.edu/isss/f-1-employment-overview",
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
    title: "Then the conversation.",
    body: "Workshops first. Then how you talk about authorization, and how you research sponsors — not a GTIA list.",
    workshops: {
      overline: "WORKSHOPS",
      title: "International-student workshops",
      body: "Career Center runs them. Dates live on the CareerBuzz calendar — we do not reprint them here.",
      cta: "Open CareerBuzz events",
      href: "https://career.gatech.edu/careerbuzz/",
    },
    pair: [
      {
        overline: "THE CONVERSATION",
        title: "When work authorization comes up",
        body: "How and when to talk about it with employers. Watch this, then confirm the latest with ISSS.",
        cta: "Watch the conversation",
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
