import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Download, Mail, Newspaper } from "lucide-react";
import { ContactBand, EmptyState, PageHero, PrimaryButton, Reveal, Section, SecondaryButton } from "../../components/Company/Blocks";
import { assetUrl, blogApi, updatesApi } from "../../lib/api";
import { CONTACT_EMAIL } from "../../lib/companyFacts";
import { formatDay, isExternal } from "../../lib/updateDates";
import { usePageTitle } from "../../lib/usePageTitle";

const BOILERPLATE =
  "Circulogy is a DPIIT-recognised DeepTech company building India's first integrated critical mineral and rare earth refinery. Using a proprietary hydrometallurgical process, it recovers battery-grade lithium, cobalt, nickel, graphite and manganese from spent lithium-ion batteries, and rare earth elements from NdFeB magnets, supplying them to India's EV, energy storage, electronics and defence industries. Circulogy is headquartered in Noida, Uttar Pradesh, with a refinery planned near Meerut.";

const BRAND_ASSETS = [
  { label: "Logo (for light backgrounds)", file: "/images/companylogo.png", dark: false },
  { label: "Logo (for dark backgrounds)", file: "/images/logo-white.png", dark: true },
];

function NewsCard({ item, index }) {
  const link = item.link_url;
  const Wrapper = link ? "a" : "div";
  return (
    <Reveal delay={Math.min(index, 5) * 0.06} className="h-full">
      <Wrapper
        {...(link ? { href: link, target: isExternal(link) ? "_blank" : undefined, rel: "noopener noreferrer" } : {})}
        className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#d2ddea] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-[#36c9c3] hover:shadow-[0_20px_55px_rgba(0,170,167,0.12)]"
      >
        {item.image && (
          <div className="aspect-[16/9] overflow-hidden bg-[#eef6f5]">
            <img src={assetUrl(item.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#7c879d]">
            {item.source && <span className="text-[#079b96]">{item.source} · </span>}
            {formatDay(item.item_date)}
          </p>
          <h3 className="mt-3 text-[20px] font-bold leading-[1.2] tracking-[-0.03em] text-[#050607] group-hover:text-[#087f7d]">{item.title}</h3>
          {item.summary && <p className="mt-3 whitespace-pre-line text-[14.5px] leading-[1.7] text-[#52645f]">{item.summary}</p>}
          {link && (
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-[#00aaa7]">
              {item.link_label || "Read more"}
              <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      </Wrapper>
    </Reveal>
  );
}

export default function NewsPress() {
  usePageTitle("News & Press");
  const [news, setNews] = useState(null);
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let active = true;
    updatesApi
      .listPublic("news")
      .then((res) => active && setNews(res.data || []))
      .catch(() => active && setNews([]));
    blogApi
      .listPublished({ limit: 3 })
      .then((res) => active && setArticles(res.data || []))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <PageHero
        label="NEWS & PRESS"
        title={["Circulogy ", { teal: "in the news." }]}
        intro="Announcements, coverage and milestones from Circulogy. For media enquiries, interviews or information, our team is happy to help."
        actions={
          <>
            <PrimaryButton href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Media enquiry")}`}>Media enquiries</PrimaryButton>
            <SecondaryButton href="#press-kit">Press kit</SecondaryButton>
          </>
        }
      />

      <Section label="LATEST NEWS" title={["Announcements & ", { teal: "coverage." }]}>
        {news === null ? (
          <p className="text-[15px] text-[#6c7d79]">Loading…</p>
        ) : news.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {news.map((item, i) => (
              <NewsCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState icon={Newspaper} title="News coming soon">
            We will share announcements and press coverage here. In the meantime, follow us on{" "}
            <a href="https://www.linkedin.com/company/circulogy/" target="_blank" rel="noreferrer" className="font-semibold text-[#079b96] hover:underline">
              LinkedIn
            </a>{" "}
            or read our latest thinking below.
          </EmptyState>
        )}
      </Section>

      {articles.length > 0 && (
        <Section tint label="FROM OUR JOURNAL" title={["Our latest ", { teal: "perspectives." }]}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {articles.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.06} className="h-full">
                <Link
                  to="/blog"
                  className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[#d2ddea] bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-[#36c9c3]"
                >
                  {a.image && (
                    <div className="aspect-[16/9] overflow-hidden bg-[#eef6f5]">
                      <img src={assetUrl(a.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#078f8d]">{a.category}</p>
                    <h3 className="mt-2 text-[19px] font-bold leading-[1.2] tracking-[-0.03em] text-[#050607] group-hover:text-[#087f7d]">{a.title}</h3>
                    {a.description && <p className="mt-2 line-clamp-3 text-[14px] leading-[1.65] text-[#52645f]">{a.description}</p>}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[15px] font-semibold text-[#00aaa7]">
                      Read in the Journal <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section id="press-kit" label="PRESS KIT" title={["Resources for ", { teal: "media." }]}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-[14px] border border-[#d2ddea] bg-white p-6 md:p-7">
              <h3 className="text-[19px] font-bold tracking-[-0.03em] text-[#050607]">About Circulogy</h3>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-[#52645f]">{BOILERPLATE}</p>
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Media enquiry")}`} className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#079b96] hover:underline">
                <Mail size={17} />
                {CONTACT_EMAIL}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-[14px] border border-[#d2ddea] bg-white p-6 md:p-7">
              <h3 className="text-[19px] font-bold tracking-[-0.03em] text-[#050607]">Brand assets</h3>
              <ul className="mt-4 space-y-3">
                {BRAND_ASSETS.map((asset) => (
                  <li key={asset.file} className="flex items-center gap-4">
                    <div className={`flex h-14 w-28 shrink-0 items-center justify-center rounded-lg p-2 ${asset.dark ? "bg-[#020b09]" : "border border-[#d2ddea] bg-white"}`}>
                      <img src={asset.file} alt="" className="max-h-full max-w-full object-contain" />
                    </div>
                    <a href={asset.file} download className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#079b96] hover:underline">
                      <Download size={16} />
                      {asset.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12.5px] leading-[1.6] text-[#7c879d]">Please don't alter, recolour or distort the logo.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <ContactBand
        label="MEDIA ENQUIRIES"
        title={["Writing about ", { teal: "critical minerals?" }]}
        text="We are happy to share our perspective on recycling, refining and India's critical mineral security. Get in touch for interviews, comments or information."
        subject="Media enquiry"
      />
    </main>
  );
}
