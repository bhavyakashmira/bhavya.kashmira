export const PROFILE_LINKS = {
    email: "mailto:bhavyakashmira@gmail.com",
    emailDisplay: "bhavyakashmira@gmail.com",
    resume: "/last_resume.pdf",
    github: "https://github.com/bhavyakashmira",
    linkedin: "https://www.linkedin.com/in/bhavyakashmira/",
    twitter: "https://x.com/bhavyakashmira",
    leetcode: "https://leetcode.com/bhavyakashmira/",
    codeforces: "https://codeforces.com/profile/bhavyakashmira",
    codechef: "https://www.codechef.com/users/bhavy_kashmira",
    medium: "https://medium.com/@bhavyakashmira",
} as const;

export interface ExperienceItem {
    id: string;
    role: string;
    company: string;
    period: string;
    highlights: string[];
    technologies: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
    {
        id: "tata-1mg",
        role: "Software Development Engineer",
        company: "Tata 1mg",
        period: "July 2025 – Present",
        highlights: [
            "Designed and migrated a legacy Customer Support platform from Ruby on Rails to React and Python Sanic, taking ownership of the migration architecture and backend implementation.",
            "Built scalable backend services and REST APIs using Python, Sanic, PostgreSQL, and Redis.",
            "Implemented authentication, session management, role-based access control, and configurable agent workflows.",
            "Worked on production systems across multiple services, contributing to deployments, monitoring, debugging, and reliability improvements.",
            "Collaborated on modernising internal tools used by customer support teams.",
        ],
        technologies: [
            "Python",
            "Sanic",
            "React",
            "PostgreSQL",
            "Redis",
            "Ruby on Rails",
        ],
    },
];

export interface FeaturedProject {
    id: string;
    number: string;
    title: string;
    category: string;
    isProfessional: boolean;
    summary: string;
    highlights: string[];
    technologies: string[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
    {
        id: "cs-platform-migration",
        number: "01",
        title: "Customer Support Platform Migration",
        category: "Professional Work · Tata 1mg",
        isProfessional: true,
        summary:
            "A modern internal customer support platform replacing a legacy Rails application.",
        highlights: [
            "React frontend and Python Sanic backend.",
            "Redis-based authentication and session management.",
            "PostgreSQL database architecture.",
            "Role-based access control.",
            "Gradual migration and production rollout.",
        ],
        technologies: [
            "React",
            "Python",
            "Sanic",
            "PostgreSQL",
            "Redis",
            "Ruby on Rails",
        ],
    },
    {
        id: "conductor-b2b-workflow",
        number: "02",
        title: "Conductor – B2B Workflow Platform",
        category: "Full Stack Platform",
        isProfessional: false,
        summary:
            "A platform designed to replace spreadsheet-driven business workflows.",
        highlights: [
            "Built using React, FastAPI, and PostgreSQL.",
            "Consultation and order management workflows.",
            "E-consultation flow and audit history.",
            "Role-based access and operational dashboards.",
            "Workflow tracking and accountability.",
        ],
        technologies: ["React", "FastAPI", "PostgreSQL"],
    },
    {
        id: "ai-chatbot-integration",
        number: "03",
        title: "AI Chatbot Integration Service",
        category: "Backend Service",
        isProfessional: false,
        summary:
            "A centralised integration service connecting multiple external chatbot providers.",
        highlights: [
            "Built using Python and FastAPI.",
            "Centralised authentication and credential management.",
            "Token refresh and retry mechanisms.",
            "Rate limiting and failure handling.",
            "Logging and monitoring.",
        ],
        technologies: ["Python", "FastAPI", "REST APIs"],
    },
];

export interface PersonalProject {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    link: string;
    technologies: string[];
}

export const PERSONAL_PROJECTS: PersonalProject[] = [
    {
        id: "opencruiter",
        title: "OpenCruiter",
        description:
            "A full-stack mock interview platform where users upload resumes and practice role-tailored interviews.",
        thumbnail: "/OpenCruiter.png",
        link: "https://opencruiter.vercel.app/",
        technologies: ["Next.js", "TypeScript", "Drizzle ORM", "NeonDB"],
    },
    {
        id: "bookworm",
        title: "Bookworm",
        description:
            "A platform for writers to create, organize, and share stories, connecting readers and authors.",
        thumbnail: "/Bookworm.png",
        link: "https://auth-project-zeta.vercel.app/",
        technologies: ["Next.js", "TypeScript", "Prisma", "MongoDB"],
    },
];

export interface SkillCategory {
    category: string;
    skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
    {
        category: "Languages",
        skills: ["C++", "Java", "Python", "JavaScript"],
    },
    {
        category: "Frontend",
        skills: ["React.js", "Next.js"],
    },
    {
        category: "Backend",
        skills: [
            "Python Sanic",
            "FastAPI",
            "Ruby on Rails",
            "Node.js",
            "Express.js",
        ],
    },
    {
        category: "Databases & Infrastructure",
        skills: ["PostgreSQL", "Redis", "SQL", "REST APIs"],
    },
    {
        category: "Tools & Platforms",
        skills: ["Git", "Docker", "Sentry", "Devtron", "Kloudfuse"],
    },
];

export interface CodingProfile {
    id: string;
    title: string;
    handle: string;
    description: string;
    link: string;
    primary: boolean;
}

export const CODING_PROFILES: CodingProfile[] = [
    {
        id: "leetcode",
        title: "LeetCode",
        handle: "bhavyakashmira",
        description:
            "Consistent practice across data structures, algorithms, and interview-style problem solving.",
        link: PROFILE_LINKS.leetcode,
        primary: true,
    },
    {
        id: "codeforces",
        title: "Codeforces",
        handle: "bhavyakashmira",
        description:
            "Competitive programming contests focused on algorithmic thinking, math, and speed.",
        link: PROFILE_LINKS.codeforces,
        primary: true,
    },
    {
        id: "codechef",
        title: "CodeChef",
        handle: "bhavy_kashmira",
        description:
            "Rated competitive programming contests and regular algorithmic problem solving.",
        link: PROFILE_LINKS.codechef,
        primary: true,
    },
    {
        id: "github",
        title: "GitHub",
        handle: "bhavyakashmira",
        description:
            "Personal projects, code samples, and repositories showcasing full-stack and backend work.",
        link: PROFILE_LINKS.github,
        primary: true,
    },
    {
        id: "linkedin",
        title: "LinkedIn",
        handle: "in/bhavyakashmira",
        description:
            "Professional background, engineering experience at Tata 1mg, and career updates.",
        link: PROFILE_LINKS.linkedin,
        primary: true,
    },
    {
        id: "medium",
        title: "Medium",
        handle: "@bhavyakashmira",
        description:
            "Technical writing, engineering notes, and deep dives into systems and concepts.",
        link: PROFILE_LINKS.medium,
        primary: false,
    },
];

export type ReadingCategory = "book" | "resource" | "paper";

export interface ReadingItem {
    id: string;
    title: string;
    author: string;
    category: ReadingCategory;
    cover: string;
    link: string;
    meta?: string;
    imageFit?: "cover" | "contain";
    imageBg?: string;
    notesHref?: string;
}

export const READING_LIST: ReadingItem[] = [
    // Books
    {
        id: "ddia",
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        category: "book",
        cover: "/reading/ddia.jpg",
        link: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/",
        meta: "Distributed Systems",
    },
    {
        id: "postgres-internals",
        title: "PostgreSQL 14 Internals",
        author: "Egor Rogov",
        category: "book",
        cover: "/reading/postgres-internals.png",
        link: "https://postgrespro.com/community/books/internals",
        meta: "Databases",
    },
    {
        id: "database-internals",
        title: "Database Internals",
        author: "Alex Petrov",
        category: "book",
        cover: "/reading/database-internals.jpg",
        link: "https://www.oreilly.com/library/view/database-internals/9781492040330/",
        meta: "Storage Engines",
    },
    {
        id: "tcp-ip",
        title: "TCP/IP Illustrated, Vol. 1",
        author: "W. Richard Stevens",
        category: "book",
        cover: "/reading/tcp-ip.jpg",
        link: "https://www.oreilly.com/library/view/tcp-ip-illustrated-volume/0201633469/",
        meta: "Networking",
    },
    // Courses & Learning Resources
    {
        id: "cmu-15445",
        title: "CMU 15-445 Database Systems",
        author: "Carnegie Mellon University",
        category: "resource",
        cover: "/reading/cmu-15445.jpg",
        link: "https://15445.courses.cs.cmu.edu/",
        meta: "Course",
        imageFit: "cover",
        imageBg: "bg-[#0a0a0d]",
    },
    {
        id: "system-design-primer",
        title: "System Design Primer",
        author: "Donne Martin",
        category: "resource",
        cover: "/reading/system-design-primer.png",
        link: "https://github.com/donnemartin/system-design-primer",
        meta: "Open Source Guide",
        imageFit: "contain",
        imageBg: "bg-white",
    },
    {
        id: "hellointerview",
        title: "HelloInterview",
        author: "Amazon Locker LLD Exercise",
        category: "resource",
        cover: "/reading/hellointerview.jpg",
        link: "https://www.hellointerview.com/",
        meta: "Low-Level Design",
        imageFit: "contain",
        imageBg: "bg-white",
    },
    // Research Papers
    {
        id: "dynamo",
        title: "Dynamo: Amazon's Highly Available Key-value Store",
        author: "Giuseppe DeCandia et al.",
        category: "paper",
        cover: "/reading/dynamo.jpg",
        link: "https://www.amazon.science/publications/dynamo-amazons-highly-available-key-value-store",
        meta: "SOSP 2007",
        notesHref: "/whitepapers/dynamo",
    },
    {
        id: "bigtable",
        title: "Bigtable: A Distributed Storage System for Structured Data",
        author: "Google Research",
        category: "paper",
        cover: "/reading/bigtable.jpg",
        link: "https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/",
        meta: "OSDI 2006",
    },
];

export const Skill_data = [
    {
        skill_name: "Html 5",
        Image: "/html.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "Css",
        Image: "/css.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "Java Script",
        Image: "/js.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "Tailwind Css",
        Image: "/tailwind.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "React",
        Image: "/react.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "Redux",
        Image: "/redux.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "React Query",
        Image: "/reactquery.png",
        width: 40,
        height: 40,
    },
    {
        skill_name: "Type Script",
        Image: "/ts.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "Next js 13",
        Image: "/next.png",
        width: 55,
        height: 55,
    },
    // {
    //   skill_name: "Framer Motion",
    //   Image: "/framer.png",
    //   width: 55,
    //   height: 55,
    // },
    // ,{
    //   skill_name: "Stripe Payment",
    //   Image: "/stripe.webp",
    //   width: 55,
    //   height: 55,
    // },
    , {
        skill_name: "Node js",
        Image: "/node-js.png",
        width: 55,
        height: 55,
    },
    {
      skill_name: "Mongo db",
      Image: "/mongodb.png",
      width: 40,
      height: 40,
    },

];

export const Socials = [
    {
        name: "Discord",
        src: "/instagram.svg",
    },
    {
        name: "Facebook",
        src: "/facebook.svg",
    },
    {
        name: "Instagram",
        src: "/discord.svg",
    },
];

export const Frontend_skill = [
   
    {
        id: 2,
        skill_name: "Css",
        Image: "/css.png",
        width: 55,
        height: 55,
    },
    {
        id: 3,
        skill_name: "Java Script",
        Image: "/js.png",
        width: 40,
        height: 40,
    },
    {
        id: 4,
        skill_name: "Tailwind Css",
        Image: "/tailwind.png",
        width: 55,
        height: 55,
    },
    {
        id: 5,
        skill_name: "Material UI",
        Image: "/mui.png",
        width: 55,
        height: 55,
    },
    {
        id: 6,
        skill_name: "React",
        Image: "/react.png",
        width: 55,
        height: 55,
    },
    {
        id: 7,
        skill_name: "Redux",
        Image: "/redux.png",
        width: 55,
        height: 55,
    },
    {
        id: 8,
        skill_name: "Docker",
        Image: "/docker.webp",
        width: 70,
        height: 70,
    },
    
    {
        id: 9,
        skill_name: "Type Script",
        Image: "/ts.png",
        width: 55,
        height: 55,
    },
    {
        id: 10,
        skill_name: "Next js 13",
        Image: "/next.png",
        width: 55,
        height: 55,
    },
    {
        id: 11,
        skill_name: "Node js",
        Image: "/node-js.png",
        width: 55,
        height: 55,
    },
    {
        id: 12,
        skill_name: "Fire base",
        Image: "/Firebase.png",
        width: 40,
        height: 40,
    },
    {
        id:13,
        skill_name: "Mongo db",
        Image: "/mongodb.png",
        width: 40,
        height: 40,
    },
];

export const Backend_skill = [
    {
        skill_name: "Node js",
        Image: "/node-js.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "Express js",
        Image: "/express.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "Fire base",
        Image: "/Firebase.png",
        width: 55,
        height: 55,
    },
];
export const Full_stack = [
    {
        skill_name: "React Native",
        Image: "/ReactNative .png",
        width: 70,
        height: 70,
    },
    {
        skill_name: "Tauri",
        Image: "/tauri.svg",
        width: 70,
        height: 70,
    },
    {
        skill_name: "Docker",
        Image: "/docker.webp",
        width: 70,
        height: 70,
    },

    {
        skill_name: "Figma",
        Image: "/figma.png",
        width: 50,
        height: 50,
    },

];
export const Other_skill = [
    {
        skill_name: "Go",
        Image: "/go.png",
        width: 60,
        height: 60,
    },
];




