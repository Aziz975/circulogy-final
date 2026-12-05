import React from "react";

const leftServices = [
  {
    number: "01",
    title: "EPR Registration & Compliance",
    description:
      "CPCB portal registration, PRO tie-ups, target-setting and compliance management. Always audit-ready.",
  },
  {
    number: "02",
    title: "EPR Certificate Procurement",
    description:
      "Verified EPR credits sourced from CPCB-registered recyclers and transferred directly to your CPCB account  traceable, pan-India.",
  },
  {
    number: "03",
    title: "Material Takeback & Reverse Logistics",
    description:
      "EPR-linked collection from dealer, retail and enterprise networks  from first-mile pickup to documented delivery at processing facilities, under a verifiable chain of custody.",
  },
];

const rightServices = [
  {
    number: "04",
    title: "Data Management & Regulatory Reporting",
    description:
      "Real-time compliance dashboards, credit inventory tracking and annual return filing  managed through EPRSense™. Every deadline met, every filing accurate.",
  },
  {
    number: "05",
    title: "Regulatory Advisory",
    description:
      "Continuous monitoring of CPCB notifications, MoEFCC rule changes and amended targets  translated into actionable compliance steps before they become obligations.",
  },
];

const stats = [
  {
    label: "SUSTAINABLE EVENTS",
    value: "50",
    suffix: "+",
    description:
      "Green and sustainable events delivered across India",
  },
  {
    label: "COMMUNITY REACH",
    value: "2L",
    suffix: "+",
    description:
      "People reached through IEC and green programs",
  },
  {
    label: "EPR COVERAGE",
    value: "5",
    suffix: "+",
    description:
      "EPR waste categories managed across India",
  },
  {
    label: "COMPLIANCE",
    value: "100%",
    suffix: "+",
    description:
      "Compliance audit pass rate across all clients",
  },
];

function ServiceItem({ number, title, description }) {
  return (
    <div className="group flex cursor-default gap-[14px] py-[17px] sm:gap-[17px] sm:py-[18px]">
      {/* Number + line */}
      <div className="flex shrink-0 items-start gap-[5px]">
        <span className="text-[20px] font-medium leading-[15px] text-[#36aaa0] sm:text-[20px]">
          {number}
        </span>
        <span className="mt-[3px] h-[69px] w-[1px] bg-[#8ccfc5] sm:h-[69px]" />
      </div>

      {/* Content */}
      <div className="relative top-[-7px] min-w-0 flex-1">
        <h3 className="text-[20px] font-bold leading-[1.4] tracking-[-0.15px] text-[#171d1b] sm:text-[20px]">
          {title}
        </h3>
        <p className="mt-[10px] max-w-[520px] text-[15px] font-normal leading-[1.65] text-[#78817c] sm:text-[15px]">
          {description}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   COMPLIANCE CARD
========================================================= */

function ComplianceCard() {
  return (
    <div className="group relative flex min-h-[112px] flex-col justify-center overflow-hidden rounded-[13px] bg-[#dcefeb] px-5 py-4 sm:min-h-[113px] sm:px-5">
      <p className="relative z-10 text-[12px] font-extrabold uppercase tracking-[1.3px] text-[#286c67]">
        EPRSense™ Compliance Intelligence
      </p>

      <h3 className="relative z-10 mt-[10px] text-[14px] font-bold leading-[1.3] tracking-[-0.3px] text-[#15201d] sm:text-[15px]">
        One operating view.
        <br />
        Every obligation visible.
      </h3>

      <p className="relative z-10 mt-[10px] text-[13px] font-normal text-[#73817b]">
        Dashboards · Credits · Returns · Alerts
      </p>
    </div>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({ label, value, suffix, description }) {
  return (
    <div className="group relative flex min-h-[175px] cursor-default flex-col overflow-hidden rounded-[15px] border border-white/20 bg-white/[0.12] px-[15px] py-[17px] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:min-h-[193px] sm:px-[17px] sm:py-[19px] lg:min-h-[193px]">
      {/* Label */}
      <p className="relative z-10 text-[10px] font-bold uppercase tracking-[1.3px] text-[#a7d7cf] sm:text-[12px]">
        {label}
      </p>

      {/* Value */}
      <div className="relative z-10 mt-[15px] flex items-baseline text-white">
        <span className="text-[40px] font-normal leading-none tracking-[-1.5px] sm:text-[40px] lg:text-[42px]">
          {value}
          {suffix}
        </span>
      </div>

      {/* Underline */}
      <div className="relative z-10 mt-[12px] h-[2px] w-[27px] rounded-full bg-[#8ccfc5]" />

      {/* Description */}
      <p className="relative z-10 mt-[15px] max-w-[145px] text-[14px] font-normal leading-[1.6] text-[#d4e8e3] sm:text-[14px]">
        {description}
      </p>
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function EprServices() {
  return (
    <section className="w-full overflow-hidden bg-[#00504c] pb-5 pt-0 sm:pb-6">
      <div className="mx-auto max-w-full">
        {/* Main service panel */}
        <div className="rounded-b-none rounded-t-[18px] bg-[#f8f8f4] px-5 pb-6 pt-8 sm:rounded-t-[22px] sm:px-7 sm:pb-7 sm:pt-9 lg:px-[60px] lg:pb-[30px] lg:pt-[39px]">
          {/* Header */}
          <div className="mb-[12px] flex items-center justify-between">
            <h2 className="text-[14px] font-extrabold uppercase tracking-[1.5px] text-[#286e68] sm:text-[12px]">
              What This Service Covers
            </h2>
          </div>

          {/* Service grid */}
          <div className="grid grid-cols-1 gap-x-16 text-lg md:grid-cols-2 md:gap-x-20 md:text-xl lg:gap-x-[75px] lg:text-2xl">
            {/* Left column */}
            <div className="flex flex-col">
              {leftServices.map((service, index) => (
                <div
                  key={service.number}
                  className={index < 2 ? "border-b border-[#e5e8e2]" : ""}
                >
                  <ServiceItem {...service} />
                </div>
              ))}
            </div>

            {/* Right column */}
            <div className="flex flex-col">
              {rightServices.map((service, index) => (
                <div
                  key={service.number}
                  className={index === 0 ? "border-b border-[#e5e8e2]" : ""}
                >
                  <ServiceItem {...service} />
                </div>
              ))}

              {/* Intelligence card */}
              <div className="mt-1 pb-0 pt-2 sm:pt-3">
                <ComplianceCard />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="grid grid-cols-2 gap-3 px-2 pt-[14px] sm:gap-4 sm:px-3 sm:pt-[15px] lg:grid-cols-4 lg:gap-[16px] lg:px-[13px] lg:pt-[14px]">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
