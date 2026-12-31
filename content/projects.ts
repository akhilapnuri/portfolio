// Your projects. To add one, copy the block below and edit it.

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string; // file in /public
  imageAlt: string;
  tags: string[]; // technologies used
  award?: { event: string; prize: string };
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "recall",
    title: "Recall",
    description:
      "An iOS app that helps people with dementia recognize loved ones through the camera, recall past conversations, and practice memory through games.",
    image: "/images/projects/recall.png",
    imageAlt: "Recall app screens: home, caregiver setup, members list, and face recognition",
    tags: ["Swift", "SwiftUI", "Python", "Flask", "InsightFace", "Ollama"],
    award: { event: "Bitcamp 2026", prize: "Most Philanthropic Hack · Bloomberg" },
    links: [
      { label: "devpost", href: "https://devpost.com/software/recall-1wr8y9" },
      { label: "github", href: "https://github.com/akhilapnuri/RecallMobileApp" },
    ],
  },
];
