/** One day of the trip. Journals are grouped under these on /journal. */
export interface Day {
  number: number;
  weekday: string;
  /** e.g. "November 25". */
  date: string;
  /** Optional line under the weekday, e.g. where the group met. */
  note?: string;
}

export const days: Day[] = [
  {
    number: 1,
    weekday: "Wednesday",
    date: "November 25",
    note: "Met at Davao Airport before the flight to Cebu, then the first company visit at 9:00 AM.",
  },
  { number: 2, weekday: "Thursday", date: "November 26" },
  { number: 3, weekday: "Friday", date: "November 27" },
];

export interface Journal {
  slug: string;
  /** Which day of the trip this belongs to (matches `days`). */
  dayNumber: number;
  /** True while the journal is not written yet: the card shows "coming soon" and does not open. */
  draft?: boolean;
  /** Position in the series, e.g. "1/7". */
  journey: string;
  /** Day of the visit, e.g. "Day 1". */
  day: string;
  /** Human-readable date, e.g. "Wednesday, November 25, 2026". */
  date: string;
  /** Short date for cards, e.g. "Nov 25". */
  shortDate: string;
  time: string;
  /** Company or place visited. */
  company: string;
  /** Street / city of the company. */
  location: string;
  /** Kind of visit, e.g. "Industry visit". */
  kind: string;
  /** One line shown on the book cover and as the card teaser. */
  summary: string;
  /** "What we learned": short, scannable takeaways. */
  learned: string[];
  /** Optional heading for the `learned` list, e.g. "Highlights" for a non-work stop. Default: "What we learned". */
  learnedTitle?: string;
  /** Paraphrased journal text, one string per paragraph ("In my words"). */
  entry: string[];
  /** Tools and technologies mentioned in the entry. */
  tags?: string[];
  /** Optional label above the tags. Default: "Topics and tools". */
  tagsTitle?: string;
  /** Extra facts about the day, shown under "Visit details". */
  details?: { label: string; value: string }[];
  /** Optional photo in /public, with a description for screen readers. */
  photo?: {
    src: string;
    alt: string;
    caption?: string;
    /** CSS object-position for cropping to 4:3, e.g. "50% 40%". Default is the centre. */
    position?: string;
  };
}

/**
 * A visit that has not been written up yet. To finish it, replace the call with a full
 * entry (see Mata Technologies below): add `summary`, `learned`, `entry`, `photo`, etc.
 * and remove `draft`.
 */
export function comingSoon(o: {
  slug: string;
  dayNumber: number;
  journey: string;
  company?: string;
  time?: string;
  location?: string;
}): Journal {
  const d = days.find((x) => x.number === o.dayNumber)!;
  return {
    slug: o.slug,
    dayNumber: o.dayNumber,
    draft: true,
    journey: o.journey,
    day: `Day ${d.number}`,
    date: `${d.weekday}, ${d.date}, 2026`,
    shortDate: d.date.replace("November", "Nov"),
    time: o.time ?? "",
    company: o.company ?? "Company to be added",
    location: o.location ?? "",
    kind: "Industry visit",
    summary: "",
    learned: [],
    entry: [],
  };
}

// Oldest first, so the journey reads in order: Day 1 has 2 journeys, Day 2 has 3, Day 3 has 2.
export const journals: Journal[] = [
  {
    slug: "mata-technologies-inc",
    dayNumber: 1,
    journey: "1/7",
    day: "Day 1",
    date: "Wednesday, November 25, 2026",
    shortDate: "Nov 25",
    time: "9:00 AM",
    company: "Mata Technologies Inc.",
    location: "General Maxilom Ave., Cebu City",
    kind: "Industry visit",
    summary: "Interactive 3D virtual tours, maps and custom web builds.",
    learned: [
      "Mata Technologies specialises in interactive 3D virtual tours and maps, including its Virtual Maps and Virtual Tours Philippines products.",
      "Alongside the 3D work, the company builds custom websites and online stores for clients around the world.",
      "The team delivers these web-based solutions with Shopify, Webflow, React, Python and .NET.",
    ],
    entry: [
      "During the company presentation, I found out that Mata Technologies Inc. specialises in interactive 3D virtual tours and maps, including its Virtual Maps and Virtual Tours Philippines products. Alongside these, the company builds custom websites and online stores for clients around the world.",
      "To deliver these visual, web-based solutions, the team works with Shopify, Webflow, React, Python and .NET.",
    ],
    tags: ["3D virtual tours", "Virtual maps", "Custom websites", "E-commerce", "Shopify", "Webflow", "React", "Python", ".NET"],
    details: [
      { label: "Day", value: "Day 1 · Wednesday" },
      { label: "Date", value: "November 25, 2026" },
      { label: "Time", value: "9:00 AM" },
      { label: "Place", value: "General Maxilom Ave., Cebu City" },
      { label: "Visit", value: "Industry visit · company presentation" },
      { label: "Before", value: "Met at Davao Airport, then flew to Cebu" },
    ],
    photo: {
      src: "/journal/mata-technologies.png",
      alt: "Group photo of the class with the hosts inside the Mata Technologies office, under signs reading Tools and Incubator.",
      caption: "The class with our hosts at the Mata Technologies office.",
    },
  },
  {
    slug: "mariosoft-solutions-inc",
    dayNumber: 1,
    journey: "2/7",
    day: "Day 1",
    date: "Wednesday, November 25, 2026",
    shortDate: "Nov 25",
    time: "2:00 PM",
    company: "Mariosoft Solutions, Inc.",
    location: "S. Osmeña Street, Lapu-Lapu City",
    kind: "Industry visit",
    summary: "Simple, affordable business software: POS, payroll and accounting.",
    learned: [
      "Mariosoft Solutions was founded by Mario D. Silvano.",
      "The company builds simple, affordable business software, such as POS, payroll and accounting systems, so entrepreneurs can run their operations smoothly.",
      "Its systems are built with C#, SQL Server, PHP, Laravel and Angular, and come with dedicated technical support.",
    ],
    entry: [
      "In the presentation, I learned that Mariosoft Solutions, founded by Mario D. Silvano, creates easy-to-use and budget-friendly software for small businesses. Its products include point-of-sale, payroll and accounting systems that help entrepreneurs keep their daily operations running smoothly.",
      "The team builds these systems with C#, SQL Server, PHP, Laravel and Angular, and backs them with dedicated technical support for its clients.",
    ],
    tags: ["POS", "Payroll", "Accounting", "Business software", "C#", "SQL Server", "PHP", "Laravel", "Angular"],
    details: [
      { label: "Day", value: "Day 1 · Wednesday" },
      { label: "Date", value: "November 25, 2026" },
      { label: "Time", value: "2:00 PM" },
      { label: "Place", value: "S. Osmeña Street, Lapu-Lapu City" },
      { label: "Visit", value: "Industry visit · company presentation" },
      { label: "Founder", value: "Mario D. Silvano" },
    ],
    photo: {
      src: "/journal/mariosoft-solutions.jpg",
      alt: "Group photo of the class and the Mariosoft team in a blue steel-framed hall, with a screen reading Closing Remarks behind them.",
      caption: "The class with the Mariosoft team after the closing remarks.",
    },
  },
  {
    slug: "cubeworks-technology-consulting-and-solutions-inc",
    dayNumber: 2,
    journey: "3/7",
    day: "Day 2",
    date: "Thursday, November 26, 2026",
    shortDate: "Nov 26",
    time: "9:00 AM",
    company: "Cubeworks Technology Consulting and Solutions, Inc.",
    location: "Cebu",
    kind: "Seminar",
    summary: "Industrial IoT and AI that link machines, sensors and software.",
    learned: [
      "Cubeworks is an independent, Cebu-based tech company that has operated since 2013. It started with simple document digitization and grew into building Industrial Internet of Things (IIoT) and AI solutions for Philippine industries.",
      "The biggest takeaway was IT-OT convergence: connecting software and data analytics (IT) with physical machines and sensors (OT), so industries can monitor and control operations from one screen.",
      "CubeIoT collects machine data using protocols such as Modbus and MQTT, SynTag shows it in real-time dashboards, and CubeEAM handles predictive maintenance.",
      "The company also makes specialised tools, such as AquaNet AI for water districts.",
    ],
    entry: [
      "Sitting in on Cubeworks' seminar, we learned how this independent, Cebu-based company, active since 2013, grew from digitizing documents into building real Industrial IoT and AI systems for Philippine industries.",
      "The idea that stuck with me most is IT-OT convergence. It joins software and data analytics with the physical machines and sensors on the floor, so a team can watch and control everything from a single screen.",
      "Their ecosystem shows it in practice: CubeIoT gathers the machine data, SynTag turns it into live dashboards, CubeEAM predicts maintenance, and AquaNet AI serves water districts. It was inspiring to see a local, bootstrapped company tackle such big infrastructure problems here in the Philippines.",
    ],
    tags: ["IIoT", "AI", "IT-OT convergence", "Predictive maintenance", "CubeIoT", "SynTag", "CubeEAM", "AquaNet AI", "Modbus", "MQTT"],
    details: [
      { label: "Day", value: "Day 2 · Thursday" },
      { label: "Date", value: "November 26, 2026" },
      { label: "Time", value: "9:00 AM" },
      { label: "Place", value: "Cebu" },
      { label: "Visit", value: "Seminar presentation" },
      { label: "Company", value: "Independent, Cebu-based · since 2013" },
    ],
    photo: {
      src: "/journal/cubeworks.jpg",
      alt: "A Cubeworks speaker holding a microphone beside a live Andon tower light and production display, in front of a slide titled Manufacturing.",
      caption: "The Cubeworks speaker with a live Andon tower light and production display.",
      position: "50% 42%",
    },
  },
  {
    slug: "sansan-global-development-center-inc",
    dayNumber: 2,
    journey: "4/7",
    day: "Day 2",
    date: "Thursday, November 26, 2026",
    shortDate: "Nov 26",
    time: "2:00 PM",
    company: "Sansan Global Development Center, Inc.",
    location: "Philippines",
    kind: "Industry visit",
    summary: "Turning paper documents and business cards into digital data.",
    learned: [
      "Sansan Inc. is Japan's largest SaaS company. Founded in 2007, it is used by over 10,000 companies in 62 countries.",
      "Its \"analog-to-digital\" approach turns business cards, invoices and contracts into central digital data, using AI together with human verification.",
      "Sansan and Eight manage contacts and business cards, Bill One digitizes invoices with 99.9% accuracy, and Contract One handles contracts.",
      "Its Philippine arm, SGDC, grew to over 80 employees in two years and keeps an office-centric culture built on face-to-face teamwork.",
    ],
    entry: [
      "In Sansan's presentation, we learned how Japan's largest SaaS company, founded in 2007 and used by more than 10,000 companies in 62 countries, helps businesses move from paper-based routines to digital workflows.",
      "Its idea is to turn everyday business encounters and paper documents into central digital data. Sansan and Eight cover contacts and business cards, Bill One digitizes invoices, and Contract One manages contracts, with AI and human checking working together.",
      "What stood out most to us as students is the local presence: SGDC grew to over 80 people in just two years, and its office-centric culture values working face to face to drive global innovation.",
    ],
    tags: ["SaaS", "Analog-to-digital", "Contact management", "Invoice digitization", "Contracts", "AI", "Sansan", "Eight", "Bill One", "Contract One"],
    details: [
      { label: "Day", value: "Day 2 · Thursday" },
      { label: "Date", value: "November 26, 2026" },
      { label: "Time", value: "2:00 PM" },
      { label: "Place", value: "Philippines" },
      { label: "Visit", value: "Industry visit · company presentation" },
      { label: "Parent", value: "Sansan Inc., Japan · founded 2007" },
    ],
    photo: {
      src: "/journal/sansan.jpg",
      alt: "A Sansan presenter standing at a lectern beside a screen reading About Sansan, with students seated on sofas and the floor.",
      caption: "The Sansan presentation, with the class gathered around.",
    },
  },
  {
    slug: "anjo-world-theme-park",
    dayNumber: 2,
    journey: "5/7",
    day: "Day 2",
    date: "Thursday, November 26, 2026",
    shortDate: "Nov 26",
    time: "4:30 PM",
    company: "Anjo World Theme Park with Snow World",
    location: "Minglanilla, Cebu",
    kind: "Leisure stop",
    summary: "A break from lectures: thrill rides, Snow World and a sunset Ferris wheel.",
    learnedTitle: "Highlights",
    tagsTitle: "Rides and spots",
    learned: [
      "A much-needed break from lectures and academic stress, a chance to unwind and enjoy the moment together.",
      "The park is compact and easy to walk around, yet mixes thrill rides like The Pharaoh spinning coaster, Boomerang and Tower Drop with classics like the Golden Carousel and Bumper Boats.",
      "Snow World gave us a taste of freezing temperatures indoors.",
      "We capped the day with a sunset view from the 200-foot Anjo Eye Ferris wheel.",
    ],
    entry: [
      "Visiting Anjo World in Minglanilla, Cebu felt like a well-earned pause after days of lectures and school pressure. We could relax and simply enjoy the moment with our classmates.",
      "The park is small enough to explore on foot, but there is plenty to do, from The Pharaoh, Boomerang and Tower Drop to the gentler Golden Carousel and Bumper Boats. Stepping into the cold of Snow World and watching the sunset from the Anjo Eye made the day truly memorable.",
      "As a student, it reminded me to take a breather, step outside the classroom and make fun memories with friends.",
    ],
    tags: ["Theme park", "Snow World", "The Pharaoh", "Boomerang", "Tower Drop", "Golden Carousel", "Bumper Boats", "Anjo Eye (200 ft)"],
    details: [
      { label: "Day", value: "Day 2 · Thursday" },
      { label: "Date", value: "November 26, 2026" },
      { label: "Time", value: "4:30 PM" },
      { label: "Place", value: "Minglanilla, Cebu" },
      { label: "Visit", value: "Leisure · theme park" },
      { label: "Ended", value: "Sunset on the Anjo Eye Ferris wheel" },
    ],
    photo: {
      src: "/journal/anjo-world.jpg",
      alt: "The class posing in front of the colourful Anjo World entrance, with a tour bus parked on the right.",
      caption: "The class at the Anjo World entrance.",
    },
  },
  {
    slug: "rivan-it-cebu",
    dayNumber: 3,
    journey: "6/7",
    day: "Day 3",
    date: "Friday, November 27, 2026",
    shortDate: "Nov 27",
    time: "9:00 AM",
    company: "Rivan IT Cebu",
    location: "Gov. M. Cuenco Ave., Cebu City",
    kind: "Industry visit",
    summary: "Hands-on, lab-based IT training and industry certifications.",
    learned: [
      "Rivan IT shows how specialized, hands-on training bridges the gap between classroom theory and what the IT industry actually demands.",
      "Its bootcamps are lab-based rather than lecture-heavy. Students get dedicated time on enterprise hardware such as Cisco routers, switches, firewalls and servers, which simulates real production environments.",
      "Industry-recognized certifications, such as Cisco CCNA/CCNP, CompTIA A+/Network+/Security+ and ITIL, help students become job-ready right after graduation.",
    ],
    entry: [
      "Visiting Rivan IT Cebu on Gov. M. Cuenco Ave. gave us a clear picture of how specialized, hands-on training connects what we learn in class with what the IT industry really needs.",
      "Unlike a typical lecture, their bootcamps are built around practical lab work. Students get dedicated access to enterprise equipment like Cisco routers, switches, firewalls and servers, so they can practise in setups that mimic real production environments.",
      "For us as students, the biggest takeaway is how much industry-recognized certifications, such as Cisco CCNA/CCNP, CompTIA A+, Network+ and Security+, and ITIL, can help us become job-ready in networking, cybersecurity and IT infrastructure right after graduation.",
    ],
    tags: ["Hands-on training", "Bootcamps", "Networking", "Cybersecurity", "IT infrastructure", "Cisco", "CCNA / CCNP", "CompTIA", "ITIL"],
    details: [
      { label: "Day", value: "Day 3 · Friday" },
      { label: "Date", value: "November 27, 2026" },
      { label: "Time", value: "9:00 AM" },
      { label: "Place", value: "Gov. M. Cuenco Ave., Cebu City" },
      { label: "Visit", value: "Industry visit" },
      { label: "Focus", value: "Bootcamps and IT certifications" },
    ],
    photo: {
      src: "/journal/rivan-it.jpg",
      alt: "Students seated at lab workstations with Cisco networking equipment and cables, listening to a speaker on the right.",
      caption: "The class in the Rivan IT lab, surrounded by Cisco equipment.",
    },
  },
  {
    slug: "pagasa-visayas-planetarium",
    dayNumber: 3,
    journey: "7/7",
    day: "Day 3",
    date: "Friday, November 27, 2026",
    shortDate: "Nov 27",
    time: "2:00 PM",
    company: "PAGASA Visayas Planetarium",
    location: "Mactan Airport Road, Lapu-Lapu City",
    kind: "Educational visit",
    summary: "Astronomy and earth science brought closer to Visayas learners.",
    tagsTitle: "Topics",
    learned: [
      "The planetarium sits along Mactan Airport Road in Lapu-Lapu City and lets students experience astronomy and earth science up close.",
      "It is run by the DOST-PAGASA Visayas Regional Services Division, opened in March 2025 and seats about 90 people.",
      "Dome presentations and science outreach now reach Visayas learners directly, so astronomy is not limited to hubs in Luzon or Mindanao.",
      "Interactive visuals and lectures make space, weather and astronomy easier to grasp than textbook diagrams.",
    ],
    entry: [
      "Visiting the PAGASA Visayas Planetarium in Lapu-Lapu City was a really cool way for us students to experience astronomy and earth science up close.",
      "It is operated by the DOST-PAGASA Visayas Regional Services Division, opened in March 2025 and seats about 90 people. It brings dome shows and science outreach straight to Visayas learners, so they no longer depend on astronomy hubs in Luzon or Mindanao.",
      "It reminded us how public science agencies use interactive visuals and lectures to make space, weather and astronomy easier to understand than a textbook diagram can.",
    ],
    tags: ["Astronomy", "Earth science", "Weather", "Planetarium", "Dome presentations", "Science outreach", "DOST-PAGASA"],
    details: [
      { label: "Day", value: "Day 3 · Friday" },
      { label: "Date", value: "November 27, 2026" },
      { label: "Time", value: "2:00 PM" },
      { label: "Place", value: "Mactan Airport Road, Lapu-Lapu City" },
      { label: "Run by", value: "DOST-PAGASA Visayas Regional Services Division" },
      { label: "Opened", value: "March 2025 · seats about 90" },
    ],
    photo: {
      src: "/journal/pagasa-planetarium.jpg",
      alt: "The class in matching shirts gathered on the grass in front of a tall green and white tower under a clear blue sky, with a Holy Cross of Davao College banner across the top.",
      caption: "The class gathered in front of the tower.",
      position: "50% 0%",
    },
  },
];
