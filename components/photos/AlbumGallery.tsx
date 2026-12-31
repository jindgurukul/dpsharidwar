"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Camera } from "lucide-react";
import PhotoGrid from "./PhotoGrid";
import { photoLoader } from "@/lib/photoLoader";
import type { Album } from "@/lib/photos";

type GalleryAlbum = Omit<Album, "category">;

const ALL = "All";

/** The full photo gallery: album index, album filter, and one feed of photos that loads on scroll. */
export default function AlbumGallery({ albums }: { albums: GalleryAlbum[] }) {
  const [active, setActive] = useState(ALL);
  const feed = useRef<HTMLDivElement>(null);
  const album = albums.find((a) => a.slug === active);

  // "All" takes a photo from each album in turn, so the feed opens with a mix
  const photos = useMemo(() => {
    if (album) return album.photos;
    const longest = Math.max(...albums.map((a) => a.photos.length));
    return Array.from({ length: longest }, (_, i) => albums.flatMap((a) => a.photos[i] ?? [])).flat();
  }, [album, albums]);

  // Albums are linked as /gallery#<slug> from the rest of the site
  useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.slice(1);
      if (!albums.some((a) => a.slug === slug)) return;
      setActive(slug);
      feed.current?.scrollIntoView();
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [albums]);

  const pick = (slug: string) => {
    setActive(slug);
    history.replaceState(null, "", slug === ALL ? window.location.pathname : `#${slug}`);
    feed.current?.scrollIntoView();
  };

  return (
    <>
      {/* Album index */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {albums.map((a) => (
          <button
            key={a.slug}
            type="button"
            onClick={() => pick(a.slug)}
            className="group relative aspect-[4/3] overflow-hidden rounded-md bg-maroon-900"
          >
            <Image src={a.photos[0].src} alt="" loader={a.photos[0].sizes && photoLoader(a.photos[0].sizes)} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
            <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/90 via-maroon-950/20 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-3 text-left text-white">
              <span className="block font-display text-sm font-bold leading-tight sm:text-base">{a.title}</span>
              <span className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-gold-200">
                <Camera className="h-3 w-3" /> {a.photos.length} photo{a.photos.length > 1 ? "s" : ""}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div ref={feed} className="scroll-mt-12 pt-12">
        {/* Filter */}
        <div className="sticky top-12 z-30 -mx-4 bg-sandal-50/90 px-4 py-4 backdrop-blur">
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]" role="tablist">
            {[{ slug: ALL, title: ALL }, ...albums].map((t) => (
              <button
                key={t.slug}
                role="tab"
                aria-selected={active === t.slug}
                onClick={() => pick(t.slug)}
                className={`relative shrink-0 rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ${
                  active === t.slug ? "border-maroon-900 text-white" : "border-maroon-900/15 bg-white text-maroon-900 hover:border-maroon-900"
                }`}
              >
                {active === t.slug && (
                  <motion.span layoutId="album-pill" className="absolute inset-0 rounded-full bg-maroon-900" transition={{ type: "spring", damping: 26, stiffness: 300 }} />
                )}
                <span className="relative">{t.title}</span>
              </button>
            ))}
          </div>
        </div>

        {album && (
          <div className="mt-6 max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-maroon-900 sm:text-4xl">
              <Link href={`/gallery/${album.slug}`} className="hover:text-saffron-600">{album.title}</Link>
            </h2>
            {album.text && <p className="mt-2 text-muted">{album.text}</p>}
          </div>
        )}

        <div className="mt-8">
          <PhotoGrid key={active} photos={photos} title={album?.title} pageSize={24} />
        </div>
      </div>
    </>
  );
}
