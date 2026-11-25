// Front tints match Paper postcard fronts; Finance uses a distinct unused clay tint.
// Colour values live in src/styles/tailwind.css.
export const committees = [
  {
    id: "external",
    frontLabel: "EXTERNAL",
    title: "External Affairs",
    tint: "var(--color-tint-external)",
    backImageSrc: "",
    description:
      "External Affairs organizes cultural events to increase GTIA's on-campus presence and to increase the visibility of diversity on campus.",
    imageSrc: "/assets/images/about/external-affairs.png",
    stampSrc: "/assets/images/about/external-affairs-stamp.PNG",
  },
  {
    id: "internal",
    frontLabel: "INTERNAL",
    title: "Internal Affairs",
    tint: "var(--color-tint-internal)",
    backImageSrc: "",
    description:
      "Internal oversees Ambassador membership, recruitment, general meetings, retreats, team dinners, and other social events to strengthen the GTIA community.",
    imageSrc: "", // photo needed, see IMAGES_NEEDED.md
  },
  {
    id: "finance",
    frontLabel: "FINANCE",
    title: "Finance",
    tint: "var(--color-tint-finance)",
    backImageSrc: "",
    description:
      "Finance is in charge of securing funds for GTIA, maintaining records of all revenue and expenditure, and working with other committees to fund their events.",
    imageSrc: "", // photo needed, see IMAGES_NEEDED.md
  },
  {
    id: "marketing",
    frontLabel: "MARKETING",
    title: "Marketing",
    tint: "var(--color-tint-marketing)",
    backImageSrc: "",
    description:
      "Marketing produces all promotional materials and merchandising for GTIA. The committee also leverages its social media presence to spread intercultural awareness.",
    imageSrc: "", // photo needed, see IMAGES_NEEDED.md
  },
  {
    id: "outreach",
    frontLabel: "OUTREACH",
    title: "Outreach",
    tint: "var(--color-tint-outreach)",
    backImageSrc: "",
    description:
      "Outreach manages campaigns to promote Georgia Tech on an international level and organizes efforts to reach out to prospective and admitted students from around the world.",
    imageSrc: "", // photo needed, see IMAGES_NEEDED.md
  },
];
