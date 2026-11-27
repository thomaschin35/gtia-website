// Photos live in public/assets/images/about/committees/. Keep new ones about
// 1400px wide and without location data. `imageFocus` sets which part of the
// photo stays in view when it is cropped. `tint` shows while a photo loads;
// the colour values are in src/styles/tailwind.css.
export const committees = [
  {
    id: "external",
    title: "External Affairs",
    tint: "var(--color-tint-external)",
    image: "/assets/images/about/committees/external.jpg",
    imageFocus: "34% 40%",
    description:
      "External Affairs organizes cultural events to increase GTIA's on-campus presence and to increase the visibility of diversity on campus.",
  },
  {
    id: "internal",
    title: "Internal Affairs",
    tint: "var(--color-tint-internal)",
    image: "/assets/images/about/committees/internal.jpg",
    imageFocus: "center 58%",
    description:
      "Internal oversees Ambassador membership, recruitment, general meetings, retreats, team dinners, and other social events to strengthen the GTIA community.",
  },
  {
    id: "finance",
    title: "Finance",
    tint: "var(--color-tint-finance)",
    image: "/assets/images/about/committees/finance.jpg",
    imageFocus: "center 42%",
    description:
      "Finance is in charge of securing funds for GTIA, maintaining records of all revenue and expenditure, and working with other committees to fund their events.",
  },
  {
    id: "marketing",
    title: "Marketing",
    tint: "var(--color-tint-marketing)",
    image: "/assets/images/about/committees/marketing.jpg",
    imageFocus: "center 44%",
    description:
      "Marketing produces all promotional materials and merchandising for GTIA. The committee also leverages its social media presence to spread intercultural awareness.",
  },
  {
    id: "outreach",
    title: "Outreach",
    tint: "var(--color-tint-outreach)",
    image: "/assets/images/about/committees/outreach.jpg",
    imageFocus: "center 40%",
    description:
      "Outreach manages campaigns to promote Georgia Tech on an international level and organizes efforts to reach out to prospective and admitted students from around the world.",
  },
];
