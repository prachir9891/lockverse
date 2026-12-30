export const seedPlans = [
  {
    slug: "android-keys",
    name: "Android Keys",
    platform: "Android Smartphones",
    badge: "Most Popular",
    priceLabel: "₹149",
    unitLabel: "per key",
    highlights: ["30s QR & Zero-Touch", "Reset & Uninstall Block", "SIM Alert & GPS"],
    order: 1
  },
  {
    slug: "iphone-keys",
    name: "iPhone MDM",
    platform: "Apple iOS",
    badge: "Supervised",
    priceLabel: "₹299",
    unitLabel: "per key",
    highlights: ["Custom Lock Notice", "Block Erase & Profile", "Lost-Mode Tracking"],
    order: 2
  },
  {
    slug: "tv-ev-keys",
    name: "TV & EV Locker",
    platform: "Smart TV & EV 2W",
    badge: "Multi-Asset",
    priceLabel: "₹249",
    unitLabel: "per key",
    highlights: ["Full-Screen TV Lock", "0 km/h Park-Safe EV", "Scheduled Reminders"],
    order: 3
  },
  {
    slug: "white-label",
    name: "White-Label",
    platform: "Your Brand & Panel",
    badge: "Enterprise",
    priceLabel: "Custom",
    unitLabel: "unlimited fleet",
    highlights: ["Your Logo & Domain", "Dealer Hierarchy", "ERP / NBFC Webhooks"],
    order: 4
  }
];

export const seedFaqs = [
  {
    question: "How fast does Lockverse enroll a phone?",
    answer: "Scan one QR code during setup and the device binds to your EMI plan in under 30 seconds.",
    order: 1
  },
  {
    question: "Which devices can Lockverse protect?",
    answer: "Android smartphones, iPhones via supervised MDM, Android Smart TVs, electric scooters, and Google DLC models.",
    order: 2
  },
  {
    question: "Do emergency calls work when a device is locked?",
    answer: "Yes. Emergency SOS dialing and your shop support number remain reachable even on a locked screen.",
    order: 3
  },
  {
    question: "Can EV scooters lock while someone is riding?",
    answer: "Never. Park-safe telemetry waits until speed reaches 0 km/h and the scooter is parked before blocking ignition.",
    order: 4
  },
  {
    question: "Can we launch Lockverse under our own brand?",
    answer: "Yes. Our White-Label build ships with your app name, emblem, domain, and multi-tier dealer hierarchy.",
    order: 5
  },
  {
    question: "What happens after the final EMI is settled?",
    answer: "Click Release once—every policy and lock profile is permanently removed from the device.",
    order: 6
  }
];

export const seedPosts = [
  {
    slug: "visual-emi-reminders-cut-defaults",
    tag: "Operations",
    title: "Pre-Due Visual Banners Cut Late EMIs by 68%",
    summary: "Non-intrusive T-3 day on-screen prompts settle most installments before a lock is ever triggered.",
    readTime: "3 min",
    points: [
      "Trigger gentle countdown banners 72 hours before due date.",
      "Embed one-tap UPI payment links directly in the alert.",
      "Keep support & SOS calls active at all times."
    ]
  },
  {
    slug: "google-dlc-vs-enterprise-keys",
    tag: "Platform",
    title: "Google DLC vs Universal Android Keys",
    summary: "Pair Google Device Lock Controller on certified models with universal QR keys across every other brand.",
    readTime: "4 min",
    points: [
      "DLC binds at factory reset via IMEI registration.",
      "Universal Android keys support any showroom OEM.",
      "Both release cleanly on final settlement."
    ]
  },
  {
    slug: "park-safe-ev-immobilization",
    tag: "EV Mobility",
    title: "Zero-Motion Park-Safe EV Immobilization",
    summary: "Telematics rules verify 0 km/h stationary status before disabling the next ignition start.",
    readTime: "3 min",
    points: [
      "Never interrupts a moving two-wheeler.",
      "Blocks next start until overdue EMI clears.",
      "Streams battery health & live GPS coordinates."
    ]
  }
];
