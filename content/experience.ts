// Your experience, as tabs. Each tab can hold one or more roles.
// To add a role, copy a block inside `roles` and edit it.
// Roles next to each other with the same `role` and `org` share one title,
// and each shows its `team` as a subheading.

export type Role = {
  role: string;
  org: string;
  team?: string; // client, lab, or team name
  start: string;
  end: string;
  bullets: string[];
  projectUrl?: string; // where "view project" goes (opens in a new tab); leave out to hide it
};

export type ExperienceTab = {
  id: string;
  label: string; // name on the tab
  roles: Role[];
  // Optional extra text + link shown under the roles (used by "personal projects")
  blurb?: string;
  link?: { label: string; href: string };
};

export const experience: ExperienceTab[] = [
  {
    id: "sherecs",
    label: "SheRecs",
    roles: [
      {
        role: "Founding Engineer Intern",
        org: "SheRecs",
        team: "Early-stage startup · Seattle, WA",
        start: "Jun 2026",
        end: "Aug 2026",
        bullets: [
          "Built a personalized recommender using pgvector, MiniLM embeddings, and cosine-similarity KNN search to raise engagement with suggested recommendations.",
          "Co-built AI search using Claude Haiku query expansion with Redis caching and daily quotas, reducing zero-result searches while keeping API costs low.",
          "Co-built a friends-first social network with Next.js and PostgreSQL, adding rate limiting across 65 endpoints and launching to 402 beta users.",
        ],
        projectUrl: "https://www.sherecs.com/home",
      },
    ],
  },
  {
    id: "hack4impact",
    label: "Hack4Impact",
    roles: [
      {
        role: "Software Engineer",
        org: "Hack4Impact-UMD",
        team: "Rockville Makerspace",
        start: "Sep 2026",
        end: "Present",
        bullets: [
          "Building a member check-in app for Rockville Makerspace with React, TypeScript, tRPC, and Firebase.",
          "Also on Hack4Impact's PR&O team as Social Media Manager and Designer.",
        ],
        projectUrl: "https://github.com/Hack4Impact-UMD/rockville-makerspace",
      },
      {
        role: "Software Engineer",
        org: "Hack4Impact-UMD",
        team: "Kisses for Kyle Foundation",
        start: "Feb 2026",
        end: "Aug 2026",
        bullets: [
          "Built a donor checkout flow with React, TypeScript, and Firebase Auth, so only verified donors can claim gifts for 600 families.",
          "Fixed an N+1 query problem with batched Firestore queries, cutting database round trips by about 90%.",
          "Secured server functions with token validation and access checks, and built staff dashboards to track gift status across all families.",
        ],
        projectUrl: "https://github.com/Hack4Impact-UMD/kfk-gift-registry",
      },
    ],
  },
  {
    id: "research",
    label: "Research",
    roles: [
      {
        role: "Undergraduate Student Researcher",
        org: "UMD CLIP Lab",
        team: "Computational Linguistics and Information Processing (CLIP) Lab, University of Maryland",
        start: "Oct 2026",
        end: "Present",
        bullets: [
          "Researching AI safety in retrieval-augmented generation (RAG) and interpretability.",
        ],
      },
      {
        role: "Student Researcher",
        org: "UC Santa Barbara",
        team: "Media Neuroscience Lab",
        start: "Jun 2024",
        end: "Nov 2024",
        bullets: [
          "Built NLP pipelines with 3 PhD students to detect ideological slant and framing bias in political news.",
          "Used BERTopic, LDA, and RoBERTa sentiment analysis to compare topics and tone across sources.",
          "Presented to 1,500+ attendees at the Southern California Conference for Undergraduate Research.",
        ],
      },
    ],
  },
  {
    id: "personal",
    label: "Personal Projects",
    roles: [],
    blurb: "Things I've built, with write-ups on how I built them and what I learned.",
    link: { label: "see all projects", href: "#projects" },
  },
];
