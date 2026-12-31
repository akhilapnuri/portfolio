// Your experience, newest first. To add a role, copy one block and edit it.

export type Experience = {
  id: string;
  label: string; // short name shown on the timeline
  role: string;
  org: string;
  team?: string; // client, lab, or team name
  start: string;
  end: string;
  bullets: string[];
  project?: string; // id of the matching project card ("view project" links to it)
};

export const experience: Experience[] = [
  {
    id: "clip-lab",
    label: "UMD CLIP Lab",
    role: "Undergraduate Student Researcher",
    org: "University of Maryland",
    team: "Computational Linguistics and Information Processing (CLIP) Lab",
    start: "Oct 2026",
    end: "Present",
    bullets: [
      "Researching AI safety in retrieval-augmented generation (RAG) and interpretability at UMD's Computational Linguistics and Information Processing (CLIP) Lab.",
    ],
    project: "clip-lab",
  },
  {
    id: "h4i-makerspace",
    label: "Rockville Makerspace",
    role: "Software Engineer",
    org: "Hack4Impact-UMD",
    team: "Client: Rockville Makerspace",
    start: "Sep 2026",
    end: "Present",
    bullets: [
      "Building a member check-in app for Rockville Makerspace with React, TypeScript, tRPC, and Firebase.",
      "Also on Hack4Impact's PR&O team as Social Media Manager and Designer.",
    ],
    project: "makerspace",
  },
  {
    id: "sherecs",
    label: "SheRecs",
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
    project: "sherecs",
  },
  {
    id: "h4i-kfk",
    label: "Kisses for Kyle",
    role: "Software Engineer",
    org: "Hack4Impact-UMD",
    team: "Client: Kisses for Kyle Foundation",
    start: "Feb 2026",
    end: "Aug 2026",
    bullets: [
      "Built a donor checkout flow with React, TypeScript, and Firebase Auth, so only verified donors can claim gifts for 600 families.",
      "Fixed an N+1 query problem with batched Firestore queries, cutting database round trips by about 90%.",
      "Secured server functions with token validation and access checks, and built staff dashboards to track gift status across all families.",
    ],
    project: "kisses-for-kyle",
  },
  {
    id: "smith",
    label: "Smith School",
    role: "Software Engineer",
    org: "UMD Robert H. Smith School of Business",
    team: "Financial Wellness Center",
    start: "Sep 2025",
    end: "May 2026",
    bullets: [
      "Built a Monte Carlo net-worth simulator in Flask, NumPy, and pandas for UMD's Financial Wellness Center, projecting 10–60 year outcomes across 470+ careers and 51 states.",
      "Designed 15 REST endpoints across 7 Flask blueprints with SQLAlchemy and Alembic, powering daily finance quizzes, leaderboards, course recommendations, and prerequisite planning.",
      "Automated a daily BeautifulSoup scraper with stable UUID deduplication to sync Smith School events into the app, replacing manual event entry.",
    ],
    project: "umdollar",
  },
  {
    id: "ucsb",
    label: "UC Santa Barbara",
    role: "Student Researcher",
    org: "UC Santa Barbara",
    team: "Media Neuroscience Lab",
    start: "Jun 2024",
    end: "Nov 2024",
    bullets: [
      "Worked with 3 PhD students to build NLP pipelines that classify ideological slant and framing bias in news coverage of political events.",
      "Implemented BERTopic and LDA topic modeling to find emerging themes, and measured topic alignment across sources with cosine similarity.",
      "Developed RoBERTa-based sentiment analysis over 20,000+ word documents, using a chunking strategy to work around BERT's token limit.",
      "Built a TF-IDF vectorization pipeline to quantify topic overlap between sources.",
      "Presented the research to 1,500+ attendees at the Southern California Conference for Undergraduate Research.",
    ],
    project: "media-bias",
  },
];
