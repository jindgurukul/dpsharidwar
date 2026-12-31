import { MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { site, telHref } from "@/lib/site";

/** Admission enquiry form with the school's contacts beside it. */
export default function EnquirySection({ id, title = "Admission enquiry", className = "" }: { id?: string; title?: string; className?: string }) {
  return (
    <section id={id} className={`container-x scroll-mt-20 ${className}`}>
      <Reveal>
        <div className="grid overflow-hidden rounded-lg border border-sandal-200 bg-white shadow-xl lg:grid-cols-[1fr_1.6fr]">
          <div className="bg-maroon-900 p-8 text-white sm:p-10">
            <Eyebrow light>Admissions Open</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight">{title}</h2>
            <p className="mt-4 text-white/75">Send us your details and the school office will contact you.</p>
            <ul className="mt-8 space-y-4">
              {site.phones.map((p) => (
                <li key={p}>
                  <a href={telHref(p)} className="flex items-center gap-3 font-semibold hover:text-gold-300">
                    <Phone className="h-5 w-5 shrink-0 text-gold-400" /> {p}
                  </a>
                </li>
              ))}
              <li className="flex gap-3 text-white/85">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                <span>{site.address.line1}, {site.address.line2}, {site.address.state}</span>
              </li>
            </ul>
          </div>
          <div className="p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
