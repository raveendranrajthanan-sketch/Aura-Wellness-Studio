export const business = {
  name: "Aura Wellness Studio",
  shortName: "AURA",
  tagline: "A little time for yourself.",
  description:
    "A calm, welcoming space for thoughtful beauty, wellness and everyday self-care.",
  phone: "+94 77 123 4567",
  email: "hello@aurawellness.example",
  whatsapp: "+94771234567",
  address: "No. 24, Main Street, Trincomalee, Sri Lanka",
  openingHours: [
    { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM" },
    { day: "Saturday", hours: "9:00 AM – 4:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  closedDays: [0],
};

export const categories = [
  "All",
  "Skin & Beauty",
  "Massage & Wellness",
  "Hair & Care",
];

export const services = [
  {
    id: 1,
    slug: "signature-facial",
    name: "Signature Glow Facial",
    category: "Skin & Beauty",
    price: 8500,
    duration: 60,
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1000&q=85",
    short: "A refreshing facial designed to restore your natural glow.",
    description:
      "Enjoy a gentle cleanse, exfoliation, nourishing mask and relaxing facial massage. This signature treatment is tailored to leave your skin feeling fresh, hydrated and balanced.",
    includes: [
      "Skin consultation",
      "Gentle cleanse and exfoliation",
      "Hydrating mask",
      "Moisturiser and SPF finish",
    ],
    featured: true,
  },
  {
    id: 2,
    slug: "deep-tissue-massage",
    name: "Deep Tissue Massage",
    category: "Massage & Wellness",
    price: 12000,
    duration: 75,
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1000&q=85",
    short: "Focused pressure to ease everyday muscle tension.",
    description:
      "A restorative massage using slow, focused techniques to target areas of tension. Pressure is adapted to your comfort throughout the session.",
    includes: [
      "Brief wellness consultation",
      "Personalised pressure",
      "Targeted massage",
      "Quiet recovery time",
    ],
    featured: true,
  },
  {
    id: 3,
    slug: "aromatherapy-escape",
    name: "Aromatherapy Escape",
    category: "Massage & Wellness",
    price: 10500,
    duration: 60,
    image:
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1000&q=85",
    short: "A calming full-body experience with aromatic oils.",
    description:
      "Unwind with a soothing massage and a carefully selected aromatic oil blend. A peaceful treatment created to help you slow down and reset.",
    includes: ["Aroma selection", "Relaxing massage", "Warm towel finish"],
    featured: false,
  },
  {
    id: 4,
    slug: "hair-restoration-treatment",
    name: "Hair Restoration Ritual",
    category: "Hair & Care",
    price: 9500,
    duration: 70,
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1000&q=85",
    short: "A nourishing scalp and hair treatment.",
    description:
      "A relaxing scalp cleanse followed by a nourishing hair mask and gentle head massage. Designed for softness, shine and a refreshed scalp.",
    includes: [
      "Scalp cleanse",
      "Nourishing hair mask",
      "Head massage",
      "Professional styling finish",
    ],
    featured: true,
  },
  {
    id: 5,
    slug: "manicure-and-care",
    name: "Classic Manicure",
    category: "Skin & Beauty",
    price: 4500,
    duration: 45,
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1000&q=85",
    short: "Neat, polished nails with a relaxing hand ritual.",
    description:
      "A complete nail-care session with shaping, cuticle care, gentle exfoliation and your choice of a classic polish finish.",
    includes: [
      "Nail shaping",
      "Cuticle care",
      "Hand moisturising",
      "Classic polish",
    ],
    featured: false,
  },
  {
    id: 6,
    slug: "scalp-and-head-massage",
    name: "Scalp & Head Massage",
    category: "Hair & Care",
    price: 5000,
    duration: 30,
    image:
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1000&q=85",
    short: "A short, soothing reset for a busy day.",
    description:
      "A focused head, neck and scalp massage to help you relax. Ideal as a quick wellness break during a busy week.",
    includes: [
      "Comfort consultation",
      "Scalp massage",
      "Neck and shoulder relaxation",
    ],
    featured: false,
  },
  {
    id: 7,
    slug: "body-polish",
    name: "Botanical Body Polish",
    category: "Skin & Beauty",
    price: 11000,
    duration: 75,
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1000&q=85",
    short: "A full-body exfoliation with a soft moisturising finish.",
    description:
      "A gentle botanical exfoliation treatment that buffs away dullness and finishes with a rich moisturising application for silky-soft skin.",
    includes: [
      "Gentle body exfoliation",
      "Warm towel cleanse",
      "Botanical moisturiser",
    ],
    featured: true,
  },
  {
    id: 8,
    slug: "relaxation-foot-ritual",
    name: "Relaxation Foot Ritual",
    category: "Massage & Wellness",
    price: 5500,
    duration: 40,
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1000&q=85",
    short: "A comforting foot soak, scrub and massage.",
    description:
      "Take a moment to unwind with a warm foot soak, gentle exfoliation and relaxing foot massage.",
    includes: [
      "Warm foot soak",
      "Gentle exfoliation",
      "Foot and lower-leg massage",
    ],
    featured: false,
  },
];

export const staffMembers = [
  "Any available specialist",
  "Amaya Perera",
  "Nethmi Silva",
  "Kavindi Fernando",
];

export const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];
