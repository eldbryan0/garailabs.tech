export type Project = {
  slug: "gaia" | "agrivil" | "knust-bazaar";
  number: string;
  name: string;
  category: string;
  year: string;
  status: string;
  tagline: string;
  summary: string;
  hero: string;
  gallery: [string, string];
  challenge: string;
  approach: string;
  architecture: string[];
  outcomes: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
  next: { name: string; slug: string };
};

export const projects: Record<Project["slug"], Project> = {
  gaia: {
    slug: "gaia",
    number: "01",
    name: "GAIA Organism",
    category: "Quantitative machine learning",
    year: "2025—26",
    status: "Active milestone M3",
    tagline: "An autonomous market-research organism that only acts when the evidence clears the gate.",
    summary:
      "A triple-barrier directional outcome specialist for BTC and Gold, combining event-driven sampling, conformal prediction, and strict temporal validation.",
    hero: "/assets/backup/project-carousel/photo-1620641788421-7a1c342ea42e.jpg",
    gallery: [
      "/assets/backup/project-carousel/photo-1618005182384-a83a8bd57fbe.jpg",
      "/assets/backup/project-carousel/photo-1634017839464-5c339ebe3cb4.jpg",
    ],
    challenge:
      "Financial time series carry overwhelming tick noise, regime shifts, and overlap leakage. Conventional predictive models can look accurate in backtests and decay quickly once exposed to live market structure.",
    approach:
      "GAIA treats a forecast as a conditional evidence problem. CUSUM-filtered events reduce the stream to meaningful structural changes; purged and embargoed walk-forward validation protects the temporal boundary; conformal bounds decide whether a signal is allowed through.",
    architecture: [
      "CUSUM event detection filters stationary tick noise before any model sees a sample.",
      "Purged and embargoed validation removes overlap leakage from the training and evaluation windows.",
      "Quarter-Kelly allocation converts passing evidence into a bounded position rather than an unbounded bet.",
      "Memory-pinned ROCm inference on AMD MI300X accelerators targets sub-15ms response.",
    ],
    outcomes: [
      "Signals publish at least 30 minutes ahead of structural volatility shifts.",
      "The model targets greater than 90% directional precision rather than optimizing accuracy alone.",
      "Purged cross-validation prevents temporal lookahead contamination.",
      "Memory-pinned ROCm inference targets response below 15ms on AMD MI300X.",
    ],
    metrics: [
      { value: ">90%", label: "Precision target" },
      { value: "≥ 30 min", label: "Lead-time law" },
      { value: "< 15ms", label: "Inference target" },
    ],
    stack: ["PyTorch", "ROCm", "AMD MI300X", "CUSUM filtering", "Conformal prediction"],
    next: { name: "AgriVil Market", slug: "agrivil" },
  },
  agrivil: {
    slug: "agrivil",
    number: "02",
    name: "AgriVil Market",
    category: "Agricultural logistics",
    year: "2025—26",
    status: "Live marketplace",
    tagline: "A direct route from Ghana’s smallholder farms to the communities that need the harvest.",
    summary:
      "A campus agricultural marketplace that aggregates daily produce, coordinates pooled fulfillment, and returns value directly to participating farms.",
    hero: "/assets/backup/project-carousel/hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png",
    gallery: [
      "/assets/backup/project-carousel/hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png",
      "/assets/backup/project-carousel/hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png",
    ],
    challenge:
      "Campus students in Ghana face inflated food prices and multi-day transit delays, while regional smallholder farms capture only a small share of the value they create.",
    approach:
      "AgriVil removes the broker layer from the operating model. Farms publish harvest availability, students order in pooled residence-hall batches, and one fulfillment window carries the produce from the morning harvest to campus.",
    architecture: [
      "Daily harvest schedules aggregate supply across more than 45 smallholder farms.",
      "Mobile-first ordering groups demand by campus residence and delivery window.",
      "Digital payout records return produce value directly to the partner farm.",
      "The target operating model completes harvest-to-doorstep delivery in under 24 hours.",
    ],
    outcomes: [
      "Direct partnerships with 45+ smallholder farms across Ghana.",
      "25% to 35% average food-bill savings for university campus residents.",
      "Sub-24-hour fulfillment from the morning harvest to student residence.",
      "A mobile pooled-ordering model built for low-bandwidth access.",
    ],
    metrics: [
      { value: "45+", label: "Partner farms" },
      { value: "< 24h", label: "Harvest to door" },
      { value: "25–35%", label: "Average savings" },
    ],
    stack: ["React", "TypeScript", "Node.js", "Geolocation API", "Mobile web"],
    next: { name: "KNUST Bazaar", slug: "knust-bazaar" },
  },
  "knust-bazaar": {
    slug: "knust-bazaar",
    number: "03",
    name: "KNUST Bazaar",
    category: "Campus marketplace",
    year: "2025—26",
    status: "Active ecosystem",
    tagline: "A verified student exchange for the things that move through campus every day.",
    summary:
      "A peer-to-peer marketplace for academic gear, electronics, services, and equipment exchange, built around institutional identity and safe physical meetups.",
    hero: "/assets/backup/project-carousel/photo-1634017839464-5c339ebe3cb4.jpg",
    gallery: [
      "/assets/backup/project-carousel/photo-1620641788421-7a1c342ea42e.jpg",
      "/assets/backup/project-carousel/photo-1618005182384-a83a8bd57fbe.jpg",
    ],
    challenge:
      "Informal student trade across chat groups leaves buyers exposed to impersonation, unverified counterparties, and payment fraud. The exchange is convenient until trust is the only missing interface.",
    approach:
      "KNUST Bazaar makes institutional identity part of the product. Student verification, trust ratings, and designated meetup zones turn an informal exchange into a safer campus network.",
    architecture: [
      "Campus identity validation establishes the trust layer before a listing becomes active.",
      "Trust ratings accumulate around completed exchanges rather than empty profiles.",
      "Verified physical meetup zones make the handoff predictable and visible.",
      "The exchange is designed for a 99.4% verified-trade trust score across the network.",
    ],
    outcomes: [
      "More than 3,200 verified student traders active in the campus network.",
      "Average transaction meetup completes in under 15 minutes.",
      "Zero fraud incidents recorded across verified student exchange channels.",
      "A mobile-first exchange designed for goods, services, and academic tools.",
    ],
    metrics: [
      { value: "3,200+", label: "Verified traders" },
      { value: "99.4%", label: "Trust score" },
      { value: "< 15 min", label: "Average meetup" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WebSockets", "Auth API"],
    next: { name: "Gar AI Studio", slug: "studio" },
  },
};

export const projectList = Object.values(projects);
