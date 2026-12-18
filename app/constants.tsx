export type Beat = {
  kicker: string;
  body: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  beats: Beat[];
  stack: string[];
  href?: string;
  featured?: boolean;
};

export const EMAIL = "jerod.a.hollen@gmail.com";
export const PHONE_DISPLAY = "(360) 477-1854";
export const PHONE_HREF = "tel:+13604771854";
export const RESUME_HREF = "/Jerod_Hollen_Master_Solutions_Resume.pdf";

export const LINKS = {
  email: `mailto:${EMAIL}`,
  phone: PHONE_HREF,
  linkedin: "https://www.linkedin.com/in/jerod-hollen/",
  github: "https://github.com/jhollen",
  portfolio: "https://jerodhollen.com",
  freelance: "https://halfdollarhollen.com",
  resume: RESUME_HREF,
} as const;

export const STACK = [
  "Ruby on Rails",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "PostgreSQL",
  "Python & Playwright",
  "Auth0 / OIDC",
  "REST APIs",
  "Docker",
  "Heroku CI/CD",
  "RSpec & Cuprite",
] as const;

export const PROJECTS: Project[] = [
  {
    id: "HALF_DOLLAR",
    index: "01",
    title: "Half Dollar Hollen",
    category: "Independent practice",
    featured: true,
    href: LINKS.freelance,
    summary:
      "A client-facing practice for local owners. Discovery first, a price with edges, a working demo before anyone commits, and a voice widget when the phone is part of the job.",
    beats: [
      {
        kicker: "The friction",
        body: "A local owner can tell you the site feels wrong and still have nothing solid to decide on. No edges to the work, no number they can hold, and no proof the next version will behave once it is on their counter instead of in a proposal.",
      },
      {
        kicker: "The build",
        body: "Half Dollar Hollen runs the engagement in that order. A discovery teardown with the owner. A fixed-scope quote. A working demo, locally, on their own material, before there is a commitment. When the phone is part of the job, a Retell AI voice receptionist is integrated as a widget. The sites themselves are hand-built in Next.js and TypeScript.",
      },
      {
        kicker: "The trade-off",
        body: "The demo is time spent before there is a yes. That is deliberate. Fixed scope is a fence: a new idea is a new quote, not a quiet expansion. The widget answers the phone. It does not pretend to run the business.",
      },
      {
        kicker: "The handoff",
        body: "The owner has watched the thing run, knows the price, and keeps the decision. Code, scope, and the widget are on the table at the same time. The practice lives at halfdollarhollen.com.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Retell AI"],
  },
  {
    id: "SCORM_PIPELINE",
    index: "02",
    title: "CCSK publishing pipeline",
    category: "Automation",
    summary:
      "Updating the CCSK course was an eight-hour manual publish shared by engineering and training. It became a twenty-minute run.",
    beats: [
      {
        kicker: "The friction",
        body: "A SCORM packet for the CCSK course did not move itself. One update was about eight hours of hand work, and it took both engineering and the training team. Every course change spent a full day of two groups.",
      },
      {
        kicker: "The build",
        body: "A Python worker, with Playwright on the steps that had no clean hook, took the LEAi export through the Google Drive API and published it with the Skilljar API. GitHub Actions runs that same sequence: LEAi, the worker, Skilljar.",
      },
      {
        kicker: "The trade-off",
        body: "Playwright meets the training team inside LEAi and Skilljar, which is where they already worked. A purpose-built publish API would have been a cleaner diagram and a worse week for them. Browser automation is the more brittle choice. That was the cost of not asking them to switch tools.",
      },
      {
        kicker: "The handoff",
        body: "A full day of LEAi-to-Skilljar publishing came down to about twenty minutes. Roughly 160 hours of manual work a quarter went back to the people who had been spending it.",
      },
    ],
    stack: ["Python", "Playwright", "Skilljar API", "Google Drive API", "GitHub Actions"],
  },
  {
    id: "DYNAMIC_CONTRIBUTOR",
    index: "03",
    title: "Contributor model",
    category: "Self-serve",
    summary:
      "A new course author used to mean a developer and an HTML edit. Then it meant a form a product person could finish alone.",
    beats: [
      {
        kicker: "The friction",
        body: "Adding a course author meant engineering edited HTML, page by page, before that person existed on the site. Product waited on a code change for what was really a name, a bio, and a headshot.",
      },
      {
        kicker: "The build",
        body: "A Contributor model in Rails, stored in PostgreSQL and related to the resources that person owned. Rails Admin, with Blaze on the interface, gave a non-technical admin one screen. The public pages read the record instead of a block someone had typed by hand.",
      },
      {
        kicker: "The trade-off",
        body: "Rails Admin is a staff tool, not a public CMS with a second product surface. On a small team that was the point. One model, one screen we already knew how to keep alive. A bespoke publishing app would have been another thing to maintain.",
      },
      {
        kicker: "The handoff",
        body: "Time to publish a contributor went from about two days to about five minutes. Engineering left the ticket.",
      },
    ],
    stack: ["Ruby on Rails", "PostgreSQL", "Rails Admin", "Blaze UI"],
  },
  {
    id: "CSA_TRAINING",
    index: "04",
    title: "CCSK & CCZT courseware",
    category: "Edtech",
    summary:
      "All twelve modules of CCSK v5, and modules 3–7 of CCZT, made where the training team and engineering actually overlap.",
    beats: [
      {
        kicker: "The friction",
        body: "CCSK v5 and CCZT needed a large set of audio and video. The budget was not going to become a studio, and the calendar was not going to become generous.",
      },
      {
        kicker: "The build",
        body: "I sat in both teams. Lessons moved through LEAi and Canva, narration through WellSaid Labs, video through the Vimeo API, with Ruby on Rails in the stack under the operation.",
      },
      {
        kicker: "The trade-off",
        body: "AI voice and a light visual kit are how that volume got made without a production department. The risk is a course that feels stapled together. The path had to be the same every module, or twelve lessons would show twelve seams.",
      },
      {
        kicker: "The handoff",
        body: "All 12 modules of CCSK v5, and modules 3 through 7 of CCZT, delivered with training and engineering still in the same conversation.",
      },
    ],
    stack: ["Ruby on Rails", "WellSaid Labs", "Vimeo API", "Canva", "LEAi"],
  },
  {
    id: "OFF_GRID_MED",
    index: "05",
    title: "Off-grid medical reference",
    category: "Field software",
    summary:
      "Drug guidelines for people who will not have a signal, an app store, or a second chance to download.",
    beats: [
      {
        kicker: "The friction",
        body: "Stakeholders needed critical drug guidelines in active conflict zones. No internet, no app store, and censorship in the way of an ordinary release. Anything that had to phone home had already failed the brief.",
      },
      {
        kicker: "The build",
        body: "A native Android app in Java. The reference moved on encrypted flash drives, then device to device over a peer-to-peer share, so a unit could pass it along without finding a network. Built with a cohort during the computer science program at Western Washington University.",
      },
      {
        kicker: "The trade-off",
        body: "Drives and peer sharing are slow on purpose. There is no silent update from a cloud, because a cloud is what these users do not have. Offline is the design, not a fallback.",
      },
      {
        kicker: "The handoff",
        body: "The guidelines live on the device. Another device can take a copy. The network is not in the path.",
      },
    ],
    stack: ["Android", "Java", "Peer-to-peer", "Encrypted distribution"],
  },
  {
    id: "BOGARDT_PLATFORM",
    index: "06",
    title: "Bogardt",
    category: "Web platform",
    summary:
      "A public home for a California reggae band, and a private room for the members who keep the dates honest.",
    beats: [
      {
        kicker: "The friction",
        body: "Shows, music, and press were scattered. Members needed a secure place to keep the calendar and the media current, and they already lived in G-Suite.",
      },
      {
        kicker: "The build",
        body: "Next.js and React Server Components, Tailwind on the surface, deployed on Vercel, with the domain on Google Domains. The public site holds the shows, the music, and the press. A member admin covers the calendar and the library. G-Suite handles access.",
      },
      {
        kicker: "The trade-off",
        body: "The admin only does what a band actually updates. It is not a general CMS. Less flexible, fewer ways for a Tuesday-night edit to wander, and the public site stays a straightforward Vercel deploy.",
      },
      {
        kicker: "The handoff",
        body: "One site a person can open on a phone. One login for the members who maintain it.",
      },
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel", "G-Suite"],
  },
];

export const FEATURED = PROJECTS.find((project) => project.featured)!;
export const SHELF = PROJECTS.filter((project) => !project.featured);
