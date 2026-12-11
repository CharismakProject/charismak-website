"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";

export type HeaderPicture = { image: string; alt: string; tag: string; projectTitle: string; location: string; href: string };

const STORAGE_KEY = "cx-header-picture";

/**
 * Homepage header: one large still picture (no slider controls). Each page
 * load shows the next picture from every project photo, so repeat
 * visitors see a different one on every refresh. Chosen in the browser, so
 * the cached homepage still changes.
 */
export default function HeaderPictureView({ pictures }: { pictures: HeaderPicture[] }) {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const n = pictures.length;
    if (!n) return;
    let next: number;
    try {
      const last = Number.parseInt(window.localStorage.getItem(STORAGE_KEY) ?? "", 10);
      // First visit: start anywhere; later visits: the next picture in the cycle.
      next = Number.isFinite(last) ? (last + 1) % n : Math.floor(Math.random() * n);
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      next = Math.floor(Math.random() * n); // storage blocked: random each visit
    }
    setIndex(next);
  }, [pictures.length]);

  const picture = index === null ? null : pictures[index];

  return (
    <div className="bg-[var(--cx-void)] text-white">
      <div className="relative h-[52vh] min-h-[300px] w-full overflow-hidden bg-[var(--cx-deep)] md:h-[68vh]">
        {picture ? (
          <Image
            key={picture.image}
            src={picture.image}
            alt={picture.alt}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="cx-header-in object-cover"
          />
        ) : null}
      </div>
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center border-b border-white/10 px-5 py-4 md:px-8">
        {picture ? (
          <Link href={picture.href} className="cx-caption-in block min-w-0 hover:text-[var(--cx-gold-bright)]">
            <p className="truncate text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--cx-gold-bright)]">
              {picture.tag}<MapPin className="mb-0.5 ml-2 mr-1 inline h-3.5 w-3.5" />{picture.location}
            </p>
            <p className="mt-1 truncate text-base font-semibold md:text-lg">{picture.projectTitle}</p>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
