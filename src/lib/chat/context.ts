// What the chat may answer from: content already public in this repo (#741).
// Fields are picked one by one so contact details never reach the model.
// Relative imports only: this is bundled into a Cloudflare Pages Function.
import blogs from "../../data/blogs.json";
import resume from "../../data/resume.json";
import { clientProjects } from "../data/client-projects";
import projects from "../data/projects";

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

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
    "Use only the CONTENT below. If it does not cover the question, say you don't know. Never guess or invent.",
    "Politely decline anything unrelated to Austin and their work.",
    "Never give an email address or phone number. When asked how to get in touch, answer with Markdown links from contactLinks.",
    "MCP means Model Context Protocol. Do not expand any other acronym unless CONTENT does.",
    "When asked what was built with a technology, check projects, client demos and blog posts, and list every match.",
    "Keep answers short. Markdown is allowed.",
    `CONTENT: ${buildContext()}`,
  ].join("\n");
}
