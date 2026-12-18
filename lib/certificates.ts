export interface Certificate {
  slug: string;
  title: string;
  /** Who issued it. */
  issuer: string;
  /** Short date for lists, e.g. "Nov 27, 2026". */
  date: string;
  /** Where it was awarded. */
  place: string;
  /** One or two lines on what it was for. */
  description: string;
  /** Image in /public, with its real pixel size so the page does not jump while loading. */
  image: { src: string; width: number; height: number; alt: string };
  /** Organisations visited during the tour, as printed on the certificate. */
  visited?: string[];
}

export const certificates: Certificate[] = [
  {
    slug: "educational-tour-cebu-2026",
    title: "Certificate of Completion: Educational Tour in Cebu",
    issuer: "World of Adventures Travel and Tours",
    date: "Nov 27, 2026",
    place: "Cebu City, Philippines",
    description:
      "Awarded for active participation and attendance in the three-day educational tour of Cebu, November 25 to 27, 2026, which included visits to six technology and science organisations.",
    image: {
      src: "/certificates/educational-tour-cebu-2026.png",
      width: 1152,
      height: 864,
      alt: "Certificate of Completion from World of Adventures Travel and Tours, awarded to Kris John A. Mag-aso for the Educational Tour in Cebu on November 25 to 27, 2026, signed by the visited companies, the DOT accredited tour guide and the tour operations manager.",
    },
    visited: [
      "Mata Technologies, Inc.",
      "Rivan IT Cebu",
      "PAGASA Visayas Planetarium",
      "Cubeworks Technology Consulting and Solutions, Inc.",
      "Sansan Global Development Center, Inc.",
      "Mariosoft Solutions, Inc.",
    ],
  },
];
