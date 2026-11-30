import { BatteryCharging, Building2, Cpu, FlaskConical, Handshake, Landmark, Recycle, Truck } from "lucide-react";
import {
  CardGrid,
  ContactBand,
  FeatureCard,
  PageHero,
  PrimaryButton,
  Reveal,
  Section,
  SecondaryButton,
} from "../../components/Company/Blocks";
import { usePageTitle } from "../../lib/usePageTitle";

const PARTNER_TYPES = [
  {
    icon: Recycle,
    title: "Feedstock & collection partners",
    who: "E-waste recyclers, battery collectors, dismantlers and aggregators.",
    text: "Join our hub-and-spoke network. We take spent lithium-ion batteries, black mass, e-waste and NdFeB magnets, with fair pricing and formal, traceable processing.",
  },
  {
    icon: Building2,
    title: "EPR-obligated producers",
    who: "Electronics brands, battery producers, EV makers and importers.",
    text: "Meet your Extended Producer Responsibility obligations with certified, traceable recycling, managed end to end through our EPRSense™ compliance infrastructure.",
  },
  {
    icon: BatteryCharging,
    title: "Offtake partners",
    who: "Cathode and cell manufacturers, magnet makers, EV OEMs and defence users.",
    text: "Secure a domestic, traceable supply of battery-grade critical minerals and rare earth elements, and reduce your exposure to import disruptions.",
  },
  {
    icon: FlaskConical,
    title: "Technology & research partners",
    who: "Universities, research institutes, equipment makers and technology providers.",
    text: "Work with us on hydrometallurgical process development, validation and scale-up, from our R&D facility through to pilot and commercial plant.",
  },
  {
    icon: Landmark,
    title: "Government & policy partners",
    who: "Central and state agencies, industry bodies and development institutions.",
    text: "Collaborate on recycling infrastructure, formalising the informal sector, and connecting domestic recycling with India's critical mineral missions.",
  },
  {
    icon: Handshake,
    title: "Strategic & global partners",
    who: "International manufacturers, investors and trade partners.",
    text: "Build a trusted, non-concentrated source of refined critical minerals through co-investment, technology collaboration and long-term offtake.",
  },
];

const WHY = [
  { icon: Truck, title: "Pan-India reach", text: "A collection network that brings material in from formal and informal channels across the country." },
  { icon: Cpu, title: "Proprietary process", text: "One hydromet process with two output streams: critical minerals from black mass and rare earths from magnets." },
  { icon: Recycle, title: "Traceable by design", text: "Every tonne certified and tracked, so partners can prove where their material went and where it came from." },
  { icon: Landmark, title: "Policy-aligned", text: "DPIIT-recognised and working with the Government of Uttar Pradesh on a refinery near Meerut." },
];

const STEPS = [
  { title: "Get in touch", text: "Tell us who you are and what you are looking for." },
  { title: "Discovery call", text: "We understand your volumes, materials, specifications or goals." },
  { title: "Proposal", text: "We share a partnership model, commercial terms and timelines." },
  { title: "Onboarding", text: "Agreements, compliance documentation and logistics set up." },
];

export default function Partnerships() {
  usePageTitle("Partnerships");

  return (
    <main>
      <PageHero
        label="PARTNERSHIPS"
        title={["Closing India's loop, ", { teal: "together." }]}
        intro="No single company can build a circular critical minerals economy alone. We partner across the value chain, from the people who collect India's waste to the manufacturers who need refined materials."
        actions={
          <>
            <PrimaryButton to="/contactus">Become a partner</PrimaryButton>
            <SecondaryButton href="#partner-types">Ways to partner</SecondaryButton>
          </>
        }
      />

      <Section
        id="partner-types"
        label="WAYS TO PARTNER"
        title={["Who we ", { teal: "work with." }]}
        intro="Whether you have material to recycle, materials to buy, or expertise to share, there is a place for you in the loop."
      >
        <CardGrid cols={3}>
          {PARTNER_TYPES.map((p, i) => (
            <FeatureCard key={p.title} icon={p.icon} title={p.title} index={i}>
              <p className="mb-3 text-[13px] font-semibold text-[#079b96]">{p.who}</p>
              {p.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section dark label="WHY CIRCULOGY" title={["What we ", { teal: "bring." }]}>
        <CardGrid cols={4}>
          {WHY.map((item, i) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title} dark index={i}>
              {item.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section tint label="HOW IT WORKS" title={["Partnering in ", { teal: "four steps." }]}>
        <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08} className="h-full">
              <li className="h-full rounded-[14px] border border-[#d2ddea] bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#079b96] text-[15px] font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-[19px] font-bold tracking-[-0.03em] text-[#050607]">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-[#52645f]">{step.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section label="OUR ECOSYSTEM" title={["In good ", { teal: "company." }]} intro="Organisations across our ecosystem.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 12 }, (_, i) => (
            <Reveal key={i} delay={(i % 6) * 0.04}>
              <div className="flex h-[96px] items-center justify-center rounded-[12px] border border-[#d2ddea] bg-white p-4">
                <img src={`/images/partner${i + 1}.png`} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBand
        label="START A CONVERSATION"
        title={["Let's build ", { teal: "together." }]}
        text="Tell us about your organisation and what you would like to achieve. Our partnerships team will get back to you."
        subject="Partnership enquiry"
      />
    </main>
  );
}
