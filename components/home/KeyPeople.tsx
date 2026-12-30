import Image from "next/image";
import rakeshVats from "@/public/important/Rakesh vats manager Gurukul Vidyapeeth.jpeg";
import deepikaJain from "@/public/important/Deepika Jain coordinator junior wing.jpeg";
import Reveal from "../Reveal";
import { Corners, Divider, Mandala } from "../Sacred";
import { SectionHeading } from "../ui";

// `crop` frames each face at a similar size and position inside the arch.
const people = [
  { name: "Rakesh Vats", role: "Manager", unit: "Gurukul Vidyapeeth", img: rakeshVats, crop: "object-[93%_50%]" },
  { name: "Deepika Jain", role: "Coordinator", unit: "Junior Wing", img: deepikaJain, crop: "origin-[50%_8%] scale-[1.35] object-[54%_0%]" },
];

/** Homepage portraits of the school's manager and junior wing coordinator. */
export default function KeyPeople() {
  return (
    <section className="relative overflow-hidden bg-maroon-900 py-20 text-white lg:py-28">
      <div className="absolute inset-0 bg-jali-dark" />
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[56rem] w-[56rem] -translate-x-1/2 -translate-y-1/2 text-gold-400/10" />
      <div className="container-x relative">
        <SectionHeading
          center
          light
          eyebrow="Our Guiding Team"
          title={<>The people who <span className="italic text-gold-300">lead with care</span></>}
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-10 md:grid-cols-2 lg:gap-14">
          {people.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12} className="mx-auto w-full max-w-sm">
              <figure className="relative h-full border border-gold-400/40 bg-maroon-950/50 p-6 shadow-xl shadow-black/30 sm:p-8">
                <Corners className="text-gold-400/70" size="h-8 w-8" />
                <div className="arch-tall border-2 border-gold-400 p-2">
                  <div className="arch-tall relative aspect-[4/5] overflow-hidden bg-sandal-100">
                    <Image src={p.img} alt={`${p.name}, ${p.role}, ${p.unit}`} fill sizes="(min-width: 640px) 440px, 120vw" className={`object-cover ${p.crop}`} />
                  </div>
                </div>
                <figcaption className="pt-6 text-center">
                  <h3 className="font-display text-3xl font-bold text-gold-200">{p.name}</h3>
                  <Divider className="mx-auto mt-2 w-32 text-gold-400" />
                  <p className="mt-3 font-cinzel text-sm font-bold uppercase tracking-[0.2em] text-gold-400">{p.role}</p>
                  <p className="mt-1 text-white/75">{p.unit}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
