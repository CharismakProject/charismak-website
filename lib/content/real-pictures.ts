/**
 * Keeps site photographs in front.
 *
 * Every file listed here carries an "AI generated" mark inside the image file itself
 * (checked January 2027). They are never used as a cover or header. On project pages
 * they stay at the end of the gallery.
 * New pictures uploaded in Admin are treated as photographs unless added to this list.
 */
import type { Project } from "@/app/site-data";

const AI_PROJECT_PICTURES = [
  "/coco/cover.jpg", "/Flawless/cover.jpg", "/Jahi/cover.jpg", "/Jahi/hero.jpg",
  "/Djibouti/cover.jpg", "/Office/cover.jpg", "/Office/hero.jpg",
  "/architectural-department/cover.jpg", "/architectural-department/hero.jpg",
  "/asokoro/cover.png", "/asokoro/hero.png",
  // Mpape two-bedroom home, uploaded in Admin
  "cover-1796461805695-877lg.jpg", "hero-1796461820217-jl2db.jpg", "hero-1796461824387-kvcr4.jpg",
  "hero-1796461829084-n3c82.jpg", "gallery-1796462419008-xi4mu.jpg", "gallery-1796462423086-cklng.jpg",
  "gallery-1796462424717-lnsyx.jpg", "gallery-1796462426197-3oggo.png",
];

export const isAiPicture = (src: string) => AI_PROJECT_PICTURES.some((file) => src.endsWith(file));

const MPAPE = "https://mxjtxcajzopjahzqwwvf.supabase.co/storage/v1/object/public/content-media/projects/2-bedroom-residential-apartment";
const local = (folder: string, file: string) => `/Images/Projects/${folder}/${file}`;

/** Best site photograph for each project whose saved cover is AI-made. */
const PICKS: Record<string, { cover: string }> = {
  "jahi-project-development": {
    cover: local("Jahi", "01.jpg"),
  },
  "2-bedroom-residential-apartment": {
    cover: `${MPAPE}/gallery-1796461993912-d6edn.jpg`,
  },
  "coco-gwarimpa-project": {
    cover: local("coco", "07.jpg"),
  },
  "flawless-spa-renovation": {
    cover: local("Flawless", "06.jpg"),
  },
  "djibouti-residential-estate": { cover: local("Djibouti", "01.jpg") },
  "office-renovation-cannon": { cover: local("Office", "01.jpg") },
  "architectural-department-building": { cover: local("architectural-department", "01.jpg") },
  "block-of-flats-asokoro": { cover: local("asokoro", "01.png") },
};

/** Same project, with photographs as its cover and header, and AI-made pictures moved to the end of its gallery. */
export function withRealPictures<T extends Project>(project: T): T {
  const all = [...new Set([...project.images, project.cover, ...project.heroImages].filter(Boolean))];
  const ai = all.filter(isAiPicture);
  if (!ai.length) return project;
  const photos = project.images.filter((src) => src && !isAiPicture(src));
  const cover = isAiPicture(project.cover) ? PICKS[project.slug]?.cover ?? photos[0] ?? "" : project.cover;
  const heroes = project.heroImages.filter((src) => src && !isAiPicture(src));
  return { ...project, cover, heroImages: heroes.length ? heroes : [cover].filter(Boolean), images: [...photos, ...ai] };
}
