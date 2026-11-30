import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, MapPin, Mic } from "lucide-react";
import { CardGrid, ContactBand, EmptyState, FeatureCard, PageHero, PrimaryButton, Reveal, Section, SecondaryButton } from "../../components/Company/Blocks";
import { assetUrl, updatesApi } from "../../lib/api";
import { CONTACT_EMAIL, LINKEDIN_URL } from "../../lib/companyFacts";
import { dayAndMonth, formatRange, isExternal, isUpcoming } from "../../lib/updateDates";
import { usePageTitle } from "../../lib/usePageTitle";

function EventCard({ item, index, past = false }) {
  const date = dayAndMonth(item.item_date);
  return (
    <Reveal delay={Math.min(index, 5) * 0.06}>
      <article
        className={`group flex flex-col gap-5 overflow-hidden rounded-[14px] border bg-white p-5 transition-all duration-500 sm:flex-row sm:p-6 ${
          past ? "border-[#e2e8f0]" : "border-[#d2ddea] hover:-translate-y-1 hover:border-[#36c9c3] hover:shadow-[0_20px_55px_rgba(0,170,167,0.12)]"
        }`}
      >
        {date && (
          <div className={`flex h-[84px] w-[84px] shrink-0 flex-col items-center justify-center rounded-[12px] ${past ? "bg-[#f1f5f4] text-[#6c7d79]" : "bg-[#079b96] text-white"}`}>
            <span className="text-[30px] font-bold leading-none tracking-[-0.04em]">{date.day}</span>
            <span className="mt-1 text-[12px] font-bold tracking-[0.12em]">{date.month}</span>
            <span className="text-[11px] opacity-80">{date.year}</span>
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="text-[21px] font-bold leading-[1.2] tracking-[-0.03em] text-[#050607]">{item.title}</h3>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13.5px] font-semibold text-[#7c879d]">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={15} className="text-[#079b96]" />
              {formatRange(item.item_date, item.end_date)}
            </span>
            {item.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-[#079b96]" />
                {item.location}
              </span>
            )}
          </div>
          {item.summary && <p className="mt-3 whitespace-pre-line text-[14.5px] leading-[1.7] text-[#52645f]">{item.summary}</p>}
          {item.link_url && (
            <a
              href={item.link_url}
              target={isExternal(item.link_url) ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#00aaa7] hover:underline"
            >
              {item.link_label || (past ? "Learn more" : "Event details")}
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        {item.image && (
          <img src={assetUrl(item.image)} alt="" loading="lazy" className="h-40 w-full shrink-0 rounded-[10px] object-cover sm:h-[120px] sm:w-[200px]" />
        )}
      </article>
    </Reveal>
  );
}

export default function Events() {
  usePageTitle("Events");
  const [events, setEvents] = useState(null);

  useEffect(() => {
    let active = true;
    updatesApi
      .listPublic("event")
      .then((res) => active && setEvents(res.data || []))
      .catch(() => active && setEvents([]));
    return () => {
      active = false;
    };
  }, []);

  const upcoming = (events || []).filter(isUpcoming).sort((a, b) => a.item_date.localeCompare(b.item_date));
  const past = (events || []).filter((e) => !isUpcoming(e));

  return (
    <main>
      <PageHero
        label="EVENTS"
        title={["Where to ", { teal: "meet us." }]}
        intro="Conferences, summits, workshops and site visits where the Circulogy team is speaking, exhibiting or taking part. We would be glad to meet you there."
        actions={
          <>
            <PrimaryButton href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Speaking / event invitation")}`}>Invite us to speak</PrimaryButton>
            <SecondaryButton href={LINKEDIN_URL}>Follow on LinkedIn</SecondaryButton>
          </>
        }
      />

      <Section label="UPCOMING" title={["Upcoming ", { teal: "events." }]}>
        {events === null ? (
          <p className="text-[15px] text-[#6c7d79]">Loading…</p>
        ) : upcoming.length > 0 ? (
          <div className="space-y-4">
            {upcoming.map((item, i) => (
              <EventCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState icon={CalendarDays} title="No upcoming events right now">
            New events will be listed here. Follow us on{" "}
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="font-semibold text-[#079b96] hover:underline">
              LinkedIn
            </a>{" "}
            for the latest, or invite us to your event.
          </EmptyState>
        )}
      </Section>

      {past.length > 0 && (
        <Section tint label="PAST" title={["Past ", { teal: "events." }]}>
          <div className="space-y-4">
            {past.map((item, i) => (
              <EventCard key={item.id} item={item} index={i} past />
            ))}
          </div>
        </Section>
      )}

      <Section dark label="BRING US TO YOUR EVENT" title={["What we can ", { teal: "talk about." }]}>
        <CardGrid cols={3}>
          {[
            { title: "Critical mineral security", text: "Why refining, not mining, is where the leverage lies, and how India can build its midstream." },
            { title: "Urban mining & recycling", text: "Recovering lithium, cobalt, nickel and rare earths from batteries, e-waste and magnets." },
            { title: "Policy & EPR", text: "Extended producer responsibility, national missions and what they mean for industry." },
          ].map((topic, i) => (
            <FeatureCard key={topic.title} icon={Mic} title={topic.title} dark index={i}>
              {topic.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <ContactBand
        label="SPEAKING & EVENTS"
        title={["Hosting an ", { teal: "event?" }]}
        text="Invite a Circulogy speaker, request a meeting at an event, or plan a visit. Tell us the date, location and audience."
        subject="Speaking / event invitation"
      />
    </main>
  );
}
