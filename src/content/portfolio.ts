import type { StaticImageData } from "next/image";
import awsDeveloping from "@/assets/badges/aws-cloud-developing.webp";
import awsPractitioner from "@/assets/badges/aws-cloud-practitioner.webp";
import githubFoundations from "@/assets/badges/github-foundations.webp";
import ociFoundations from "@/assets/badges/oci-foundations.webp";
import sugarCubed from "@/assets/sugar-cubed.webp";
import type { SystemName } from "./systems";

/*
 * All the words on the site live in this file.
 *
 * Add a job:              copy an entry in `jobs`.
 * Add a personal project: copy an entry in `personalProjects` or `moreProjects`.
 * Add a case study:       copy an entry in `caseStudies`, then draw its diagram in systems.ts.
 */

/*
 * Client and product names. Each is used in several places on the site.
 * To keep one private, replace it here with a neutral description, such as "a US 401(k) provider".
 * This repository is public, so don't leave the real name behind in a comment.
 */
const names = {
  assistant: "Ask ERISA",
  retirementClient: "Slavic401k",
  portal: "PLASP",
  childCareClient: "PLASP Child Care Services",
};

export const profile = {
  firstName: "Yagna",
  lastName: "Patel",
  title: "AI Software Engineer",
  employer: "Centrilogic",
  location: "Greater Toronto Area",
  statement:
    "I design, build and ship AI systems end to end: the architecture, the retrieval, the testing, the security, and the .NET and Azure backends they run on.",
  about: [
    `At Centrilogic I lead the registration and payments portal for ${names.childCareClient} and build AI platforms for ${names.retirementClient}: a voice and chat assistant that is live today, and a monitoring platform in development.`,
    "I care about testing AI behaviour with evidence, and about software that is secure and maintainable.",
    "Before Centrilogic I automated infrastructure for Sheridan College's labs, consulted for enterprise clients, and was lead developer on an online store that finished runner-up among 70+ teams.",
  ],
  email: "yagna.pattel@gmail.com",
  linkedin: "https://www.linkedin.com/in/yagna--patel",
  github: "https://github.com/Yagna3903",
  resume: "/assets/Yagna_Patel_Resume.pdf",
  siteUrl: "https://yagna3903.github.io/my_portfolio",
};

export interface Fact {
  value: string;
  label: string;
}

/** Shown beside the portrait. Each one has to make sense to someone who isn't technical. */
export const highlights: Fact[] = [
  { value: "98.8%", label: "correct answers from the AI model I selected for a client's live assistant" },
  { value: "10 of 10", label: "prompt-injection attacks blocked in testing" },
  { value: "Top 10", label: "at Hackville 2026, and runner-up among 70+ teams with Sugar Cubed Creations" },
];

export interface Job {
  company: string;
  title: string;
  place?: string;
  /** Inclusive, as YYYY-MM. Leave `end` out for a current job. */
  start: string;
  end?: string;
  points: { lead?: string; text: string }[];
}

export const jobs: Job[] = [
  {
    company: "Centrilogic",
    title: "AI Software Engineer",
    place: "Greater Toronto Area",
    start: "2026-04",
    points: [
      { lead: "Leading a client platform", text: `I lead the registration and payments portal for ${names.childCareClient}, from requirements with the client's team through to release.` },
      { lead: "AI in production", text: `I work on ${names.assistant}, a live voice and chat assistant that answers retirement-plan questions from 10 knowledge bases.` },
      { lead: "AI that uses tools", text: "I'm building the backend that lets an AI assistant work with payroll contribution data, with managed identity and an audit log." },
      { lead: "Evidence before release", text: "I built an evaluation harness that puts every candidate model through the same 111 questions, three times each. The model it selected scored 98.8% correct." },
      { lead: "AI security", text: "I cut a guardrail's false refusals from 8 to 1 in 85 test answers while it still blocked 10 of 10 attacks, and limited retrieval by role and plan." },
      { lead: "Ownership", text: "I turn client requirements into technical decisions, then take features through design, code review, testing, documentation and release preparation." },
    ],
  },
  {
    company: "Sheridan College",
    title: "IT Infrastructure Analyst",
    place: "Oakville",
    start: "2025-09",
    end: "2025-12",
    points: [
      { text: "Automated infrastructure with Terraform and Ansible." },
      { text: "Configured vSphere servers for Big Data labs with 91+ concurrent users." },
      { text: "Tracked 300+ Raspberry Pi devices through their life cycle in Snipe-IT." },
    ],
  },
  {
    company: "Sheridan College",
    title: "IT Infrastructure & DevOps Co-op",
    place: "Oakville",
    start: "2025-04",
    end: "2025-08",
    points: [
      { text: "Built provisioning pipelines with Terraform and Ansible." },
      { text: "Standardized lab images with Packer." },
      { text: "Documented workflows for team onboarding." },
    ],
  },
  {
    company: "MindQuad Solutions Pvt Ltd",
    title: "Associate Technical Consultant Co-op",
    place: "Remote",
    start: "2024-09",
    end: "2024-12",
    points: [
      { text: "Consulted with 7+ enterprise clients on ERP workflows and BI solutions." },
      { text: "Built system modules in AL and rolled out 10+ solutions." },
    ],
  },
  {
    company: "Samskrita Bharati",
    title: "Full-stack Developer Co-op",
    place: "Mississauga",
    start: "2024-01",
    end: "2024-04",
    points: [
      { text: "Fixed 50+ software bugs." },
      { text: "Built interactive 2D applications with React and Tailwind CSS." },
    ],
  },
];

export interface CaseStudy {
  /** Used in the page address, so it never contains a client name. */
  slug: string;
  /** The diagram in systems.ts. */
  system: SystemName;
  tone: "cobalt" | "paper" | "ink";
  name: string;
  kind: string;
  client: string;
  role: string;
  status: string;
  stack: string[];
  summary: string;
  challenge: string;
  facts: Fact[];
  work: { title: string; text: string }[];
  /** An interactive demo to show with the project. */
  demo?: "change-history";
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "voice-chat-assistant",
    system: "assistant",
    tone: "cobalt",
    name: names.assistant,
    kind: "AI voice and chat assistant",
    client: names.retirementClient,
    role: "Model evaluation, guardrail, access control",
    status: "In production",
    stack: [".NET 10", "Azure AI Search", "Azure Voice Live", "Python"],
    summary: `People ask about their retirement plan by voice or chat. ${names.assistant} checks the question, searches only the knowledge that person is allowed to see, and answers from what it finds.`,
    challenge:
      "Retirement plans are detailed, and a wrong answer matters. The assistant has to be accurate, stop attacks without turning away genuine questions, and never show one person content meant for someone else.",
    facts: [
      { value: "98.8%", label: "correct answers from the model I selected" },
      { value: "8 to 1", label: "genuine questions wrongly refused, out of 85 test answers" },
      { value: "10 of 10", label: "prompt-injection attacks blocked" },
      { value: "10", label: "knowledge bases, filtered by role and plan" },
    ],
    work: [
      {
        title: "I let evidence choose the model",
        text: "The assistant needed a replacement model. One good answer proves little, because the same model can answer differently each time. So I built a Python harness that asks every candidate the same 111 questions, three times each. The model it selected scored 98.8% correct.",
      },
      {
        title: "I made the guardrail precise",
        text: "A guardrail can fail in two ways: it can let an attack through, or turn away someone with a genuine question. This one was doing the second, in 8 of 85 test answers. I brought that down to 1, and it still blocked 10 of 10 injection attempts.",
      },
      {
        title: "I put access control inside retrieval",
        text: "The surest way to stop a model repeating something is never to show it. A person's role and plan decide which of the 10 knowledge bases are searched, before the model sees anything.",
      },
      {
        title: "Built for voice and chat",
        text: "People can speak, through Azure Voice Live, or type. A .NET 10 backend runs the assistant, and Azure AI Search finds the source behind each answer.",
      },
    ],
  },
  {
    slug: "child-care-portal",
    system: "portal",
    demo: "change-history",
    tone: "paper",
    name: names.portal,
    kind: "Registration and payments portal",
    client: names.childCareClient,
    role: "Project lead",
    status: "In progress",
    stack: ["C#", "ASP.NET Web Forms", "SQL Server"],
    summary: `The portal where families register for child care and pay for it. I lead the project for ${names.childCareClient}.`,
    challenge:
      "Families rely on their registrations and payments being right. When a record looks wrong, administrators need to see exactly what changed, who changed it and when, instead of guessing.",
    facts: [
      { value: "Lead", label: "from client requirements through to release" },
      { value: "11", label: "SQL Server tables with a change history" },
      { value: "Field by field", label: "who changed it, what changed and when" },
    ],
    work: [
      {
        title: "I lead the project",
        text: "I work directly with the client's team to understand what they need, turn it into technical decisions, and see it through to working software.",
      },
      {
        title: "I own the whole cycle",
        text: "Design, code review, testing, documentation and release preparation are part of my job on this project, not only the code.",
      },
      {
        title: "I gave the data a memory",
        text: "I built field-level change history across 11 SQL Server tables. When someone edits a record, the portal remembers who changed which field, what changed and when.",
      },
      {
        title: "Administrators can answer for themselves",
        text: "If a registration or payment record looks wrong, an administrator opens its history and follows the change back to where it started.",
      },
      {
        title: "One portal for families and staff",
        text: "Families register and pay in the same place where staff look after their records. It runs on C#, ASP.NET Web Forms and SQL Server.",
      },
    ],
  },
  {
    slug: "contribution-monitoring",
    system: "monitoring",
    tone: "ink",
    name: "Contribution Monitoring",
    kind: "AI monitoring for payroll contributions",
    client: names.retirementClient,
    role: "Tool-calling backend, detection rules",
    status: "In development",
    stack: [".NET 10", "Azure OpenAI", "Azure Functions"],
    summary:
      "Detection rules watch payroll contributions to retirement plans. An AI assistant helps the team look into what they find.",
    challenge:
      "Giving an AI model access to financial data is risky. The assistant has to be useful without ever being able to reach data, or take an action, that nobody can account for later.",
    facts: [
      { value: "3 of 5", label: "detection rules built by me" },
      { value: "No stored keys", label: "the backend signs in with managed identity" },
      { value: "Audit log", label: "a record of what the assistant did" },
    ],
    work: [
      {
        title: "The model asks, the backend decides",
        text: "A model that can touch financial data directly is hard to control. So this one can only ask for a tool, and the .NET 10 backend I'm building decides what actually runs.",
      },
      {
        title: "It signs in without passwords",
        text: "The backend uses managed identity to sign in to Azure services, instead of passwords or keys kept in code or settings.",
      },
      {
        title: "A record people can check",
        text: "Audit logging keeps a record of what the assistant did, so a person can review it later.",
      },
      {
        title: "Rules tested on safe data",
        text: "I built 3 of the platform's 5 detection rules and tested them on simulated data, not on real participants.",
      },
    ],
  },
];

export interface Project {
  name: string;
  award?: string;
  text: string;
  stack: string[];
  /** A screenshot on a coloured ground, or one of the drawings in ProjectVisual.tsx. */
  picture: { image: StaticImageData; alt: string; ground: string } | "voice" | "keys";
  links: { label: string; href: string }[];
}

export const personalProjects: Project[] = [
  {
    name: "NeuroBank Guardian",
    award: "Top 10, Hackville 2026",
    text: "An AI banking concierge you talk to, in English or French. Large transactions need your voice to confirm them, and questions like \"How much did I spend on coffee last month?\" are answered from your own transactions.",
    stack: ["Next.js 16", "FastAPI", "GPT-4o", "Azure Speech SDK", "Vector search"],
    picture: "voice",
    links: [{ label: "Code", href: "https://github.com/Yagna3903/NeuroBank-Guardian" }],
  },
  {
    name: "Sugar Cubed Creations",
    award: "Runner-up among 70+ teams",
    text: "An online store for a home bakery that used to take every order through Instagram messages. I was lead full-stack developer and database architect on a team of four.",
    stack: ["Next.js", "TypeScript", "Supabase", "Prisma", "Square payments"],
    picture: { image: sugarCubed, alt: "Home page of the Sugar Cubed Creations online store", ground: "#f3d9d6" },
    links: [
      { label: "Live site", href: "https://sugar-cubed-creations.vercel.app/" },
      { label: "Code", href: "https://github.com/Yagna3903/sugar-cubed-creations" },
    ],
  },
  {
    name: "CloudLAMP Automation",
    text: "One-click deployment of a full LAMP application on AWS. Terraform builds the infrastructure, Ansible configures the servers, and GitHub Actions checks every change.",
    stack: ["Terraform", "Ansible", "AWS", "GitHub Actions"],
    picture: "keys",
    links: [{ label: "Code", href: "https://github.com/Yagna3903/CloudLAMP-Automation" }],
  },
];

export const moreProjects: { name: string; text: string; href: string }[] = [
  { name: "CareerNode", text: "Matches live Toronto-area tech jobs to a resume with LangChain, Gemini and vector search", href: "https://github.com/Yagna3903/CareerNode" },
  { name: "CareerCraft AI", text: "AI tools for resumes, portfolios and interviews, built in 36 hours at BearHacks", href: "https://github.com/Yagna3903/Hackathon-Bearhacks" },
  { name: "Ansible DevOps ToolBox", text: "Reusable roles that set up, secure and deploy to Linux servers", href: "https://github.com/Yagna3903/ansible-devops-toolbox" },
  { name: "Highlander Simulator", text: "A grid-based simulation in C# that records its results in a database", href: "https://github.com/Yagna3903/Highlander-Simulator" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "AI and LLM", items: ["RAG", "Tool calling", "Model evaluation", "Guardrails", "Embeddings", "Azure OpenAI", "Azure AI Foundry", "Azure AI Search"] },
  { group: "Languages", items: ["Python", "C#", "TypeScript", "JavaScript", "Java", "SQL"] },
  { group: "Backend and web", items: [".NET", "ASP.NET Core", "FastAPI", "Spring Boot", "Node.js", "React", "Next.js", "REST APIs", "WebSockets"] },
  { group: "Cloud and DevOps", items: ["Azure", "AWS", "GCP", "Docker", "Terraform", "Bicep", "Ansible", "GitHub Actions", "Application Insights", "KQL"] },
  { group: "Data", items: ["SQL Server", "PostgreSQL", "MySQL", "Cosmos DB", "Supabase", "Spark", "Kafka"] },
];

export const certifications: { name: string; issuer: string; date: string; href: string; badge: StaticImageData }[] = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "Aug 2025", href: "https://www.credly.com/badges/5af3907e-75a5-478d-88d9-19e9e283747c/public_url", badge: awsPractitioner },
  { name: "AWS Academy Cloud Developing", issuer: "Amazon Web Services", date: "Dec 2025", href: "https://www.credly.com/badges/78630d46-5b21-4469-be5c-89ab60cd97b9/public_url", badge: awsDeveloping },
  { name: "OCI Foundations Associate", issuer: "Oracle", date: "Jul 2025", href: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=D129519F5F0E59DAB0C3A40A51151CD65E85E25306E0343C2B418F7C95F2777D", badge: ociFoundations },
  { name: "GitHub Foundations", issuer: "GitHub", date: "Jun 2025", href: "https://www.credly.com/badges/26764cca-f85f-4926-8198-d5261b63c756/public_url", badge: githubFoundations },
];

export const education = {
  school: "Sheridan College",
  program: "Computer Systems Technology",
  focus: "Information Systems Engineering (Software Development)",
  dates: "Sep 2022 to Dec 2025",
};

export const leadership = {
  role: "Director, Board of Directors",
  organization: "Sheridan Student Union",
  dates: "May 2024 to Apr 2025",
  text: "Financial oversight for a non-profit that represents 25,000+ students.",
};
