import { connection } from "next/server";
import AlbumGallery from "@/components/photos/AlbumGallery";
import { getAlbumsWithPhotos, toPhotos } from "@/lib/schoolApi";

// Every album and photo from the admin panel.
export default async function SchoolGallery() {
  await connection(); // never bake the photos (or an API error) into the build

  const albums = await getAlbumsWithPhotos().catch(() => null);
  if (!albums?.length) {
    return (
      <p className="py-10 text-center text-muted">
        {albums ? "Photos will be added soon." : "Photos could not be loaded. Please try again in a few minutes."}
      </p>
    );
  }
  return (
    <AlbumGallery
      albums={albums.map((a) => ({ slug: a.slug, title: a.title, text: a.description ?? "", photos: toPhotos(a) })).filter((a) => a.photos.length > 0)}
    />
  );
}
