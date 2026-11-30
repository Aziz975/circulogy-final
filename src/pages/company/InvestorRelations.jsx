import { Link } from "react-router-dom";
import { Building2, FileText, Gauge, Landmark, Layers, Mail, Recycle, Target, UserRound } from "lucide-react";
import {
  CardGrid,
  ContactBand,
  FeatureCard,
  PageHero,
  PrimaryButton,
  Reveal,
  Section,
  SecondaryButton,
  Timeline,
} from "../../components/Company/Blocks";
import { CONTACT_EMAIL, FOUNDERS, MILESTONES, POLICY_TAILWINDS } from "../../lib/companyFacts";
import { usePageTitle } from "../../lib/usePageTitle";

const THESIS = [
  {
    icon: Target,
    title: "A strategic, under-served gap",
    text: "Power in critical minerals sits in refining, not mining. India imports nearly all of its lithium, cobalt and nickel and most of its rare earth magnets, yet has very little refining capacity of its own.",
  },
  {
    icon: Recycle,
    title: "Feedstock that already exists",
    text: "End-of-life batteries, electronics and motors are accumulating in India's cities today. Recycled feedstock is concentrated, available now, and builds the same refining capability needed for mined ore.",
  },
  {
    icon: Layers,
    title: "Two output streams, one process",
    text: "A single proprietary hydrometallurgical process produces battery-grade critical minerals from black mass and rare earth elements from NdFeB magnets, serving the EV, storage, electronics and defence markets.",
  },
  {
    icon: Gauge,
    title: "Built-in feedstock network",
    text: "A hub-and-spoke model, starting with an onboarded e-waste facility of 20,000+ MT per annum capacity, secures supply through formal and informal collection channels across India.",
  },
  {
    icon: Landmark,
    title: "Policy momentum",
    text: "National missions, incentive schemes and producer responsibility rules are aligning behind domestic recycling and refining, with Uttar Pradesh leading on recycling investment.",
  },
  {
    icon: UserRound,
    title: "An operator-led team",
    text: "Founders who have built and run recycling plants, and who have shaped government industrial and startup policy.",
  },
];

export default function InvestorRelations() {
  usePageTitle("Investor Relations");

  return (
    <main>
      <PageHero
        label="INVESTOR RELATIONS"
        title={["Investing in India's critical mineral ", { teal: "independence." }]}
        intro="Circulogy is building India's first integrated critical mineral and rare earth refinery, fed by the country's own end-of-life batteries, electronics and magnets. We welcome conversations with investors who share our long-term view."
        actions={
          <>
            <PrimaryButton href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Investor enquiry")}`}>Contact investor relations</PrimaryButton>
            <SecondaryButton to="/blog">Read our thinking</SecondaryButton>
          </>
        }
      />

      <Section
        label="THE OPPORTUNITY"
        title={["Why ", { teal: "Circulogy." }]}
        intro="The countries that refine critical minerals, not just the ones that mine them, will lead the clean energy economy. We are building that refining capability in India, starting with material India already holds."
      >
        <CardGrid cols={3}>
          {THESIS.map((item, i) => (
            <FeatureCard key={item.title} icon={item.icon} title={item.title} index={i}>
              {item.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section dark label="TAILWINDS" title={["Policy is moving ", { teal: "our way." }]}>
        <CardGrid cols={4}>
          {POLICY_TAILWINDS.map((item, i) => (
            <FeatureCard key={item.title} title={item.title} dark index={i}>
              {item.text}
            </FeatureCard>
          ))}
        </CardGrid>
      </Section>

      <Section
        tint
        label="MILESTONES"
        title={["Our ", { teal: "roadmap." }]}
        intro="Milestones marked as proposed are plans, and timelines may change."
      >
        <Timeline items={MILESTONES} />
      </Section>

      <Section label="LEADERSHIP" title={["Built by people who have been ", { teal: "in the trenches." }]}>
        <CardGrid cols={3}>
          {FOUNDERS.map((f, i) => (
            <FeatureCard key={f.name} icon={UserRound} title={f.name} index={i}>
              <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.1em] text-[#079b96]">{f.role}</p>
              {f.text}
            </FeatureCard>
          ))}
        </CardGrid>
        <Reveal className="mt-8">
          <Link to="/about" className="text-[15px] font-semibold text-[#079b96] hover:underline">
            Meet the team on our About page →
          </Link>
        </Reveal>
      </Section>

      <Section tint label="COMPANY INFORMATION" title={["At a ", { teal: "glance." }]}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: Building2, label: "Headquarters", value: "Noida, Uttar Pradesh" },
            { icon: Building2, label: "Registered office", value: "Meerut, Uttar Pradesh" },
            { icon: FileText, label: "Recognition", value: "DPIIT-recognised DeepTech startup" },
            { icon: Landmark, label: "Planned refinery", value: "Near Meerut, Uttar Pradesh" },
            { icon: Gauge, label: "Commercial operations (planned)", value: "January 2028" },
            { icon: Mail, label: "Investor enquiries", value: CONTACT_EMAIL },
          ].map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <div className="flex items-center gap-4 rounded-[14px] border border-[#d2ddea] bg-white p-5">
                <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[12px] bg-[#e5f6f5] text-[#079b96]">
                  <item.icon size={21} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7c879d]">{item.label}</p>
                  <p className="mt-1 truncate text-[15px] font-semibold text-[#050607]">{item.value}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8">
          <p className="max-w-[900px] text-[13px] leading-[1.7] text-[#7c879d]">
            Circulogy is a privately held company. Nothing on this page is an offer or solicitation to buy or sell
            securities. Statements about plans and timelines are forward-looking and may change. See our{" "}
            <Link to="/policies/disclaimer" className="font-semibold text-[#079b96] hover:underline">
              Disclaimer
            </Link>
            .
          </p>
        </Reveal>
      </Section>

      <ContactBand
        label="INVESTOR ENQUIRIES"
        title={["Let's ", { teal: "talk." }]}
        text="For investment discussions or more information about Circulogy, write to us and our leadership team will get back to you."
        subject="Investor enquiry"
      />
    </main>
  );
}
