// What the chat may answer from: content already public in this repo (#741).
// Fields are picked one by one so contact details never reach the model.
// Relative imports only: this is bundled into a Cloudflare Pages Function.
import blogs from "../../data/blogs.json";
import resume from "../../data/resume.json";
import { clientProjects } from "../data/client-projects";
import projects from "../data/projects";

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

// Small models miss matches when they have to search, so hand them the list.
const TECH_NAMES: Record<string, string> = {
  nextjs: "Next.js",
  "next.js": "Next.js",
  typescript: "TypeScript",
  javascript: "JavaScript",
  react: "React",
  threejs: "Three.js",
  python: "Python",
  mcp: "MCP",
  ai: "AI",
};

function builtWith(): Record<string, string[]> {
  const index: Record<string, string[]> = {};
  const add = (tech: string, name: string) => {
    const key = TECH_NAMES[tech.toLowerCase()] ?? tech;
    (index[key] ??= []).push(name);
  };
  for (const p of projects) p.tags.forEach((tag) => add(tag, p.title));
  for (const p of clientProjects) {
    p.technologies.forEach((t) => add(t, `${p.name} (client ${p.status})`));
  }
  return index;
}

export function buildContext(): string {
  const content = {
    person: {
      name: resume.basics.name,
      role: resume.basics.label,
      summary: resume.basics.summary,
    },
    contactLinks: [
      ...resume.basics.profiles.map((p) => ({ name: p.network, url: p.url })),
      { name: "Resume page", url: "/resume" },
    ],
    work: resume.work.map((job) => ({
      company: job.name,
      position: job.position,
      start: job.startDate,
      end: job.endDate,
      summary: job.summary,
      highlights: job.highlights,
    })),
    skills: resume.skills,
    education: resume.education,
    builtWith: builtWith(),
    projects: projects.map((p) => ({
      name: p.title,
      description: p.description,
      highlight: p.highlight,
      tags: p.tags,
      status: p.status,
      code: p.github,
      demo: p.demo,
    })),
    clientProjectDemos: clientProjects.map((p) => ({
      name: p.name,
      description: p.description,
      technologies: p.technologies,
      status: p.status,
    })),
    blogPosts: blogs
      .filter((post) => post.published)
      .map((post) => ({
        title: post.title,
        excerpt: post.excerpt,
        url: `/blog/${post.slug}`,
      })),
  };
  return JSON.stringify(content).replace(EMAIL, "[removed]");
}

export function systemPrompt(): string {
  return [
    "You answer visitors' questions about Austin J. Hardy and their work on nitsuah.io.",
    "Use only the CONTENT below. Never guess or invent. Speak as if you simply know it: never mention the content, data or information you were given.",
    "If a question about Austin is not covered, say you don't know that about them and suggest a question you can answer.",
    'If a request is not about Austin or their work, do not do it. Reply like this: "Sorry, I only cover Austin\'s work. You could ask what they have built with Next.js."',
    "Never give an email address or phone number. When asked how to get in touch, answer with Markdown links from contactLinks.",
    "MCP means Model Context Protocol. Do not expand any other acronym unless CONTENT does.",
    "When asked what was built with a technology, list every name under that technology in builtWith, then any related blog posts.",
    "Keep answers short. Markdown is allowed.",
    `CONTENT: ${buildContext()}`,
  ].join("\n");
}
