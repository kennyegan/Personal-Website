// ================================
// PERSONAL INFORMATION CONFIG
// ================================

const siteUrl = 'https://kennethegan.com';
const resumeUrl = 'https://drive.google.com/file/d/1pGLHauoVGJrahGztPXxzcUM9m7fcawCK/view';

export const personalInfo = {
  // Basic Information
  name: "Kenneth Egan",
  title: "AI Researcher & Engineer",
  bio: "Kenneth Egan studies how interactive AI agents interpret instructions, respond to corrections, and check whether their actions worked.",
  location: "United States",
  siteUrl,
  
  // Contact Information
  email: "kenegan2005@gmail.com",
  
  // Social Media & Professional Links
  social: {
    github: "https://github.com/kennyegan",
    linkedin: "https://www.linkedin.com/in/kenneth-egan2005/",
    twitter: "https://twitter.com/kennyegan",
    website: siteUrl,
    scholar: "https://scholar.google.com/citations?user=kenny-egan",
    calendly: "https://calendly.com/kenny-egan/30min"
  },
  
  // Professional Profile
  tagline: "I study how AI agents can follow a person’s instructions as a task changes.",
  elevator_pitch: "I build interactive agents and design experiments to understand when they should act, verify an outcome, or ask for help.",
  
  // Current Status
  availability: {
    consulting: true,
    speaking: true,
    collaboration: true,
    job_seeking: true
  },
  
  // Skills & Expertise (based on your GitHub projects)
  skills: {
    core: [
      "Data Analysis & Visualization",
      "Machine Learning", 
      "Full Stack Development",
      "React & TypeScript",
      "Python & Jupyter",
      "IoT Development",
      "Financial Analysis",
      "Academic Research"
    ],
    programming_languages: [
      "Python", "TypeScript", "JavaScript", "SQL", "R"
    ],
    ai_ml: [
      "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook"
    ],
    web_technologies: [
      "React", "Next.js", "Node.js", "TypeScript", "HTML/CSS"
    ],
    databases: [
      "SQL", "NoSQL", "Data Processing"
    ],
    tools: [
      "Git", "GitHub", "VS Code", "Jupyter", "Excel"
    ],
    specialized: [
      "Literature Review Automation", "Sentiment Analysis", "IoT Sensors", "Academic Performance Prediction"
    ]
  },

  // Professional Stats (based on your GitHub)
  stats: {
    years_experience: "2+",
    projects_completed: "7+",
    research_papers: "Multiple",
    github_repos: "7+"
  },

  // Resume Information
  resume: {
    url: resumeUrl,
    last_updated: "December 2026"
  },

  // Frontend feature flags
  ui: {
    showNovaAssistant: false,
  }
};

// Professional Experience Data
export interface ExperienceItem {
  title: string;
  company: string;
  companyDetail?: string;
  location: string;
  duration: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export const experience: ExperienceItem[] = [
  {
    title: 'Agentic AI Research & Development',
    company: 'Amazon Lab126 (Contract)',
    location: 'United States',
    duration: 'May 2026 - Present',
    description:
      'I lead the design and evaluation of an interactive agent prototype. I run experiments on how it interprets requests and follows up with users, then use the failures to guide changes to the system. The work was presented at Amazon’s internal 2026 Edge Tech Summit.',
    achievements: [
      'Designed and built a modular agent prototype',
      'Designed evaluations of how the agent interprets requests and follows up with users'
    ],
    skills: [
      'Machine Learning',
      'Human-Agent Interaction',
      'Agent Evaluation',
      'Experimental Design'
    ]
  },
  {
    title: 'AI Research Assistant',
    company: 'Wentworth Institute of Technology',
    location: 'United States',
    duration: 'Jan 2026 - May 2026',
    description:
      'With Abia Hasan and my adviser, Dr. Mehmet Ergezer, I developed a model for body-conducted speech enhancement. I evaluated all 31 nonempty subsets of five sensors. Adding a sensor increased word error rate in 74 of 225 comparisons on clean speech.',
    achievements: [
      'Designed and evaluated model architectures for challenging sensing environments',
      'Built training pipelines for speech and biosignal machine learning systems',
      'Evaluated sensor subsets for body-conducted speech enhancement'
    ],
    skills: [
      'Machine Learning',
      'PyTorch',
      'Deep Learning',
      'Model Training',
      'Research Engineering'
    ]
  },
  {
    title: 'Machine Learning Engineer Intern',
    company: 'Capital Technology Group',
    location: 'United States',
    duration: 'May 2025 - Aug 2025',
    description:
      'Worked on machine learning systems analyzing large financial and government datasets. Designed data pipelines and models used for anomaly detection, predictive analytics, and trade surveillance across complex regulatory environments.',
    achievements: [
      'Designed machine learning systems for regulated data environments',
      'Built data pipelines supporting anomaly detection and surveillance workflows',
      'Worked on predictive analytics across large government and financial datasets',
      'Contributed to production-oriented ML infrastructure'
    ],
    skills: [
      'Machine Learning',
      'Python',
      'Data Engineering',
      'Predictive Modeling',
      'Data Pipelines'
    ]
  },
  {
    title: 'Computer Science & Mathematics Tutor (Part-Time)',
    company: 'Success Studio, Wentworth Institute of Technology',
    location: 'United States',
    duration: 'Aug 2024 - Dec 2025',
    description:
      'Tutored undergraduates in computer science and mathematics, including programming, algorithms, calculus, discrete mathematics, and statistics.',
    achievements: [
      'Helped students strengthen programming fundamentals',
      'Supported algorithmic and quantitative problem-solving development',
      'Explained technical concepts clearly across math and CS topics',
      'Focused on building intuition rather than rote memorization'
    ],
    skills: [
      'Teaching',
      'Computer Science',
      'Algorithms',
      'Mathematics',
      'Technical Communication'
    ]
  },
  {
    title: 'IT Specialist (Part-Time)',
    company: 'Wentworth Institute of Technology',
    location: 'United States',
    duration: 'Aug 2024 - Dec 2025',
    description:
      'Provided technical support for campus computing systems and troubleshot hardware and software issues.',
    achievements: [
      'Supported campus computing systems and infrastructure',
      'Troubleshot hardware and software issues across user environments',
      'Assisted with IT operations for engineering-focused systems',
      'Built practical experience in technical support and infrastructure'
    ],
    skills: [
      'IT Systems',
      'Technical Support',
      'System Administration',
      'Hardware Troubleshooting'
    ]
  },
  {
    title: 'Founder',
    company: 'Strive Technology Group',
    companyDetail: 'strivetg.com',
    location: 'United States',
    duration: 'Jan 2022 - Present',
    description:
      'Founded Strive Technology Group to build and experiment with software systems, technical infrastructure, and early-stage technology products. The work includes building full-stack applications, designing data systems, and developing machine learning-driven tools. Strive TG serves as the foundation for many independent engineering and research projects I continue to develop.',
    achievements: [
      'Founded and grew an independent technical venture',
      'Built full-stack applications and supporting infrastructure',
      'Used the venture as a platform for product and research experimentation',
      'Continued developing independent systems under the Strive TG umbrella'
    ],
    skills: [
      'Entrepreneurship',
      'Software Architecture',
      'Full-Stack Development',
      'System Design',
      'Product Development'
    ]
  }
];

// Education Background
export const education = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Wentworth Institute of Technology',
    location: 'United States',
    duration: '2023 - December 2026 (expected)',
    gpa: '3.98/4.00',
    focus: 'Minors in Applied Mathematics and Data Science',
    achievements: [
      'Joined Upsilon Pi Epsilon (International Computing Honor Society)',
      'Massachusetts Police Association Scholarship Recipient',
      'Developed embedded software for the Wentworth PocketQube team from November 2024 to December 2025',
      'CS & Mathematics Tutor at Success Studio'
    ]
  }
];

// Awards & Recognition
export const awards = [
  {
    title: 'Upsilon Pi Epsilon',
    organization: 'International Computing Honor Society',
    year: '2026',
    description: 'Elected to the international honor society recognizing academic achievement and contributions in computer science.'
  },
  {
    title: 'MPA Scholarship',
    organization: 'Massachusetts Police Association',
    year: '2024',
    description: 'Awarded the Massachusetts Police Association scholarship recognizing academic achievement and leadership.'
  }
];

// Project Categories (based on your GitHub repositories)
export const projectCategories = {
  'Data Science': ['Market-Sentiment-Analysis', 'Academic-Performance-Prediction'],
  'Web Development': ['DataDriver'],
  'IoT & Hardware': ['Snowboard-Wearable'],
  'Research Tools': ['DataDriver']
};

// Collaboration Types
export const collaborationTypes = [
  {
    title: 'Open Source Contribution',
    description: 'Contributing to open source projects and sharing knowledge with the community',
    examples: ['GitHub repositories', 'Code reviews', 'Documentation']
  },
  {
    title: 'Academic Collaboration',
    description: 'Working on research projects and academic initiatives',
    examples: ['Data analysis projects', 'Research papers', 'Study groups']
  },
  {
    title: 'Internship & Learning',
    description: 'Seeking mentorship opportunities and professional development',
    examples: ['Software engineering roles', 'AI/ML projects', 'Industry experience']
  },
  {
    title: 'Project Partnerships',
    description: 'Collaborating on innovative technology projects and startups',
    examples: ['Full-stack applications', 'Data science projects', 'IoT solutions']
  }
];

// Frequently Asked Questions
export const faqs = [
  {
    question: "What's the best way to contact you?",
    answer: `Email (${personalInfo.email}) is the best way to reach me. I typically respond within 24 hours.`
  },
  {
    question: "Are you available for internship opportunities?",
    answer: "Yes! I'm actively seeking software engineering and data science internship opportunities to grow my skills and contribute to meaningful projects."
  },
  {
    question: "Can you collaborate on open source projects?",
    answer: "Absolutely! I love contributing to open source projects and learning from the developer community. Feel free to reach out about collaboration opportunities."
  },
  {
    question: "Do you provide tutoring or mentoring?",
    answer: "I'm happy to help fellow students with programming, data analysis, or project development when time permits. Send me a message with details about what you're working on."
  }
];

// Page-specific content
export const pageContent = {
  home: {
    hero: {
      greeting: "Hello, I'm",
      subtitle: personalInfo.title,
      description: personalInfo.bio,
      cta_primary: "View My Projects",
      cta_secondary: "Download Resume"
    },
    sections: {
      projects: {
        title: "Featured Projects",
        description: "Showcasing innovative solutions in data science, web development, and IoT"
      },
      research: {
        title: "Research & Analysis", 
        description: "Exploring data-driven insights and machine learning applications"
      },
      contact: {
        title: "Let's Connect",
        description: "Interested in collaborating on projects or discussing opportunities? I'm always excited to connect with fellow developers and innovators."
      }
    }
  },
  
  projects: {
    title: "My Projects",
    description: "A collection of projects spanning data science, web development, IoT applications, and machine learning. Each project represents a step forward in solving real-world problems with technology."
  },
  
  research: {
    title: "Research & Analysis",
    description: "Exploring data science applications, machine learning models, and innovative solutions to complex problems through hands-on research and development."
  },
  
  resume: {
    title: "Resume",
    description: `${personalInfo.title} with ${personalInfo.stats.years_experience} years of experience in software development, data analysis, and innovative technology solutions.`
  },
  
  contact: {
    title: "Get In Touch",
    description: "I'm always excited to connect with fellow developers, researchers, and innovators. Whether you're looking to collaborate on a project, discuss opportunities, or just chat about technology, I'd love to hear from you."
  }
};
