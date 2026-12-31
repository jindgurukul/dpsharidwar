import type { Metadata } from "next";
import { Suspense } from "react";
import SchoolGallery from "@/components/school/SchoolGallery";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { photo } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of the campus, labs, classrooms, celebrations, national days and activities at Haridwar DPS, Pherupur.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Photo Gallery"
        title="Moments that make memories"
        text="Our campus, classrooms, festivals, national days and activities."
        crumbs={[{ label: "Gallery" }]}
        image={photo(54)}
      />
      <section className="container-x py-20 lg:py-24">
        <SectionHeading eyebrow="Albums" title={<>Browse by <span className="italic text-saffron-500">occasion</span></>} text="Tap an album to jump to it, or pick one below. Click any photo to view it full screen." />
        <div className="mt-12">
          <Suspense fallback={<p className="py-10 text-center text-muted">Loading photos...</p>}>
            <SchoolGallery />
          </Suspense>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
