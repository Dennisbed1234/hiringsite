export interface Job {
  slug: string;
  title: string;
  department: string;
  type: string;
  location: string;
  schedule: string;
  salary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const jobs: Job[] = [
  {
    slug: "customer-support-rep",
    title: "Customer Support Representative",
    department: "Customer Support",
    type: "Full-time",
    location: "Remote — United States",
    schedule: "Monday–Friday",
    salary: "$18–$24/hour",
    description:
      "We are looking for a friendly and dependable Customer Support Representative to help customers through email, chat, and other support channels. You will be responsible for answering questions, resolving issues, and making sure every customer receives a professional experience.",
    responsibilities: [
      "Respond to customer questions through email, chat, and support channels.",
      "Resolve customer concerns quickly and professionally.",
      "Document customer interactions and maintain accurate records.",
      "Escalate complex issues to the appropriate team.",
      "Follow company procedures and customer service standards.",
      "Maintain a positive and professional attitude while working remotely.",
    ],
    requirements: [
      "Must be authorized to work in the United States.",
      "1+ year of customer service or support experience preferred.",
      "Strong written and verbal communication skills.",
      "Reliable internet connection and a quiet workspace.",
      "Comfortable using computers, email, and online communication tools.",
      "Strong problem-solving and organizational skills.",
    ],
    benefits: [
      "Fully remote position",
      "Competitive hourly compensation",
      "Paid training",
      "Flexible remote work environment",
      "Professional development opportunities",
    ],
  },

  {
    slug: "payroll-assistant",
    title: "Payroll Assistant",
    department: "Finance & Administration",
    type: "Full-time",
    location: "Remote — United States",
    schedule: "Monday–Friday",
    salary: "$20–$27/hour",
    description:
      "The Payroll Assistant will support payroll administration by maintaining employee records, reviewing payroll information, assisting with data entry, and helping ensure payroll-related information is accurate and organized.",
    responsibilities: [
      "Assist with routine payroll data entry and processing.",
      "Review employee information for accuracy.",
      "Maintain organized payroll and employee records.",
      "Assist with timekeeping and attendance information.",
      "Help identify and resolve payroll discrepancies.",
      "Handle confidential information with professionalism.",
    ],
    requirements: [
      "Must be authorized to work in the United States.",
      "Previous administrative, payroll, or accounting experience is preferred.",
      "Strong attention to detail.",
      "Comfortable working with spreadsheets and computer systems.",
      "Ability to maintain confidentiality.",
      "Good organizational and communication skills.",
    ],
    benefits: [
      "Remote work environment",
      "Competitive compensation",
      "Paid training",
      "Supportive team environment",
      "Growth and development opportunities",
    ],
  },

  {
    slug: "dispatcher",
    title: "Dispatcher",
    department: "Operations",
    type: "Full-time",
    location: "Remote — United States",
    schedule: "Flexible shifts",
    salary: "$19–$26/hour",
    description:
      "We are seeking an organized Dispatcher to coordinate schedules, communicate with field personnel, monitor assignments, and help ensure daily operations run smoothly.",
    responsibilities: [
      "Coordinate daily assignments and schedules.",
      "Communicate with drivers, technicians, or field personnel.",
      "Monitor active assignments and provide status updates.",
      "Handle schedule changes and unexpected situations.",
      "Maintain accurate dispatch records.",
      "Communicate professionally with customers and team members.",
    ],
    requirements: [
      "Must be authorized to work in the United States.",
      "Previous dispatch, logistics, scheduling, or operations experience is preferred.",
      "Excellent organizational and multitasking abilities.",
      "Strong communication skills.",
      "Ability to remain calm under pressure.",
      "Reliable computer and internet connection.",
    ],
    benefits: [
      "Fully remote position",
      "Flexible shift options",
      "Competitive hourly pay",
      "Paid training",
      "Career advancement opportunities",
    ],
  },

  {
    slug: "call-center-representative",
    title: "Call Center Representative",
    department: "Customer Service",
    type: "Full-time",
    location: "Remote — United States",
    schedule: "Monday–Friday / Various shifts",
    salary: "$17–$23/hour",
    description:
      "Join our customer service team as a Call Center Representative. You will communicate with customers by phone, answer questions, provide information, document interactions, and help deliver an excellent customer experience.",
    responsibilities: [
      "Handle inbound customer calls professionally.",
      "Answer questions and provide accurate information.",
      "Document calls and customer interactions.",
      "Resolve routine customer issues.",
      "Escalate issues when additional assistance is required.",
      "Meet established customer service and quality standards.",
    ],
    requirements: [
      "Must be authorized to work in the United States.",
      "Strong verbal communication skills.",
      "Professional and friendly telephone manner.",
      "Basic computer skills.",
      "Ability to work independently in a remote environment.",
      "Reliable internet connection and suitable workspace.",
    ],
    benefits: [
      "Remote work",
      "Paid training",
      "Competitive hourly compensation",
      "Flexible scheduling options",
      "Professional development opportunities",
    ],
  },

  {
    slug: "virtual-assistant",
    title: "Virtual Assistant",
    department: "Operations",
    type: "Part-time",
    location: "Remote — United States",
    schedule: "Flexible",
    salary: "$17–$23/hour",
    description:
      "We are looking for a reliable Virtual Assistant to provide administrative support remotely. The ideal candidate is organized, comfortable with technology, and able to manage multiple tasks independently.",
    responsibilities: [
      "Manage calendars, appointments, and schedules.",
      "Organize emails and administrative information.",
      "Perform data entry and routine administrative tasks.",
      "Prepare and organize documents.",
      "Assist with online research and information gathering.",
      "Support team members with day-to-day administrative tasks.",
    ],
    requirements: [
      "Must be authorized to work in the United States.",
      "Strong organizational skills.",
      "Comfortable with common office software.",
      "Excellent written communication skills.",
      "Reliable internet connection.",
      "Ability to work independently and meet deadlines.",
    ],
    benefits: [
      "Fully remote",
      "Flexible part-time schedule",
      "Competitive hourly compensation",
      "Paid training",
      "Opportunity for additional hours",
    ],
  },
];