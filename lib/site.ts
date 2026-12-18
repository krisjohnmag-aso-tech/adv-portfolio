// Everything personal lives here. Edit these values and the whole site updates.
export const site = {
  name: "Kris John A. Mag-aso",
  // Short form used in the header.
  shortName: "KJ",
  role: "BS Information Technology student",
  displayName: ["Kris John A.", "Mag-aso"] as const, // second part is shown in the accent colour
  course: "BS Information Technology",
  year: "3rd year",
  intro:
    "Hi, I'm Kris John, a third-year Information Technology student at Holy Cross of Davao College. This is where I share the projects I've built and what I'm learning.",
  email: "krisjohn.mag-aso@hcdc.edu.ph",
  socials: [
    { label: "GitHub", href: "https://github.com/krisjohnmag-aso-tech" },
    { label: "Email", href: "mailto:krisjohn.mag-aso@hcdc.edu.ph" },
  ],
  about: [
    "I'm a third-year BS Information Technology student in the College of Engineering and Technology at Holy Cross of Davao College.",
    "I like building systems end to end: designing the database first, then the interface people actually touch. So far that has meant a pharmacy system with online ordering and role-based staff tools, a library management system, and a Dota 2 assistant that mixes a small machine-learning model with live game data.",
    "I work across web stacks (Next.js and TypeScript, PHP and MySQL, Python and Flask) and I'm most interested in problems where clean data design makes the software simpler.",
  ],
  education: [
    {
      period: "3rd year",
      title: "BS Information Technology",
      place: "College of Engineering and Technology, Holy Cross of Davao College",
    },
  ],
};
