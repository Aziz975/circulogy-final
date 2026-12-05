// Building blocks for the company pages (Impact, Investor Relations, News & Press,
// Events, Partnerships), matching the look of the About page.
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "../../lib/companyFacts";

const EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// Heading parts: ["Plain text ", { teal: "highlighted" }, " more"]
function Heading({ parts, dark, className = "" }) {
  return (
    <span className={className}>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{p}</span>
        ) : (
          <span key={i} className={dark ? "text-[#24b6a2]" : "text-[#079b96]"}>
            {p.teal}
          </span>
        )
      )}
    </span>
  );
}

const GRID_DARK =
  "bg-[linear-gradient(to_right,rgba(112,166,158,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(112,166,158,0.07)_1px,transparent_1px)] bg-[size:54px_54px]";
const GRID_LIGHT =
  "bg-[linear-gradient(to_right,#d8ebe7_1px,transparent_1px),linear-gradient(to_bottom,#d8ebe7_1px,transparent_1px)] bg-[size:70px_70px] opacity-40";

export function PageHero({ label, title, intro, actions }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#020b09] px-5 pb-16 pt-14 text-white sm:px-8 md:px-12 md:pb-24 md:pt-20 lg:px-[9.3vw]">
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${GRID_DARK}`} />
      <div aria-hidden="true" className="pointer-events-none absolute -left-[180px] -top-[180px] h-[480px] w-[480px] rounded-full bg-[#0a9d87]/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[170px] -right-[190px] h-[500px] w-[500px] rounded-full bg-[#0b8e7b]/20 blur-[130px]" />

      <div className="relative mx-auto max-w-[1305px]">
        <Reveal>
          <p className="text-[11px] font-bold tracking-[0.2em] text-[#31b7a4] sm:text-[12px]">{label}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 max-w-[980px] text-[40px] font-bold leading-[1.2] tracking-[-0.05em] sm:text-[54px] md:text-[64px] xl:text-[72px]">
            <Heading parts={title} dark />
          </h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-[720px] text-[15px] leading-[1.7] text-[#bdc8c5] sm:text-[18px]">{intro}</p>
          </Reveal>
        )}
        {actions && (
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-4">{actions}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function PrimaryButton({ to, href, children }) {
  const className =
    "group inline-flex h-[56px] items-center justify-center gap-3 rounded-full bg-[#29b6a2] px-8 text-[15px] font-bold text-white shadow-[0_10px_35px_rgba(25,181,160,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#32c3ae]";
  const inner = (
    <>
      {children}
      <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return to ? (
    <Link to={to} className={className}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={className}>
      {inner}
    </a>
  );
}

export function SecondaryButton({ to, href, children, dark = true }) {
  const className = dark
    ? "inline-flex h-[56px] items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.13] px-8 text-[15px] font-semibold text-[#edf2f0] transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.18]"
    : "inline-flex h-[56px] items-center justify-center rounded-full border border-[#079b96] px-8 text-[15px] font-semibold text-[#079b96] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e8f7f7]";
  return to ? (
    <Link to={to} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

export function Section({ label, title, intro, dark = false, tint = false, children, id }) {
  return (
    <section
      id={id}
      className={`relative isolate overflow-hidden px-5 py-16 sm:px-8 md:px-12 md:py-24 lg:px-[9.3vw] ${
        dark ? "bg-[#020b09] text-white" : tint ? "bg-[#f7fbf9] text-[#071111]" : "bg-[#fcfdfd] text-[#071111]"
      }`}
    >
      {(dark || tint) && <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${dark ? GRID_DARK : GRID_LIGHT}`} />}
      <div className="relative mx-auto max-w-[1305px]">
        {(label || title) && (
          <Reveal className="mb-10 max-w-[820px] md:mb-14">
            {label && <p className={`text-[12px] font-bold tracking-[0.2em] ${dark ? "text-[#31b7a4]" : "text-[#079db2]"}`}>{label}</p>}
            {title && (
              <h2 className={`mt-3 text-[32px] font-bold leading-[1.05] tracking-[-0.045em] sm:text-[42px] md:text-[48px] ${dark ? "text-white" : "text-[#050607]"}`}>
                <Heading parts={title} dark={dark} />
              </h2>
            )}
            {intro && <p className={`mt-5 text-[15px] leading-[1.7] sm:text-[17px] ${dark ? "text-[#bdc8c5]" : "text-[#52645f]"}`}>{intro}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

export function CardGrid({ children, cols = 3 }) {
  const grid = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={`grid grid-cols-1 gap-4 md:gap-5 ${grid}`}>{children}</div>;
}

export function FeatureCard({ icon: Icon, title, children, dark = false, index = 0 }) {
  return (
    <Reveal delay={Math.min(index, 5) * 0.06} className="h-full">
      <div
        className={`group h-full rounded-[14px] border p-6 transition-all duration-500 hover:-translate-y-1.5 md:p-7 ${
          dark
            ? "border-white/[0.09] bg-white/[0.03] hover:border-[#24b6a2]/60"
            : "border-[#d2ddea] bg-white hover:border-[#36c9c3] hover:shadow-[0_20px_55px_rgba(0,170,167,0.12)]"
        }`}
      >
        {Icon && (
          <div
            className={`mb-5 flex h-[50px] w-[50px] items-center justify-center rounded-[13px] ${
              dark ? "border border-[#0b5b50] bg-[#073b35] text-[#27b5a2]" : "bg-[#e5f6f5] text-[#079b96]"
            }`}
          >
            <Icon size={23} strokeWidth={1.8} />
          </div>
        )}
        <h3 className={`text-[20px] font-bold leading-tight tracking-[-0.03em] ${dark ? "text-white" : "text-[#050607]"}`}>{title}</h3>
        <div className={`mt-3 text-[14.5px] leading-[1.7] ${dark ? "text-[#aebbb8]" : "text-[#52645f]"}`}>{children}</div>
      </div>
    </Reveal>
  );
}

export function StatCard({ value, label, source, index = 0 }) {
  return (
    <Reveal delay={index * 0.07} className="h-full">
      <div className="flex h-full flex-col rounded-[14px] border border-white/[0.09] bg-white/[0.03] p-6 md:p-7">
        <p className="text-[42px] font-bold leading-none tracking-[-0.05em] text-[#24b6a2] md:text-[50px]">{value}</p>
        <p className="mt-4 text-[15px] leading-[1.55] text-[#e2e9e7]">{label}</p>
        {source && <p className="mt-auto pt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6e7d79]">Source: {source}</p>}
      </div>
    </Reveal>
  );
}

export function Timeline({ items }) {
  return (
    <ol className="relative grid gap-4 md:grid-cols-5 md:gap-3">
      {items.map((item, i) => (
        <Reveal key={`${item.year}-${item.title}`} delay={i * 0.08} className="h-full">
          <li className={`h-full rounded-[14px] border p-5 ${item.done ? "border-[#079b96] bg-white" : "border-dashed border-[#9fcfca] bg-white/60"}`}>
            <span
              className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ${
                item.done ? "bg-[#079b96] text-white" : "bg-[#e5f6f5] text-[#078f8d]"
              }`}
            >
              {item.year}
            </span>
            <h3 className="mt-4 text-[17px] font-bold leading-tight tracking-[-0.02em] text-[#050607]">{item.title}</h3>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-[#52645f]">{item.text}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

// Dark closing band with contact actions.
export function ContactBand({ label = "GET IN TOUCH", title, text, subject }) {
  const mailto = `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return (
    <Section dark>
      <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[720px]">
          <p className="text-[12px] font-bold tracking-[0.2em] text-[#31b7a4]">{label}</p>
          <h2 className="mt-3 text-[32px] font-bold leading-[1.05] tracking-[-0.045em] text-white sm:text-[44px]">
            <Heading parts={title} dark />
          </h2>
          {text && <p className="mt-5 text-[15px] leading-[1.7] text-[#bdc8c5] sm:text-[17px]">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-4">
          <PrimaryButton to="/contactus">Contact us</PrimaryButton>
          <a
            href={mailto}
            className="inline-flex h-[56px] items-center justify-center gap-2.5 rounded-full border border-white/[0.18] bg-white/[0.13] px-7 text-[15px] font-semibold text-[#edf2f0] transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.18]"
          >
            <Mail size={18} />
            {CONTACT_EMAIL}
          </a>
        </div>
      </Reveal>
    </Section>
  );
}

// Empty-state box for lists that have no items yet.
export function EmptyState({ icon: Icon, title, children }) {
  return (
    <Reveal>
      <div className="rounded-[14px] border border-dashed border-[#b9d9d7] bg-[#f5fbfa] px-6 py-12 text-center">
        {Icon && <Icon size={30} className="mx-auto text-[#079b96]" />}
        <h3 className="mt-4 text-[22px] font-bold tracking-[-0.03em] text-[#193c38]">{title}</h3>
        <div className="mx-auto mt-2 max-w-[520px] text-[14.5px] leading-[1.7] text-[#6c7d79]">{children}</div>
      </div>
    </Reveal>
  );
}
