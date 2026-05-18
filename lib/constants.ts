// ─── Navigation Items ─────────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: "hero", label: "Home", icon: "◆" },
  { id: "why", label: "Why AD", icon: "◈" },
  { id: "retail", label: "Retail", icon: "◇" },
  { id: "luxury", label: "Luxury", icon: "◉" },
  { id: "dining", label: "Dining", icon: "◎" },
  { id: "entertainment", label: "Entertainment", icon: "⬡" },
  { id: "events", label: "Events", icon: "◐" },
  { id: "sponsorship", label: "Sponsorship", icon: "◑" },
  { id: "leasing", label: "Leasing", icon: "⬢" },
  { id: "venues", label: "Venues", icon: "◆" },
] as const;

// ─── Key Statistics ───────────────────────────────────────────────────────────
export const KEY_STATS = [
  {
    value: 3,
    suffix: "M+",
    label: "Annual Visitors",
    description: "Year-round foot traffic from across the tri-state region",
  },
  {
    value: 3,
    suffix: "M",
    label: "Square Feet",
    description: "Largest entertainment & retail destination in the Western Hemisphere",
  },
  {
    value: 450,
    suffix: "+",
    label: "Retail Brands",
    description: "From luxury maisons to experiential flagships",
  },
  {
    value: 55,
    suffix: "M+",
    label: "Market Reach",
    description: "Combined population within a 2-hour drive",
  },
  {
    value: 16,
    suffix: "M",
    label: "Tourists/Year",
    description: "NYC and NJ tourism combined catchment area",
  },
  {
    value: 12,
    suffix: "B+",
    label: "USD Market Cap",
    description: "Regional consumer spending power",
  },
];

// ─── Retail Categories ────────────────────────────────────────────────────────
export const RETAIL_CATEGORIES = [
  {
    id: "luxury",
    label: "Luxury Maisons",
    description: "Flagship boutiques for the world's most coveted brands",
    sqft: "2,000 – 15,000 sq ft",
    image: "/images/luxury.png",
  },
  {
    id: "flagship",
    label: "Flagship Concepts",
    description: "Immersive brand environments that define next-gen retail",
    sqft: "5,000 – 30,000 sq ft",
    image: "/images/retail.png",
  },
  {
    id: "entertainment",
    label: "Experiential Retail",
    description: "Product meets performance. Commerce meets culture.",
    sqft: "1,500 – 10,000 sq ft",
    image: "/images/entertainment.png",
  },
  {
    id: "dining",
    label: "Food & Beverage",
    description: "Curated culinary destinations from fast-casual to fine dining",
    sqft: "500 – 8,000 sq ft",
    image: "/images/dining.png",
  },
];

// ─── Leasing Paths ────────────────────────────────────────────────────────────
export const LEASING_PATHS = [
  {
    id: "luxury",
    label: "Luxury",
    tagline: "For houses of prestige",
    description:
      "Premium street-level locations within the Luxury District. White-glove onboarding, co-marketing support, and exclusive positioning.",
    highlight: "Starting from 2,000 sq ft",
    cta: "Enquire About Luxury Leasing",
    color: "ad-gold",
  },
  {
    id: "flagship",
    label: "Flagship",
    tagline: "Make a statement at scale",
    description:
      "Transformative multi-level flagship opportunities. Full architectural customization, entertainment programming support, and anchor positioning.",
    highlight: "Up to 50,000+ sq ft",
    cta: "Explore Flagship Opportunities",
    color: "ad-cyan",
  },
  {
    id: "retail",
    label: "Retail",
    tagline: "Reach the tri-state market",
    description:
      "Strategic inline and court locations across three interconnected retail zones. High footfall, premium adjacencies, targeted demographic access.",
    highlight: "1,000 – 8,000 sq ft",
    cta: "View Available Spaces",
    color: "ad-silver",
  },
  {
    id: "fb",
    label: "Food & Beverage",
    tagline: "Where culture dines",
    description:
      "Curated F&B opportunities across food halls, fine dining destinations, rooftop venues, and entertainment-adjacent concepts.",
    highlight: "500 – 10,000 sq ft",
    cta: "Explore F&B Openings",
    color: "ad-gold",
  },
  {
    id: "popup",
    label: "Pop-Up & Activation",
    tagline: "Own the moment",
    description:
      "Short-term activations, brand moments, seasonal concepts, and experiential installations at America's most visited retail destination.",
    highlight: "1 week – 6 months",
    cta: "Plan Your Activation",
    color: "ad-cyan",
  },
];

// ─── Sponsorship Tiers ────────────────────────────────────────────────────────
export const SPONSORSHIP_TIERS = [
  {
    id: "title",
    tier: "Title Partner",
    tagline: "The apex of visibility",
    description:
      "Exclusive category ownership across all American Dream touchpoints. Maximum brand saturation across digital, physical, and experiential channels.",
    features: [
      "Naming rights on premier venue or attraction",
      "100M+ annual impressions across all channels",
      "Dedicated on-site brand pavilion",
      "Year-round activation rights",
      "Exclusive category lock-out",
      "Co-branded national marketing campaigns",
      "VIP event access + private experiences",
    ],
    color: "ad-gold",
    badge: "EXCLUSIVE",
  },
  {
    id: "premier",
    tier: "Premier Partner",
    tagline: "Category-leading presence",
    description:
      "Prominent year-round branding across key spaces and digital inventory. High-frequency exposure to our 3M+ annual visitors.",
    features: [
      "Branded zone or attraction association",
      "40M+ annual impressions",
      "On-site activation space",
      "Seasonal campaign rights",
      "Social & digital integration",
      "Event hospitality package",
    ],
    color: "ad-cyan",
    badge: "PREMIUM",
  },
  {
    id: "associate",
    tier: "Associate Partner",
    tagline: "Strategic market alignment",
    description:
      "Targeted sponsorship of specific events, attractions, or programming. Cost-efficient access to premium audience environments.",
    features: [
      "Event or attraction sponsorship",
      "15M+ targeted impressions",
      "Co-branded content rights",
      "Digital + on-site presence",
      "Quarterly activation opportunities",
    ],
    color: "ad-silver",
    badge: "PARTNER",
  },
];

// ─── Venue Types ──────────────────────────────────────────────────────────────
export const VENUES = [
  {
    id: "arena",
    label: "Entertainment Arena",
    capacity: "5,000",
    description:
      "State-of-the-art indoor arena suitable for concerts, award shows, boxing events, and large-scale entertainment productions.",
    specs: ["Full production rigging grid", "4K LED walls", "VIP suites + green rooms", "Loading dock access"],
    image: "/images/events.png",
  },
  {
    id: "performing-arts",
    label: "Performing Arts Center",
    capacity: "1,800",
    description:
      "Intimate yet spectacular venue for Broadway-caliber productions, intimate concerts, and high-end corporate events.",
    specs: ["World-class acoustics", "Orchestra pit", "Fly system + backstage", "300-person VIP pre-function"],
    image: "/images/luxury.png",
  },
  {
    id: "convention",
    label: "Convention & Expo Center",
    capacity: "100,000 sq ft",
    description:
      "Vast flexible convention space for trade shows, expos, corporate launches, and multi-day conferences.",
    specs: ["Column-free main hall", "Dedicated loading bays", "Broadcast infrastructure", "Adjacent parking"],
    image: "/images/sponsorship.png",
  },
  {
    id: "private",
    label: "Private Event Spaces",
    capacity: "Up to 1,200",
    description:
      "Curated private event venues ranging from intimate board dinners to landmark celebrations and product launches.",
    specs: ["Customizable layouts", "In-house catering", "AV + lighting package", "Dedicated event staff"],
    image: "/images/dining.png",
  },
];
