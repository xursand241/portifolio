import {
    Smartphone,
    Database,
    Cpu,
    Wrench,
    Briefcase,
    GraduationCap,
    Award,
    Github,
    Linkedin,
    Twitter,
    Instagram
} from "lucide-react";
import React from "react";

export const siteConfig = {
    name: "Antigravity",
    title: "Engineering Lead",
    description: "Architecting the future of digital experiences with precision, performance, and unparalleled aesthetic depth.",
    author: "Senior Full-Stack Architect",
    email: "hello@antigravity.dev",
    location: "Silicon Valley, CA",
    url: "https://antigravity.dev",
};

export const heroContent = {
    badge: "Next-Gen Software Engineering",
    title: "Think.",
    titleAccent: "Build.",
    titleBottom: "Perfect.",
    description: "Transforming complex challenges into seamless, high-performance digital platforms that define modern excellence.",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-elements-in-blue-and-white-28751-large.mp4",
};

export const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Resume", href: "#resume" },
    { name: "Contact", href: "#contact" },
];

export const services = [
    {
        title: "Platform Engineering",
        description: "Scaling distributed systems with microservices architecture, ensuring 99.9% uptime and lightning-fast latency.",
        icon: React.createElement(Database, { size: 40 }),
        tags: ["Cloud-Native", "Microservices", "Scalability"],
    },
    {
        title: "Aesthetic UI/UX",
        description: "Crafting immersive, high-fidelity interfaces that prioritize user psychology and conversion optimization.",
        icon: React.createElement(Smartphone, { size: 40 }),
        tags: ["Premium Design", "Micro-Interactions", "Accessibility"],
    },
    {
        title: "AI Integration",
        description: "Embedding proprietary LLMs and neural networks into business logic for intelligent automation and data insights.",
        icon: React.createElement(Cpu, { size: 40 }),
        tags: ["LLMs", "Neural Networks", "Automation"],
    },
];

export const skillCategories = [
    {
        title: "Frontend Mastery",
        icon: React.createElement(Smartphone, { className: "text-blue-500" }),
        skills: [
            { name: "Next.js / React 19", level: 98 },
            { name: "Advanced TypeScript", level: 96 },
            { name: "Tailwind Architecture", level: 99 },
            { name: "GSAP & Motion", level: 92 },
        ],
    },
    {
        title: "Systems Architecture",
        icon: React.createElement(Database, { className: "text-blue-500" }),
        skills: [
            { name: "Node.js / Bun", level: 94 },
            { name: "PostgreSQL / Redis", level: 90 },
            { name: "Prisma & TypeORM", level: 95 },
            { name: "Docker & K8s", level: 85 },
        ],
    },
    {
        title: "Intelligence & Data",
        icon: React.createElement(Cpu, { className: "text-blue-500" }),
        skills: [
            { name: "PyTorch / TensorFlow", level: 82 },
            { name: "Vector Databases", level: 88 },
            { name: "LangChain Architecture", level: 85 },
            { name: "Predictive Analytics", level: 78 },
        ],
    },
    {
        title: "Professional Workflow",
        icon: React.createElement(Wrench, { className: "text-blue-500" }),
        skills: [
            { name: "CI/CD & DevOps", level: 92 },
            { name: "AWS / Vercel Edge", level: 88 },
            { name: "Unit & E2E Testing", level: 90 },
            { name: "Agile Leadership", level: 95 },
        ],
    },
];

export const projects = [
    {
        id: 1,
        title: "EcoSmart SaaS",
        description: "A comprehensive sustainability tracking platform for modern enterprises with real-time analytics.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&h=500&auto=format&fit=crop",
        tech: ["Next.js", "TypeScript", "PostgreSQL", "D3.js"],
        github: "https://github.com",
        demo: "https://demo.com",
        category: "Full-Stack SaaS",
        status: "Published",
        date: "2024-03-01",
    },
    {
        id: 2,
        title: "AI-Powered CRM",
        description: "Intelligent customer relationship management with automated follow-ups and lead scoring.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&h=500&auto=format&fit=crop",
        tech: ["React", "OpenAI", "Node.js", "Supabase"],
        github: "https://github.com",
        demo: "https://demo.com",
        category: "AI / Automation",
        status: "Published",
        date: "2024-02-15",
    },
    {
        id: 3,
        title: "Neural NFT Marketplace",
        description: "A futuristic digital asset marketplace with high-speed transactions and gas optimization.",
        image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&h=500&auto=format&fit=crop",
        tech: ["Solidty", "Ethers.js", "React", "Hardhat"],
        github: "https://github.com",
        demo: "https://demo.com",
        category: "Web3 / Blockchain",
        status: "Draft",
        date: "2024-01-20",
    },
    {
        id: 4,
        title: "FinTrack Dashboard",
        description: "Real-time personal finance tracker with automated bank sync and expense categorization.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
        tech: ["Next.js", "Plaid API", "Prisma", "Chart.js"],
        github: "https://github.com",
        demo: "https://demo.com",
        category: "FinTech",
        status: "Published",
        date: "2023-12-10",
    },
];

export const experience = [
    {
        id: 1,
        title: "Senior Full-Stack Architect",
        company: "Global Tech Frontiers",
        period: "2023 - Present",
        description: "Spearheading engineering for high-traffic enterprise platforms and orchestrating complex cloud-native transitions.",
        icon: React.createElement(Briefcase, { size: 20 }),
    },
    {
        id: 2,
        title: "Core Infrastructure Engineer",
        company: "Innovate Labs",
        period: "2021 - 2023",
        description: "Optimized distributed systems and built internal developer tools that reduced deployment time by 40%.",
        icon: React.createElement(Briefcase, { size: 20 }),
    },
    {
        id: 3,
        title: "Full-Stack Developer",
        company: "Stellar Apps",
        period: "2020 - 2021",
        description: "Delivered conversion-focused web applications and integrated advanced payment processing systems.",
        icon: React.createElement(Briefcase, { size: 20 }),
    },
];

export const education = [
    {
        id: 1,
        title: "M.Sc. in Distributed Systems",
        school: "Elite Engineering Institute",
        period: "2018 - 2022",
        description: "Advanced research in peer-to-peer networks and consensus algorithms.",
        icon: React.createElement(GraduationCap, { size: 20 }),
    },
    {
        id: 2,
        title: "B.Sc. in Computer Science",
        school: "Tech University",
        period: "2014 - 2018",
        description: "Foundational mastery of algorithms, data structures, and compiler design.",
        icon: React.createElement(Award, { size: 20 }),
    },
];

export const aboutContent = {
    badge: "The Architect Behind the Code",
    title: "Merging Art with",
    titleAccent: "Logic.",
    description1: "I am a multi-disciplinary architect based at the intersection of design and technology. My work is defined by a relentless pursuit of excellence and a deep understanding of the user journey.",
    description2: "With over 5 years of experience, I’ve moved beyond simple building—I engineer systems that scale and interfaces that inspire. Every pixel is intentional, and every line of code is optimized for the future.",
    stats: [
        { label: "Years Exp.", value: "05+" },
        { label: "Platforms", value: "24+" },
        { label: "Open Source", value: "10k+" },
    ],
    image: "https://images.unsplash.com/photo-1519085186584-2567df42d8f7?q=80&w=800&h=1000&auto=format&fit=crop",
};

export const ctaContent = {
    title: "Ready to launch your",
    titleAccent: "Next Big Idea?",
    description: "I'm currently opening my calendar for select high- impacto projects. Let's build something that matters.",
    buttonText: "Initiate Project",
};

export const socials = [
    { icon: React.createElement(Github, { size: 20 }), href: "https://github.com", name: "GitHub" },
    { icon: React.createElement(Linkedin, { size: 20 }), href: "https://linkedin.com", name: "LinkedIn" },
    { icon: React.createElement(Twitter, { size: 20 }), href: "https://twitter.com", name: "Twitter" },
    { icon: React.createElement(Instagram, { size: 20 }), href: "https://instagram.com", name: "Instagram" },
];
