import { saneProgram, speechTitle } from '../src/lib/research';

export type TimelineCategory =
  | 'Research'
  | 'Publication'
  | 'Career'
  | 'Project'
  | 'Milestone'
  | 'Stealth'
  | 'Aerospace'
  | 'Award'
  | 'Founder';

export interface CurrentFocus {
  eyebrow: string;
  title: string;
  summary: string;
  items: string[];
}

export interface TimelineItem {
  id: string;
  date: string;
  order: number;
  category: TimelineCategory;
  title: string;
  description: string;

  link?: {
    label: string;
    href: string;
  };
  pulseNode?: boolean;
}

export const currentFocus: CurrentFocus = {
  eyebrow: 'NOW',
  title: 'Current Focus',
  summary:
    'A task can end successfully even if someone has to repeat an instruction or undo an unwanted change. I want to measure those costs and learn which responses make recovery easier.',
  items: [
    'Distinguish unclear intent from a failed action',
    'Carry corrections forward as a task changes',
    'Measure repeated instructions, unnecessary questions, and recovery',
  ],
};

export const timelineItems: TimelineItem[] = [
  {
    id: '2026-sane-presentation',
    date: '2026',
    order: 0,
    category: 'Research',
    title: 'Poster Presentation at SANE 2026 — MIT',
    description:
      `Presented “${speechTitle}” (poster AM-34) at MIT in Cambridge on October 30, 2026.`,
    link: {
      label: 'View SANE 2026 Program',
      href: saneProgram,
    },
  },
  {
    id: '2026-amazon',
    date: '2026',
    order: 1,
    category: 'Career',
    title: 'Agentic AI Research & Development — Amazon (Contract)',
    description:
      'In May 2026, I began a research contract with Amazon to continue the agent research I started independently in 2023.',
    link: {
      label: 'View Experience',
      href: '#experience-0',
    },
    pulseNode: true,
  },
  {
    id: '2026-upe',
    date: '2026',
    order: 2,
    category: 'Milestone',
    title: 'Joined Upsilon Pi Epsilon (International Computing Honor Society)',
    description:
      'Elected to the international honor society for the computing and information disciplines.',
    },
  {
    id: '2025-pocketqube-mission-work',
    date: '2025',
    order: 0,
    category: 'Aerospace',
    title: 'Wentworth PocketQube Mission Software',
    description:
      'From November 2024 to December 2025, I implemented the satellite camera interface and onboard image storage and retrieval, and modeled subsystem power budgets.',
    },
  {
    id: '2026-ai-research-assistant',
    date: '2026',
    order: 5,
    category: 'Career',
    title: 'AI Research Assistant — Wentworth Institute of Technology',
    description:
      'Studied body-conducted speech enhancement with Abia Hasan and Dr. Mehmet Ergezer from January to May 2026.',
    link: {
      label: 'View Experience',
      href: '#experience-1',
    },
  },
  {
    id: '2025-ctg-ml-intern',
    date: '2025',
    order: 1,
    category: 'Career',
    title: 'Machine Learning Engineer Intern — Capital Technology Group',
    description:
      'From May to August 2025, I developed machine learning systems for congressional trade analysis, spending anomaly detection, and estimating the impact of academic publications.',
    link: {
      label: 'View Experience',
      href: '#experience-2',
    },
  },
  {
    id: '2025-sycophancy',
    date: '2025',
    order: 2,
    category: 'Research',
    title: 'Began Independent Research on Language Model Sycophancy',
    description:
      'Initiated research into mitigation strategies for sycophantic behavior in modern language models.',
    },
  {
    id: '2025-space-elevator',
    date: '2025',
    order: 3,
    category: 'Research',
    title: 'Space Elevator Systems Research (Early Investigation)',
    description:
      'Started exploratory research investigating the engineering feasibility of tether-based space infrastructure and next-generation orbital systems.',
    },
  {
    id: '2025-financial-infra-stealth',
    date: '2025',
    order: 4,
    category: 'Stealth',
    title: 'Started Stealth Venture',
    description:
      'Started a stealth venture currently under private development.',
    },
  {
    id: '2024-wentworth-pocketqube',
    date: '2024',
    order: 1,
    category: 'Project',
    title: 'Joined Wentworth PocketQube Research Team',
    description:
      'Began contributing to embedded systems engineering for the Wentworth PocketQube satellite mission.',
    },
  {
    id: '2024-mpa-scholarship',
    date: '2024',
    order: 2,
    category: 'Award',
    title: 'MPA Scholarship — Massachusetts Police Association',
    description:
      'Awarded the Massachusetts Police Association scholarship recognizing academic achievement and leadership.',
    },
  {
    id: '2024-wit-it-specialist',
    date: '2024',
    order: 3,
    category: 'Career',
    title: 'IT Specialist — Wentworth Institute of Technology (Part-Time)',
    description:
      'Worked on technical infrastructure, hardware support, and systems operations across campus environments.',
    link: {
      label: 'View Experience',
      href: '#experience-4',
    },
  },
  {
    id: '2024-success-studio-tutor',
    date: '2024',
    order: 4,
    category: 'Career',
    title: 'Computer Science & Mathematics Tutor — Success Studio, Wentworth Institute of Technology (Part-Time)',
    description:
      'Provided tutoring support in computer science and mathematics for programming and quantitative problem-solving.',
    link: {
      label: 'View Experience',
      href: '#experience-3',
    },
  },
  {
    id: '2024-private-systems',
    date: '2024',
    order: 5,
    category: 'Stealth',
    title: 'Private Technical Systems Under Development',
    description:
      'Several software and infrastructure systems are currently under development.',
    },
  {
    id: '2023-bachelors',
    date: '2023',
    order: 1,
    category: 'Milestone',
    title: "Started Bachelor’s Degree in Computer Science",
    description:
      'Began undergraduate studies in Computer Science at Wentworth Institute of Technology.',
    },
  {
    id: '2022-strive-technology-group',
    date: '2022',
    order: 1,
    category: 'Founder',
    title: 'Founded Strive Technology Group',
    description:
      'I started Strive before college. Today it helps service businesses with websites, reporting, and AI-assisted automation, and offers applied AI research and development.',
    link: {
      label: 'Visit site',
      href: 'https://www.strivetg.com/',
    },
  },
];
