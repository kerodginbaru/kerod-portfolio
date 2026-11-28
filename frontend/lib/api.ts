// Static frontend data source. The public portfolio intentionally has no
// backend dependency and reads from lib/fallback-data.ts.

import type {
  BlogPost,
  ContactPayload,
  Education,
  Experience,
  Project,
  Service,
  SiteSettings,
  SkillCategory,
  SocialLink,
} from "@/types";
import * as fallback from "./fallback-data";

export async function getProjects(): Promise<Project[]> {
  return fallback.projects;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return fallback.projects.filter((p) => p.featured);
}

export async function getProject(slug: string): Promise<Project | null> {
  return fallback.projects.find((p) => p.slug === slug) ?? null;
}

export async function getServices(): Promise<Service[]> {
  return fallback.services;
}

export async function getSkillCategories(): Promise<SkillCategory[]> {
  return fallback.skillCategories;
}

export async function getExperience(): Promise<Experience[]> {
  return fallback.experience;
}

export async function getEducation(): Promise<Education[]> {
  return fallback.education;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return fallback.siteSettings;
}

export async function getSocialLinks(): Promise<SocialLink[]> {
  return fallback.socialLinks;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return [];
}

export async function submitContact(
  payload: ContactPayload
): Promise<{ ok: boolean; message: string; errors?: Record<string, string[]> }> {
  const subject = encodeURIComponent(payload.subject);
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}${payload.phone ? `\nPhone: ${payload.phone}` : ""}\n\n${payload.message}`
  );
  window.location.href = `mailto:kerodhope@gmail.com?subject=${subject}&body=${body}`;
  return { ok: true, message: "Opening your email app..." };
}
