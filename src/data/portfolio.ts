export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  context: string;
  summary: string;
  description: string;
  accent: "blue" | "orange" | "red";
  tags: string[];
  stack: string[];
  problem: string;
  solution: string;
  contributions: string[];
  features: { title: string; description: string }[];
  workflow: { title: string; description: string }[];
  note: string;
  links: { label: string; href: string }[];
};

export const profile = {
  name: "Thant Sin Nyan",
  initials: "TSN",
  headline: "Software Developer | Data & AI Automation",
  location: "Bangkok, Thailand",
  email: "thantsinnyan@gmail.com",
  github: "https://github.com/ThantSinNyan",
  linkedin: "https://linkedin.com/in/thant-sin-nyan",
  url: "https://thantsinnyan.vercel.app",
  status: "Open to junior & graduate opportunities",
  statement:
    "I build practical web applications, data workflows, and AI-powered tools.",
  introduction:
    "A recent Information Technology graduate based in Bangkok. I enjoy solving technical problems and connecting thoughtful software with real business needs.",
  seoDescription:
    "Explore the projects and experience of Thant Sin Nyan, a Bangkok-based software developer working with full-stack applications, backend systems, data analytics, and AI automation.",
  // Set only after placing a reviewed, up-to-date PDF in public/resume/.
  resume: null as string | null,
  featuredSkills: ["Next.js", "TypeScript", "Python", "SQL", "n8n"],
  interests: [
    "Software & full-stack development",
    "Backend systems & data engineering",
    "Data analysis & AI automation",
    "Technical business & system analysis",
  ],
  about: [
    "I'm a recent B.Sc. Information Technology graduate from Assumption University of Thailand, specializing in Informatics & Data Science.",
    "I like understanding the whole picture: the interface someone uses, the API behind it, and the data that makes it useful. My work spans full-stack projects, backend operations, reporting, and practical AI integration.",
    "At Asia Greatest Sky, I work with business data and automated reporting. Outside my internship, I build projects like SplitSafe. Earlier Web3 operations work taught me to listen to stakeholders, coordinate a team, and connect technical decisions with everyday needs.",
  ],
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const projects: Project[] = [
  {
    slug: "splitsafe",
    number: "01",
    name: "SplitSafe",
    category: "Full stack · AI · Fintech",
    context: "Hackathon project",
    accent: "blue",
    summary: "Shared spending, made clearer.",
    description:
      "An AI-powered group expense app that brings private groups, receipt scanning, balances, and spending insights into one place.",
    tags: ["Next.js", "TypeScript", "Supabase", "Gemini API"],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Gemini API",
      "Vercel",
      "MetaMask",
      "Hardhat",
      "0G Galileo Testnet",
    ],
    problem:
      "Shared expenses quickly become a trail of chat messages, receipt photos, and spreadsheets. A group needs a clear record of spending, who owes whom, and what has been settled.",
    solution:
      "SplitSafe connects that flow in a private group workspace: add or scan an expense, review the details, calculate equal splits, ask for spending insights, and record settlement.",
    contributions: [
      "Built full-stack application flows for groups, expenses, balances, and settlement.",
      "Integrated Supabase authentication and membership-based data access with PostgreSQL row-level security.",
      "Connected server-side Gemini APIs for receipt extraction and spending assistance, with review steps and fallback summaries.",
      "Implemented the testnet dUSDC settlement demonstration and transaction verification flow.",
    ],
    features: [
      {
        title: "Private group workspaces",
        description:
          "Account-based access, member invitations, expenses, balances, and settlement history.",
      },
      {
        title: "Reviewable receipt scanning",
        description:
          "Extract receipt or payment-slip fields with Gemini, then review them before saving an expense.",
      },
      {
        title: "AI spending assistance",
        description:
          "Ask about group budgets and outstanding balances, with rule-based summaries when AI is unavailable.",
      },
      {
        title: "Testnet settlement",
        description:
          "Demonstrate wallet payments using fake dUSDC on 0G Galileo and verify transfer events.",
      },
    ],
    workflow: [
      { title: "Web application", description: "Next.js · React · TypeScript" },
      {
        title: "Private group data",
        description: "Supabase Auth · PostgreSQL · RLS",
      },
      { title: "AI processing", description: "Server-side Gemini routes" },
      {
        title: "Demo settlement",
        description: "MetaMask · dUSDC · 0G testnet",
      },
    ],
    note: "Built as a hackathon project. The dUSDC settlement demonstration uses a testnet token with no real value; it is not a production payment service. The code also contains an optional AXL-ready integration, with a local fallback when no endpoint is configured.",
    links: [
      { label: "Live demo", href: "https://splitsafe.vercel.app/" },
      {
        label: "Source code",
        href: "https://github.com/ThantSinNyan/splitsafe",
      },
      {
        label: "ETHGlobal showcase",
        href: "https://ethglobal.com/showcase/splitsafe-j05j3",
      },
    ],
  },
  {
    slug: "ai-reporting",
    number: "02",
    name: "AI Reporting Workflow",
    category: "AI automation · Backend",
    context: "Internship project",
    accent: "orange",
    summary: "From business data to an inbox.",
    description:
      "An automated reporting workflow combining data preparation, ChatGPT-based analysis, and recurring email summaries.",
    tags: ["n8n", "OpenAI / ChatGPT", "SQL", "APIs"],
    stack: ["n8n", "OpenAI / ChatGPT", "SQL", "REST APIs", "Email automation"],
    problem:
      "Recurring business reporting requires preparing data, interpreting the information, and communicating it consistently to the people who need it.",
    solution:
      "Designed an n8n workflow incorporating data preparation, ChatGPT-based analysis, and scheduled email reporting during my internship at Asia Greatest Sky Co., Ltd.",
    contributions: [
      "Designed and maintained the automated reporting workflow in n8n.",
      "Prepared and validated business information for recurring reporting.",
      "Integrated ChatGPT-based analysis and email summaries.",
      "Coordinated technical and reporting requirements with the business.",
    ],
    features: [
      {
        title: "Recurring reporting",
        description:
          "A scheduled workflow supports repeatable report preparation and delivery.",
      },
      {
        title: "Data preparation",
        description:
          "Organize and validate inputs before they are used in analysis.",
      },
      {
        title: "AI-assisted analysis",
        description:
          "Use ChatGPT-based processing to help prepare readable summaries.",
      },
      {
        title: "Email delivery",
        description:
          "Connect the reporting workflow to email for recurring business updates.",
      },
    ],
    workflow: [
      { title: "Prepare", description: "Organize & validate inputs" },
      { title: "Analyze", description: "ChatGPT-assisted processing" },
      { title: "Summarize", description: "Prepare a business report" },
      { title: "Deliver", description: "Scheduled email summary" },
    ],
    note: "This is a high-level, sanitized illustration of the work. Internal data, configurations, recipients, and company workflow details are not shared. No public repository or live demo is available.",
    links: [],
  },
  {
    slug: "traco-eco",
    number: "03",
    name: "Traco Eco",
    category: "Web application · E-commerce",
    context: "University team project · 2024",
    accent: "red",
    summary: "Connecting a product idea to a plan.",
    description:
      "An e-commerce aggregator university project, developed with a team of four through requirements research, interface planning, and API integration support.",
    tags: ["Requirements", "UI/UX", "API integration", "Documentation"],
    stack: [
      "Requirements research",
      "UI/UX direction",
      "External API integration support",
      "System documentation",
      "Project coordination",
    ],
    problem:
      "An e-commerce aggregator needs a coherent plan for bringing external information into a usable web experience, with clear requirements and coordinated development.",
    solution:
      "Worked with a four-person university team to plan the web application, research requirements, define interface direction, and support external API integration.",
    contributions: [
      "Supported project planning and coordinated development activities across a four-person team.",
      "Researched requirements and contributed to UI/UX direction.",
      "Prepared system documentation and supported external API integration.",
      "Kept the team aligned through ongoing communication.",
    ],
    features: [
      {
        title: "Requirements research",
        description:
          "Investigate the needs and scope of an e-commerce aggregator.",
      },
      {
        title: "Interface direction",
        description:
          "Translate product requirements into a planned user experience.",
      },
      {
        title: "Integration support",
        description:
          "Support work connecting external APIs to the application.",
      },
      {
        title: "Team coordination",
        description:
          "Keep planning, documentation, and development activities connected.",
      },
    ],
    workflow: [
      { title: "Research", description: "Understand requirements" },
      { title: "Design", description: "Plan the interface" },
      { title: "Integrate", description: "Support API connections" },
      { title: "Coordinate", description: "Document & align the team" },
    ],
    note: "A university project from 2024, developed with a four-person team. The diagram illustrates my work in planning, design, documentation, and integration support.",
    links: [],
  },
];

export const experience = [
  {
    company: "Asia Greatest Sky Co., Ltd.",
    role: "Data Analyst & Backend Intern",
    location: "Bangkok, Thailand",
    dates: "Feb 2026 — Present",
    current: true,
    responsibilities: [
      "Analyze and organize business datasets using SQL and Excel; prepare recurring KPI reports and support dashboard reporting.",
      "Work with MySQL, backend data operations, data validation, and data warehousing workflows.",
      "Build and maintain n8n automations, including an email-reporting workflow with ChatGPT-based analysis.",
      "Prepare information for AI-related processes and coordinate technical and reporting requirements.",
    ],
    technologies: [
      "SQL",
      "MySQL",
      "Excel",
      "Python",
      "n8n",
      "OpenAI / ChatGPT",
      "REST APIs",
    ],
  },
  {
    company: "Private Web3 Startup",
    role: "Web3 Founder & Operations Lead (DAO)",
    location: "Freelance · Remote",
    dates: "Jun 2023 — Sep 2025",
    current: false,
    responsibilities: [
      "Supported community and business operations, partnership discussions, campaigns, and operational planning.",
      "Analyzed engagement data and prepared recurring Excel and Google Sheets reports and Looker Studio dashboards.",
      "Coordinated members, partners, and stakeholders, following up on activities to keep teams aligned.",
    ],
    technologies: [
      "Looker Studio",
      "Excel",
      "Google Sheets",
      "Data analytics",
      "Stakeholder communication",
    ],
  },
];

export const skillGroups = [
  {
    name: "Languages",
    icon: "code",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Java",
      "C#",
      "HTML",
      "CSS",
    ],
  },
  {
    name: "Frontend",
    icon: "layout",
    items: ["React", "Next.js", "HTML / CSS", "Responsive development"],
  },
  {
    name: "Backend & databases",
    icon: "database",
    items: [
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "Database operations",
      "Data validation",
      "Backend integration",
    ],
  },
  {
    name: "Data & analytics",
    icon: "chart",
    items: [
      "SQL",
      "Excel",
      "Google Sheets",
      "Power BI",
      "Looker Studio",
      "KPI reporting",
      "Data cleaning & visualization",
      "ETL/ELT concepts",
      "Data warehousing concepts",
    ],
  },
  {
    name: "AI & automation",
    icon: "workflow",
    items: [
      "OpenAI / ChatGPT",
      "Google Gemini API",
      "n8n",
      "Workflow automation",
      "AI-assisted development",
      "Prompt-based analysis",
      "AI data preparation",
    ],
  },
  {
    name: "Tools & collaboration",
    icon: "git",
    items: [
      "Git & GitHub",
      "Vercel",
      "VS Code",
      "Requirements analysis",
      "Software documentation",
      "System design fundamentals",
      "Workflow planning",
      "Project coordination",
      "Stakeholder communication",
    ],
  },
];

export const education = {
  university: "Assumption University of Thailand",
  degree: "B.Sc. Information Technology",
  specialization: "Informatics & Data Science",
  dates: "Nov 2021 — Feb 2026",
  status: "Graduated",
  instruction: "English",
  subjects: [
    "Database Systems",
    "Data Warehousing",
    "Software Engineering",
    "System Design",
    "Web Development",
    "Data Analysis",
  ],
  learning:
    "Google Data Analytics coursework through Coursera. Continuing to build practical skills in data preparation, analysis, and reporting.",
};

export const languages = [
  { name: "Burmese", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
  { name: "Thai", level: "Beginner · currently learning" },
];
