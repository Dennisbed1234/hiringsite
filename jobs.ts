export interface Job {
  slug: string;
  title: string;
  department: string;
  type: string; // e.g. "Full-time", "Contract"
  description: string;
  requirements: string[];
}

export const jobs: Job[] = [
  {
    slug: "customer-support-rep",
    title: "Customer Support Representative",
    department: "Support",
    type: "Full-time",
    description:
      "Handle inbound customer inquiries via email and chat, resolve issues, and escalate as needed. Fully remote, U.S.-based only.",
    requirements: [
      "Must be authorized to work in the U.S.",
      "1+ years customer support experience",
      "Reliable internet connection",
      "Strong written communication skills",
    ],
  },
  {
    slug: "virtual-assistant",
    title: "Virtual Assistant",
    department: "Operations",
    type: "Part-time",
    description:
      "Support day-to-day admin tasks: scheduling, email management, data entry. Fully remote, U.S.-based only.",
    requirements: [
      "Must be authorized to work in the U.S.",
      "Comfortable with common office software",
      "Detail-oriented and organized",
    ],
  },
];
