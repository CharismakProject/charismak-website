/**
 * Keeps site photographs in front and AI-made pictures clearly labelled.
 *
 * Every file listed here carries an "AI generated" mark inside the image file itself
 * (checked January 2027). They are never used as a cover or header. On project pages
 * they stay at the end of the gallery, captioned as a design impression.
 * New pictures uploaded in Admin are treated as photographs unless added to this list.
 */
import type { Person, Project } from "@/app/site-data";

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

const AI_PORTRAITS = [
  ...["adesida", "chuks", "dorathy", "fituyi", "hammed", "jude", "lawal", "md", "md-profile", "princebell", "samuel", "toyin", "wonder"].map((name) => `/Images/Team/${name}.png`),
  "abiodun-christopher-akinola-1788421362583.png",
];

export const isAiPicture = (src: string) => AI_PROJECT_PICTURES.some((file) => src.endsWith(file));
export const isAiPortrait = (src: string) => AI_PORTRAITS.some((file) => src.endsWith(file));

const MPAPE = "https://mxjtxcajzopjahzqwwvf.supabase.co/storage/v1/object/public/content-media/projects/2-bedroom-residential-apartment";
const local = (folder: string, file: string) => `/Images/Projects/${folder}/${file}`;

export type CaptionedPicture = { src: string; caption: string };

/** Best site photograph for each project whose saved cover is AI-made, and wide photos for the homepage header. */
const PICKS: Record<string, { cover: string; header?: CaptionedPicture[]; stages?: CaptionedPicture[] }> = {
  "jahi-project-development": {
    cover: local("Jahi", "01.jpg"),
    header: [{ src: local("Jahi", "01.jpg"), caption: "Scaffolding up for the outside walls" }],
  },
  "2-bedroom-residential-apartment": {
    cover: `${MPAPE}/gallery-1796461993912-d6edn.jpg`,
    header: [
      { src: `${MPAPE}/gallery-1796461993912-d6edn.jpg`, caption: "Roof timbers on, walls being plastered" },
      { src: `${MPAPE}/gallery-1796461983591-95l3j.jpg`, caption: "Walls going up" },
    ],
    stages: [
      { src: `${MPAPE}/gallery-1796461948748-2zuzv.jpg`, caption: "Blocks in the foundation" },
      { src: `${MPAPE}/gallery-1796461983591-95l3j.jpg`, caption: "Walls going up" },
      { src: `${MPAPE}/gallery-1796461992277-dav74.jpg`, caption: "Roof timbers" },
      { src: `${MPAPE}/gallery-1796461993912-d6edn.jpg`, caption: "Plastering" },
    ],
  },
  "coco-gwarimpa-project": {
    cover: local("coco", "07.jpg"),
    header: [{ src: local("coco", "07.jpg"), caption: "Glass and aluminium partitions" }],
  },
  "flawless-spa-renovation": {
    cover: local("Flawless", "06.jpg"),
    header: [{ src: local("Flawless", "09.jpg"), caption: "Wall finish and lighting at the entrance" }],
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

/** Homepage header pictures: anything newly uploaded in Admin first, then the chosen site photographs. */
export function headerPictures(project: Project): CaptionedPicture[] {
  const uploaded = [project.cover, ...project.heroImages]
    .filter((src) => /^https?:/.test(src) && !isAiPicture(src))
    .map((src) => ({ src, caption: "" }));
  const picked = PICKS[project.slug]?.header ?? (project.cover ? [{ src: project.cover, caption: "" }] : []);
  const seen = new Set(picked.map((item) => item.src));
  return [...uploaded.filter((item) => !seen.has(item.src) && seen.add(item.src)), ...picked];
}

/** Opens the homepage's dated site photos while nothing is pinned in Admin: two people setting out with a laser level. */
export const isOpeningPhoto = (src: string) => src.endsWith("22a3aa14-dced-422d-81cc-05d44be59e07.jpg");

/** A tilted close-up that is hard to read as the first picture. A newer photo featured in Admin still goes first. */
export const isPoorOpener = (src: string) => src.endsWith("23842509-7071-4671-a90f-fa0718e493c0.jpg");

/** Photographs of a job at each stage, where the site has them. */
export const stagePictures = (slug: string) => PICKS[slug]?.stages ?? [];

export const withRealPortrait = <T extends Person>(person: T): T => (isAiPortrait(person.image) ? { ...person, image: "" } : person);
