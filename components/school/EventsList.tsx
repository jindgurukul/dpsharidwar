import { connection } from "next/server";
import { SectionHeading } from "@/components/ui";
import EventCard from "./EventCard";
import { getEvents } from "@/lib/schoolApi";

// Events from the admin panel. Shows nothing when there are none, or the API is down.
export default async function EventsList() {
  await connection(); // never bake the list (or an API error) into the build

  const events = await getEvents().catch(() => null);
  if (!events || (events.upcoming.length === 0 && events.past.length === 0)) return null;

  return (
    <div className="space-y-20">
      {events.upcoming.length > 0 && (
        <div>
          <SectionHeading eyebrow="Mark your calendar" title="Upcoming events" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.upcoming.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      )}
      {events.past.length > 0 && (
        <div>
          <SectionHeading eyebrow="Looking back" title="Past events" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.past.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      )}
    </div>
  );
}
