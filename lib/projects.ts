export interface Project {
  slug: string;
  title: string;
  year: string;
  /** Link to the source code on GitHub. */
  repo?: string;
  /** Marks placeholder projects with a visible "Sample" tag. Delete the line when the project is real. */
  sample?: boolean;
  role: string;
  tagline: string;
  summary: string;
  stack: string[];
  /** Two colours that tint the generated cover art. */
  colors: [string, string];
  challenge: string;
  approach: string;
  result: string;
  metrics: { label: string; value: string }[];
  /** Optional screenshots in /public, shown on the case-study page. */
  screenshots?: { src: string; width: number; height: number; alt: string; caption: string }[];
}

// The order here is the order on the site.
export const projects: Project[] = [
  {
    slug: "301-east-drugstore",
    title: "301 EAST Drugstore",
    year: "2026",
    repo: "https://github.com/krisjohnmag-aso-tech/ADVFinalPROJECTT",
    role: "Full-stack developer",
    tagline: "An online pharmacy system with a storefront and role-based pharmacy tools.",
    summary: "PharmaLink connects a customer storefront to the internal work of a drugstore: stock, sales, prescriptions and audit trails.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Firebase Auth", "SQLite", "MariaDB"],
    colors: ["#0f9d8a", "#7ee0c3"],
    challenge: "A drugstore that runs on paper records and spreadsheets ends up with conflicting stock counts, slow replies to prescription questions and no record of who changed what. Expired stock must never be sold.",
    approach: "I designed a normalised relational schema first, covering users, customers, products, inventory batches, sales, sale items, prescription requests and messages, and audit logs. Sales and stock deduction run inside one database transaction. Customers sign in with Firebase, while administrators, pharmacists and cashiers each get their own login and screens.",
    result: "A working storefront with catalog, search, cart and checkout, plus an admin console, a pharmacist desk and a cashier register. It handles low-stock and near-expiry alerts, receipts, sales reports and prescription conversations with image upload. Payments are recorded as cash or GCash only; no real payment provider is connected.",
    metrics: [
      { label: "Database tables", value: "9" },
      { label: "User roles", value: "4" },
      { label: "App pages", value: "50" },
    ],
    screenshots: [
      {
        src: "/projects/301-east-storefront.png",
        width: 1918,
        height: 953,
        alt: "301 East Drugstore storefront home page: a search bar, account and cart links, category menu (OTC, Wellness, Prescription, First Aid, Personal Care, Baby Care, Replies), a green hero banner reading Improving Health With the Best Medicine with Shop Now and Top Products buttons, a row of shipping and payment guarantees, and banners for personal care, wellness and baby care products.",
        caption: "The 301 East Drugstore storefront home page.",
      },
    ],
  },
  {
    slug: "olms",
    title: "OLMS",
    year: "2026",
    repo: "https://github.com/krisjohnmag-aso-tech/olms",
    role: "Full-stack developer",
    tagline: "An online library management system for members and librarians.",
    summary: "Members browse and request books while librarians manage the catalogue, borrowing and activity logs.",
    stack: ["PHP", "MySQL", "JavaScript", "Tailwind CSS"],
    colors: ["#1e2738", "#c9a15a"],
    challenge: "Library records involve many linked things at once: books with several authors, publishers, categories, members, loans and requests. They need to stay consistent, and members and librarians must only see what their role allows.",
    approach: "I modelled the data in 11 tables, including a join table for books and authors, and built a PHP API with session handling and role checks. The front end is plain JavaScript with Tailwind. Login attempts and key actions are written to log tables.",
    result: "Members and librarians each get their own interface. Members can browse and request books, and librarians manage the catalogue and borrowing records.",
    metrics: [
      { label: "Database tables", value: "11" },
      { label: "User roles", value: "2" },
      { label: "Backend", value: "PHP API" },
    ],
    screenshots: [
      {
        src: "/projects/olms-dashboard.png",
        width: 1910,
        height: 819,
        alt: "OLMS librarian dashboard named Folio, in a light cream theme: a side menu (Overview, Circulation, Member Requests, Book Catalog, Members, Directory and Staff), a welcome message, four counts (10 copies on shelf, 1 active loan, 1 overdue, 3 members), a Needs attention list with one overdue loan and a Recent loans list.",
        caption: "The OLMS librarian desk, showing today's overview.",
      },
    ],
  },
  {
    slug: "pickwise",
    title: "PickWise",
    year: "2026",
    repo: "https://github.com/krisjohnmag-aso-tech/pickwise",
    role: "Developer",
    tagline: "A Dota 2 strategy assistant that answers questions in plain language.",
    summary: "Ask about hero counters, item builds or general strategy and get an answer backed by live data.",
    stack: ["Python", "Flask", "scikit-learn", "NLTK", "OpenDota API"],
    colors: ["#b3261e", "#f2a33a"],
    challenge: "Dota 2 players ask the same kinds of questions in many different words, and the right answer depends on current hero and item data that changes with every patch.",
    approach: "A scikit-learn classifier works out what the player is asking, with rule-based triggers as a fallback. The answer is then built from live OpenDota data. If the model file is missing or OpenDota is down, the assistant still replies, with a clear message instead of an error.",
    result: "A chat assistant with a JSON API, deployable to Vercel. It returns the answer, the detected intent and a confidence score for each question.",
    metrics: [
      { label: "Training examples", value: "9.8k" },
      { label: "Intent classes", value: "6" },
      { label: "Data source", value: "Live" },
    ],
    screenshots: [
      {
        src: "/projects/pickwise-chat.png",
        width: 1919,
        height: 948,
        alt: "PickWise Tactical Coach chat screen in a dark theme with a conversation sidebar and a New chat button, four suggested questions along the top (Who counters Anti-Mage, Best items for PA, How to beat Sniper, What does BKB do) and a message box at the bottom.",
        caption: "The PickWise chat screen, with suggested questions and a message box.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Neighbours in the list, wrapping nowhere: first has no previous, last has no next. */
export function getNeighbours(slug: string): { prev: Project | null; next: Project | null } {
  const index = projects.findIndex((project) => project.slug === slug);
  return { prev: projects[index - 1] ?? null, next: projects[index + 1] ?? null };
}

