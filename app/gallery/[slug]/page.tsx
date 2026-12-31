import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";
import PhotoGrid from "@/components/photos/PhotoGrid";
import { PageHero } from "@/components/ui";
import { photo } from "@/lib/photos";
import { formatDate, getAlbum } from "@/lib/schoolApi";

export async function generateMetadata({ params }: PageProps<"/gallery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const album = await getAlbum(decodeURIComponent(slug)).catch(() => null);
  return { title: album?.title || "Album", description: album?.description || undefined };
}

async function AlbumDetail({ params }: Pick<PageProps<"/gallery/[slug]">, "params">) {
  await connection();
  const { slug } = await params;

  let album;
  try {
    album = await getAlbum(decodeURIComponent(slug));
  } catch {
    return (
      <>
        <PageHero image={photo(54)} eyebrow="Gallery" title="Album" crumbs={[{ label: "Gallery", href: "/gallery" }]} />
        <p className="container-x py-20 text-center text-muted">This album could not be loaded. Please try again in a few minutes.</p>
      </>
    );
  }
  if (!album) notFound();

  const { title } = album;
  const subtitle = [album.event_date && formatDate(album.event_date), album.location].filter(Boolean).join(" · ");
  const photos = (album.images?.data ?? []).filter((p) => p.sizes.length > 0).map((p) => ({
    src: p.display_url!,
    w: p.width,
    h: p.height,
    alt: p.alt_text || p.caption || title,
    sizes: p.sizes,
    download: p.can_download ? p.download_url : "",
  }));

  return (
    <>
      <PageHero image={photo(54)} eyebrow="Gallery" title={title} text={subtitle} crumbs={[{ label: "Gallery", href: "/gallery" }, { label: title }]} />
      <section className="container-x py-20">
        {album.description && <p className="mx-auto mb-12 max-w-3xl whitespace-pre-line text-center text-lg leading-relaxed text-muted">{album.description}</p>}
        <PhotoGrid photos={photos} title={title} limit={24} />
        <div className="mt-14 text-center">
          <Link href="/gallery" className="inline-flex items-center gap-2 px-6 py-3 font-semibold transition rounded-sm bg-maroon-900 text-white hover:bg-maroon-800">
            <ArrowLeft className="h-4 w-4" /> All albums
          </Link>
        </div>
      </section>
    </>
  );
}

export default function AlbumPage({ params }: PageProps<"/gallery/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AlbumDetail params={params} />
    </Suspense>
  );
}
