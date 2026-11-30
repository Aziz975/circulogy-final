import { BatteryCharging, Factory, Leaf, Recycle, ShieldCheck, Users } from "lucide-react";
import {
  CardGrid,
  ContactBand,
  FeatureCard,
  PageHero,
  PrimaryButton,
  Reveal,
  Section,
  SecondaryButton,
  StatCard,
  Timeline,
} from "../../components/Company/Blocks";
import { INDIA_CHALLENGE, MILESTONES } from "../../lib/companyFacts";
import { usePageTitle } from "../../lib/usePageTitle";

const IMPACT_AREAS = [
  {
    icon: ShieldCheck,
    title: "Mineral security for India",
    text: "Recovering lithium, cobalt, nickel, graphite, manganese and rare earth elements at home reduces India's dependence on imports for the materials its EV, energy storage, electronics and defence industries run on.",
  },
  {
    icon: Factory,
    title: "Building the missing midstream",
    text: "Mining is not where the leverage lies; refining is. Our hydrometallurgical refinery turns black mass and NdFeB magnets into battery-grade and spec-grade outputs that manufacturers can actually use.",
  },
  {
    icon: Leaf,
    title: "Lower-carbon materials",
    text: "Recovered metals carry a far smaller footprint than freshly mined ones. Supplying traceable, low-carbon critical minerals helps Indian manufacturers meet the emissions expectations of global buyers.",
  },
  {
    icon: Users,
    title: "Formalising informal recycling",
    text: "India's collectors and dismantlers already recover value from waste. Our hub-and-spoke network connects them to formal, safe processing, improving recovery rates, working conditions and livelihoods.",
  },
  {
    icon: Recycle,
    title: "Less waste, safer handling",
    text: "Spent batteries and e-waste that would otherwise be dumped, burned or exported as low-value scrap are processed responsibly, keeping hazardous material out of landfills and open burning.",
  },
  {
    icon: BatteryCharging,
    title: "Traceable, compliant supply",
    text: "Every tonne of feedstock is tracked and certified through our EPRSense™ compliance infrastructure, giving producers, regulators and buyers confidence in where materials come from.",
  },
];

const LOOP = [
  { step: "01", title: "Collect", text: "Spent lithium-ion batteries, e-waste and NdFeB magnets aggregated through a pan-India network of formal and informal channels." },
  { step: "02", title: "Pre-process", text: "Batteries and devices are safely dismantled into black mass and magnet scrap at partner hubs." },
  { step: "03", title: "Refine", text: "One proprietary hydromet process with two output streams: battery-grade critical minerals and rare earth elements." },
  { step: "04", title: "Return", text: "Refined outputs supplied to cathode makers, cell makers, EV OEMs and defence users, closing India's loop." },
];

export default function Impact() {
  usePageTitle("Our Impact");

  return (
    <main>
      <PageHero
        label="OUR IMPACT"
        title={["Turning India's waste into its ", { teal: "next mine." }]}
        intro="Circulogy recovers the critical minerals and rare earths India's clean energy future runs on. Every battery, motor and device we bring back into the loop is material India no longer has to import, and waste it no longer has to bury."
        actions={
          <>
            <PrimaryButton to="/contactus">Partner with us</PrimaryButton>
            <SecondaryButton to="/about">About Circulogy</SecondaryButton>
          </>
        }
      />

      <Section
        dark
        label="THE CHALLENGE"
        title={["A dependency India ", { teal: "can't afford." }]}
        intro="India is racing to build EVs, batteries, electronics and renewable energy at scale. Almost every critical mineral those industries need is imported, while the same minerals leak out of the country inside discarded products."
      >
        <CardGrid cols={4}>
          {INDIA_CHALLENGE.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </CardGrid>
      </Section>

      <Section
        label="WHERE WE MAKE A DIFFERENCE"
        title={["Impact that ", { teal: "compounds."}]}
        intro="Recovering critical minerals at home creates value at every level: for national security, for industry, for the environment and for the people who collect and process our waste."
      >
        <CardGrid cols={3}>
          {IMPACT_AREAS.map((area, i) => (
            <FeatureCard key={area.title} icon={area.icon} title={area.title} index={i}>
              {area.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section tint label="HOW IT WORKS" title={["Closing ", { teal: "the loop." }]}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {LOOP.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-[14px] border border-[#d2ddea] bg-white p-6">
                <p className="text-[38px] font-bold leading-none tracking-[-0.05em] text-[#079b96]/25">{item.step}</p>
                <h3 className="mt-4 text-[20px] font-bold tracking-[-0.03em] text-[#050607]">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-[#52645f]">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section
        label="PROGRESS"
        title={["From vision to ", { teal: "refinery." }]}
        intro="Our impact grows with each step towards commercial-scale refining. Proposed milestones are marked with a dashed border."
      >
        <Timeline items={MILESTONES} />
      </Section>

      <ContactBand
        label="BE PART OF IT"
        title={["Help us close ", { teal: "India's loop." }]}
        text="Whether you generate end-of-life batteries and e-waste, buy critical minerals, or share our mission, we would like to hear from you."
        subject="Impact partnership enquiry"
      />
    </main>
  );
}
