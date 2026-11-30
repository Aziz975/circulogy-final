// Facts used on the company pages (Impact, Investor Relations, Partnerships).
// Everything here is already published elsewhere on the site (About page and Journal articles).
// Update it here when something changes.

export const CONTACT_EMAIL = "info@circulogy.com";
export const LINKEDIN_URL = "https://www.linkedin.com/company/circulogy/";

// Same milestones as About > Our Journey.
export const MILESTONES = [
  {
    year: "2025",
    title: "Founded",
    text: "DPIIT-recognised DeepTech startup incorporated and headquartered in Noida, registered in Meerut, Uttar Pradesh.",
    done: true,
  },
  {
    year: "2026",
    title: "Hub & spoke activated",
    text: "Onboarded an e-waste recycling facility with 20,000+ MT per annum capacity, activating the informal supply chain network for feedstock.",
    done: true,
  },
  {
    year: "2026",
    title: "R&D facility and state MoU",
    text: "Dedicated hydrometallurgical R&D facility under way, and a ₹200 crore MoU signed with the Government of Uttar Pradesh for a lithium-ion and rare earth refinery near Meerut.",
    done: true,
  },
  {
    year: "2027 (proposed)",
    title: "Pilot plant",
    text: "Pre-commercial pilot to validate hydromet recovery of critical minerals and rare earth elements to battery-grade specifications.",
    done: false,
  },
  {
    year: "2028 (proposed)",
    title: "Gigafactory, Meerut",
    text: "India's first integrated critical mineral and rare earth refinery at commercial scale, planned to begin operations in January 2028.",
    done: false,
  },
];

// India's critical mineral challenge, as cited in the Circulogy Journal.
export const INDIA_CHALLENGE = [
  { value: "100%", label: "of India's lithium, cobalt and nickel is imported", source: "FICCI–Deloitte, 2025" },
  { value: "90%+", label: "of India's rare earth magnets come from China", source: "Industry estimates, 2024-25" },
  { value: "14 lakh t", label: "of e-waste formally recorded in India in 2025-26", source: "EPR records" },
  { value: "~1%", label: "of global rare earth demand is met by recycling", source: "UN Global E-waste Monitor" },
];

export const FOUNDERS = [
  { name: "Saeem Rizvi", role: "Founder & CEO", text: "Built and scaled a prior e-waste recycling facility of 30,000 MT/year capacity. Leads recycling operations, material recovery and execution." },
  { name: "Abhishek Tiwari", role: "Co-Founder & COO", text: "20+ years at KPMG in government advisory across 25+ countries. Architected Uttar Pradesh's state startup mission. Leads strategy, government relations and partnerships." },
  { name: "Azeem Rizvi", role: "Co-Founder & CPO", text: "Leads e-waste procurement, output material sales and plant operations across the recycling network." },
];

// National programmes discussed in the Journal.
export const POLICY_TAILWINDS = [
  { title: "National Critical Mineral Mission", text: "Names recycling as a pillar of India's mineral security, with a dedicated stockpiling programme." },
  { title: "₹1,500 crore recycling incentive", text: "Critical mineral recycling scheme launched in October 2025, more than three times oversubscribed." },
  { title: "₹7,280 crore magnet scheme", text: "Targets 6,000 tonnes a year of rare earth magnets, needing roughly 2,000 tonnes a year of NdPr oxide." },
  { title: "EPR for e-waste and batteries", text: "Producer responsibility rules make end-of-life material traceable and channel it to formal recyclers." },
];
