import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { settingsApi } from "../lib/api";
import { DEFAULT_POLICIES, POLICY_ORDER } from "../lib/policyDefaults";
import { RichText } from "../lib/richText";

// One request per page load, shared by all policy pages.
let policiesPromise = null;
const loadPolicies = () => {
  if (!policiesPromise) {
    policiesPromise = settingsApi
      .getPublicKey("policies")
      .then((res) => res.data?.policies || {})
      .catch(() => {
        policiesPromise = null;
        return {};
      });
  }
  return policiesPromise;
};

const formatUpdated = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return "";
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
};

// /policies/privacy, /policies/terms, /policies/cookies, /policies/disclaimer, /policies/accessibility
export default function PolicyPage() {
  const { slug } = useParams();
  const [saved, setSaved] = useState({});

  useEffect(() => {
    let active = true;
    loadPolicies().then((data) => active && setSaved(data));
    return () => {
      active = false;
    };
  }, []);

  const policy = DEFAULT_POLICIES[slug] ? { ...DEFAULT_POLICIES[slug], ...(saved[slug] || {}) } : null;

  const title = policy?.title;
  useEffect(() => {
    if (title) document.title = `${title} | Circulogy`;
  }, [title]);

  if (!policy) return <Navigate to="/" replace />;

  const updated = formatUpdated(policy.updated);

  return (
    <main className="min-h-screen bg-[#fcfdfd]">
      <section className="border-b border-[#d5dfea] bg-[#f5fbfa] px-4 py-12 sm:px-6 md:px-8 md:py-16 lg:px-10 xl:px-[72px]">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#079db2]">Policies</p>
          <h1 className="mt-2 text-[clamp(36px,5vw,60px)] font-bold leading-[1.02] tracking-[-0.05em] text-[#050607]">{policy.title}</h1>
          {updated && <p className="mt-4 text-[14px] font-semibold text-[#6c7d79]">Last updated: {updated}</p>}
        </div>
      </section>

      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-10 sm:px-6 md:px-8 md:py-14 lg:grid-cols-[230px_1fr] lg:px-10 xl:px-0">
        <nav aria-label="Policies" className="lg:sticky lg:top-6 lg:self-start">
          <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
            {POLICY_ORDER.map((key) => {
              const active = key === slug;
              return (
                <li key={key} className="shrink-0">
                  <Link
                    to={`/policies/${key}`}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-[14px] font-semibold transition lg:rounded-lg ${
                      active ? "bg-[#079b96] text-white" : "bg-[#e8f7f7] text-[#17284a] hover:text-[#078f8d] lg:bg-transparent lg:hover:bg-[#e8f7f7]"
                    }`}
                  >
                    {(saved[key]?.title || DEFAULT_POLICIES[key].title).replace(/ Statement$/, "")}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="min-w-0 max-w-[780px]">
          <RichText text={policy.content} className="break-words text-[15px] leading-[1.85] text-[#43534f] sm:text-[16px]" />
        </article>
      </div>
    </main>
  );
}
