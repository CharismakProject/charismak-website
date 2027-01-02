import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";

import { ENERGY_SERVICE_PATH, ENERGY_SERVICE_SUMMARY, ENERGY_SERVICE_TITLE } from "@/lib/energy-service";
import { people, services, type Person, type Project } from "@/app/site-data";
import { publicProjects as fallbackProjects } from "@/lib/content/public-projects";
import { plain, plainPerson, plainProject } from "@/lib/content/plain-words";
import { withRealPictures } from "@/lib/content/real-pictures";
import { rowToSitePicture, type SitePicture } from "@/lib/content/site-pictures";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "https://mxjtxcajzopjahzqwwvf.supabase.co";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim()
  || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  || "sb_publishable_JizsG-ZyFofYCPFCqBTvNQ_Q98ba5Iq";

const publicClient = () => createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});

const strings = (value: unknown) => Array.isArray(value) ? value.map(String).filter(Boolean) : [];

export type ManagedWebsiteProject = Project & { published: boolean; displayOrder: number };
export type ManagedWebsitePerson = Person & { id: string; published: boolean; displayOrder: number };
export type ManagedWebsiteContent = { contentKey: string; section: string; label: string; value: unknown; published: boolean; displayOrder: number };
export type ManagedWebsiteService = { id: string; title: string; description: string; iconKey: string; published: boolean; displayOrder: number; href?: string };
export type ManagedProjectUpdate = {
  id: string;
  projectSlug: string;
  projectTitle: string;
  projectLocation: string;
  title: string;
  summary: string;
  imageUrl: string;
  updateDate: string;
};

const rowToProject = (row: Record<string, unknown>): ManagedWebsiteProject => ({
  slug: String(row.slug ?? ""), title: String(row.title ?? "Untitled project"), heroTitle: row.hero_title ? String(row.hero_title) : undefined,
  publicCategory: String(row.public_category ?? "Charismak Project") as Project["publicCategory"], engagementTag: String(row.engagement_tag ?? "Direct Contract") as Project["engagementTag"],
  role: String(row.role ?? "Main Contractor"), organisation: String(row.organisation ?? "Charismak Project Nigeria Limited"), location: String(row.location ?? "Abuja, Nigeria"), status: String(row.project_status ?? "Ongoing"), client: row.client ? String(row.client) : undefined,
  summary: String(row.summary ?? ""), attribution: String(row.attribution ?? ""), cover: String(row.cover_url ?? ""), heroImages: strings(row.hero_images), images: strings(row.gallery_images), videos: strings(row.videos), services: strings(row.services), featured: Boolean(row.featured), showOnProjectsPage: Boolean(row.published), published: Boolean(row.published), displayOrder: Number(row.display_order ?? 100),
});

const rowToPerson = (row: Record<string, unknown>): ManagedWebsitePerson => ({
  id: String(row.id ?? ""), name: String(row.name ?? ""), role: String(row.role ?? ""), image: String(row.image_url ?? ""), group: String(row.group_name ?? "Supporting Team") as Person["group"], category: String(row.category ?? "Project Delivery"), bio: String(row.bio ?? ""), published: Boolean(row.published), displayOrder: Number(row.display_order ?? 100),
});

const cachedPublishedProjects = unstable_cache(async (): Promise<Project[]> => {
  try {
    const { data, error } = await publicClient().from("website_projects").select("*").eq("published", true).order("display_order", { ascending: true }).order("updated_at", { ascending: false });
    if (error || !data?.length) return fallbackProjects;
    return (data as Record<string, unknown>[]).map(rowToProject);
  } catch {
    return fallbackProjects;
  }
}, ["website-published-projects-v1"], { revalidate: 300, tags: ["website-projects"] });

const cachedPublishedProject = unstable_cache(async (slug: string): Promise<Project | null> => {
  try {
    const { data, error } = await publicClient().from("website_projects").select("*").eq("slug", slug).eq("published", true).maybeSingle();
    if (!error && data) return rowToProject(data as Record<string, unknown>);
  } catch { /* fallback */ }
  return fallbackProjects.find((project) => project.slug === slug) ?? null;
}, ["website-published-project-v1"], { revalidate: 300, tags: ["website-projects"] });

const cachedPublishedPeople = unstable_cache(async (): Promise<Person[]> => {
  try {
    const { data, error } = await publicClient().from("website_people").select("*").eq("published", true).order("display_order", { ascending: true });
    if (error || !data?.length) return people;
    return (data as Record<string, unknown>[]).map(rowToPerson);
  } catch {
    return people;
  }
}, ["website-published-people-v1"], { revalidate: 300, tags: ["website-people"] });

const cachedWebsiteContent = unstable_cache(async (section?: string): Promise<ManagedWebsiteContent[]> => {
  try {
    let query = publicClient().from("website_content").select("*").eq("published", true);
    if (section) query = query.eq("section", section);
    const { data, error } = await query.order("display_order", { ascending: true });
    if (error || !data) return [];
    return (data as Record<string, unknown>[]).map((row) => ({ contentKey: String(row.content_key ?? ""), section: String(row.section ?? ""), label: String(row.label ?? ""), value: row.value, published: Boolean(row.published), displayOrder: Number(row.display_order ?? 100) }));
  } catch {
    return [];
  }
}, ["website-content-v1"], { revalidate: 300, tags: ["website-content"] });

const cachedPublishedProjectUpdates = unstable_cache(async (limit: number): Promise<ManagedProjectUpdate[]> => {
  try {
    const { data, error } = await publicClient()
      .from("website_project_updates")
      .select("id, project_slug, project_title, project_location, title, summary, image_url, update_date")
      .eq("published", true)
      .order("update_date", { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return (data as Record<string, unknown>[]).map((row) => ({
      id: String(row.id ?? ""),
      projectSlug: String(row.project_slug ?? ""),
      projectTitle: String(row.project_title ?? "Project update"),
      projectLocation: String(row.project_location ?? ""),
      title: String(row.title ?? "Project update"),
      summary: String(row.summary ?? ""),
      imageUrl: String(row.image_url ?? ""),
      updateDate: String(row.update_date ?? ""),
    })).filter((item) => item.projectSlug && item.imageUrl);
  } catch {
    return [];
  }
}, ["website-project-updates-v1"], { revalidate: 300, tags: ["website-project-updates"] });

const cachedPublishedServices = unstable_cache(async (): Promise<ManagedWebsiteService[]> => {
  try {
    const { data, error } = await publicClient().from("website_services").select("*").eq("published", true).order("display_order", { ascending: true });
    if (error || !data?.length) throw error || new Error("No managed services");
    return (data as Record<string, unknown>[]).map((row) => ({ id: String(row.id ?? ""), title: String(row.title ?? ""), description: String(row.description ?? ""), iconKey: String(row.icon_key ?? "building"), published: Boolean(row.published), displayOrder: Number(row.display_order ?? 100) }));
  } catch {
    return services.map((service, index) => ({ id: `fallback-${index}`, title: service.title, description: service.description, iconKey: ["building","hardhat","hammer","clipboard","factory","wrench","drafting","home"][index] || "building", published: true, displayOrder: (index + 1) * 10 }));
  }
}, ["website-published-services-v1"], { revalidate: 300, tags: ["website-services"] });

export async function loadPublishedProjects(): Promise<Project[]> {
  return (await cachedPublishedProjects()).map((project) => plainProject(withRealPictures(project)));
}

export async function loadPublishedProject(slug: string): Promise<Project | null> {
  const project = await cachedPublishedProject(slug);
  return project ? plainProject(withRealPictures(project)) : null;
}

export async function loadPublishedPeople(): Promise<Person[]> {
  return (await cachedPublishedPeople()).map((person) => plainPerson(person));
}

export async function loadWebsiteContent(section?: string): Promise<ManagedWebsiteContent[]> {
  return (await cachedWebsiteContent(section)).map((record) => {
    const text = typeof record.value === "string" ? record.value : (record.value as { text?: unknown } | null)?.text;
    return typeof text === "string" && plain(text) !== text ? { ...record, value: { text: plain(text) } } : record;
  });
}

/** The solar service has its own page. It joins the managed list here; a managed service with the same title takes over its wording and position. */
function withEnergyService(list: ManagedWebsiteService[]): ManagedWebsiteService[] {
  if (list.some((service) => service.title === ENERGY_SERVICE_TITLE))
    return list.map((service) => (service.title === ENERGY_SERVICE_TITLE ? { ...service, href: ENERGY_SERVICE_PATH } : service));
  const energy: ManagedWebsiteService = { id: "solar-energy", title: ENERGY_SERVICE_TITLE, description: ENERGY_SERVICE_SUMMARY, iconKey: "sun", published: true, displayOrder: 35, href: ENERGY_SERVICE_PATH };
  return [...list, energy].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function loadPublishedServices(): Promise<ManagedWebsiteService[]> {
  return withEnergyService((await cachedPublishedServices()).map((service) => ({ ...service, description: plain(service.description) })));
}

const cachedPublishedSitePictures = unstable_cache(async (): Promise<SitePicture[]> => {
  try {
    const extended = await publicClient()
      .from("website_project_updates")
      .select("*") // all columns, so video fields appear once their migration is applied
      .eq("published", true)
      .eq("archived", false)
      .order("update_date", { ascending: false })
      .limit(60);
    if (!extended.error && extended.data) return (extended.data as Record<string, unknown>[]).map(rowToSitePicture);
    // Before the Site Pictures migration is applied, fall back to the original columns.
    const basic = await publicClient()
      .from("website_project_updates")
      .select("id, project_slug, project_title, project_location, title, summary, image_url, update_date, published")
      .eq("published", true)
      .order("update_date", { ascending: false })
      .limit(60);
    if (basic.error || !basic.data) return [];
    return (basic.data as Record<string, unknown>[]).map(rowToSitePicture);
  } catch {
    return [];
  }
}, ["website-site-pictures-v1"], { revalidate: 300, tags: ["website-project-updates"] });

/** Published Site Pictures (unordered); use selectSliderPictures for the homepage order. */
export async function loadPublishedSitePictures(): Promise<SitePicture[]> {
  return cachedPublishedSitePictures();
}

export async function loadPublishedProjectUpdates(limit = 6): Promise<ManagedProjectUpdate[]> {
  return cachedPublishedProjectUpdates(Math.max(1, Math.min(limit, 12)));
}
