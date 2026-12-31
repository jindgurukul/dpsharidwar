import { cacheLife } from "next/cache";

// Events and gallery albums added in the jindgurukul admin panel for this website.
// Server only: call it from server components.
const API_URL = (process.env.NEXT_PUBLIC_BASE_API_URL || "https://api.jindgurukul.in/v1").replace(/\/+$/, "");
const WEBSITE = "haridwardps"; // key from the API's src/departments.php

export type SchoolEvent = {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  description: string | null;
  cover_image_full_url?: string;
  image_alt_text: string | null;
  start_date: string;
  start_time: string | null;
  end_date: string;
  end_time: string | null;
  location_name: string | null;
  location_address: string | null;
  location_map_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
};

export type ApiPhoto = {
  public_id: string;
  title: string | null;
  caption: string | null;
  alt_text: string;
  width: number;
  height: number;
  placeholder: string | null;
  display_url: string | null;
  thumbnail_url: string | null;
  srcset: string;
  sizes: { width: number; url: string }[];
  download_url: string;
  can_download?: boolean;
};

export type ApiAlbum = {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  location: string | null;
  event_date: string | null;
  image_count: number;
  cover_image: ApiPhoto | null;
  images?: { data: ApiPhoto[] };
};

// Cached for about a minute. A failed request throws, so errors are never cached.
// Returns null when the item does not exist.
async function apiGet<T>(endpoint: string, filters: Record<string, string>): Promise<T | null> {
  "use cache";
  cacheLife("minutes");

  const query = new URLSearchParams({ department: WEBSITE, ...filters });
  const res = await fetch(`${API_URL}/${endpoint}?${query}`, { signal: AbortSignal.timeout(8000) });
  if (res.status === 404) return null;
  const body = await res.json();
  if (!res.ok || body.status !== true) throw new Error(body.message || `API error ${res.status}`);
  return body.data;
}

export async function getEvents() {
  const [upcoming, past] = await Promise.all([
    apiGet<SchoolEvent[]>("events", { upcoming: "true", limit: "100" }),
    apiGet<SchoolEvent[]>("events", { past: "true", limit: "60" }),
  ]);
  // The API lists the latest first; upcoming events read better soonest first
  return { upcoming: [...(upcoming ?? [])].reverse(), past: past ?? [] };
}

export async function getEvent(slug: string) {
  const events = await apiGet<SchoolEvent[]>("events", { slug, limit: "1" });
  return events?.[0] ?? null;
}

export async function getAlbums() {
  return (await apiGet<ApiAlbum[]>("gallery/index", { platform: "website", limit: "100", sort_by: "sort_order", sort_dir: "asc" })) ?? [];
}

export async function getAlbum(slug: string) {
  return apiGet<ApiAlbum>("gallery/index", { platform: "website", slug, images_limit: "500" });
}

// Every album together with its photos, in the order set in the admin panel
export async function getAlbumsWithPhotos() {
  const albums = await getAlbums();
  const full = await Promise.all(albums.map((a) => getAlbum(a.slug)));
  return full.filter((a) => a !== null);
}

// Photos in the shape the site's photo components use
export function toPhotos(album: ApiAlbum) {
  return (album.images?.data ?? []).filter((p) => p.sizes.length > 0).map((p) => ({
    src: p.display_url!,
    w: p.width,
    h: p.height,
    alt: p.alt_text || p.caption || album.title,
    sizes: p.sizes,
    download: p.can_download ? p.download_url : "",
  }));
}

/* ---------- Formatting ---------- */

export function formatDate(date: string) {
  return new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function eventDates(e: SchoolEvent) {
  const start = formatDate(e.start_date);
  return e.end_date && e.end_date !== e.start_date ? `${start} – ${formatDate(e.end_date)}` : start;
}

export function eventTimes(e: SchoolEvent) {
  const time = (t: string | null) =>
    t
      ? new Date(`1970-01-01T${t}Z`).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })
      : "";
  return [time(e.start_time), time(e.end_time)].filter(Boolean).join(" – ");
}
