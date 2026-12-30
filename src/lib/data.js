export const FALLBACK_PLANS = [
  {
    slug: "android-keys",
    name: "Android Keys",
    platform: "Android Smartphones",
    badge: "Most Popular",
    priceLabel: "₹149",
    unitLabel: "per key",
    highlights: ["30s QR & Zero-Touch", "Reset & Uninstall Block", "SIM Alert & GPS"]
  },
  {
    slug: "iphone-keys",
    name: "iPhone MDM",
    platform: "Apple iOS",
    badge: "Supervised",
    priceLabel: "₹299",
    unitLabel: "per key",
    highlights: ["Custom Lock Notice", "Block Erase & Profile", "Lost-Mode Tracking"]
  },
  {
    slug: "tv-ev-keys",
    name: "TV & EV Locker",
    platform: "Smart TV & EV 2W",
    badge: "Multi-Asset",
    priceLabel: "₹249",
    unitLabel: "per key",
    highlights: ["Full-Screen TV Lock", "0 km/h Park-Safe EV", "Scheduled Reminders"]
  },
  {
    slug: "white-label",
    name: "White-Label",
    platform: "Your Brand & Panel",
    badge: "Enterprise",
    priceLabel: "Custom",
    unitLabel: "unlimited fleet",
    highlights: ["Your Logo & Domain", "Dealer Hierarchy", "ERP / NBFC Webhooks"]
  }
];

export const FALLBACK_FAQS = [
  {
    category: "Enrollment",
    question: "How fast does Lockverse enroll a phone?",
    answer: "Scan one QR code during setup and the device binds to your EMI plan in under 30 seconds."
  },
  {
    category: "Platforms",
    question: "Which devices can Lockverse protect?",
    answer: "Android smartphones, iPhones via supervised MDM, Android Smart TVs, electric scooters, and Google DLC models."
  },
  {
    category: "Compliance",
    question: "Do emergency calls work when a device is locked?",
    answer: "Yes. Emergency SOS dialing and your shop support number remain reachable even on a locked screen."
  },
  {
    category: "EV & IoT",
    question: "Can EV scooters lock while someone is riding?",
    answer: "Never. Park-safe telemetry waits until speed reaches 0 km/h and the scooter is parked before blocking ignition."
  }
];

export const PAGE_FAQS = {
  about: [
    {
      question: "Who is Lockverse built for?",
      answer: "Mobile retailers, electronics dealers, EV two-wheeler showrooms, distributors, and NBFC lending teams managing financed assets."
    },
    {
      question: "Can distributors manage sub-dealers under one panel?",
      answer: "Yes. Multi-tier dealer hierarchies let admins allocate key pools, monitor overdue rates, and audit activity across shops."
    },
    {
      question: "Do NBFCs get webhook and ERP integration?",
      answer: "Yes. Loan repayment events from your ERP or LMS can trigger automatic EMI reminders, locks, and instant unlocks."
    },
    {
      question: "What happens when the customer finishes all EMIs?",
      answer: "One-click final release permanently removes all EMI lock policies and restores standard retail device ownership."
    }
  ],
  pricing: [
    {
      question: "Do unused EMI keys expire?",
      answer: "No. Keys stay in your dealer wallet until activated on a device during enrollment."
    },
    {
      question: "How do volume pack discounts work?",
      answer: "Ordering 250 keys applies a 12% pack discount, and 1,000+ keys applies a 25% pack discount automatically."
    },
    {
      question: "Is there an extra fee for UPI auto-unlock?",
      answer: "No. Payment deep-links, automated reminders, and 0.8s cloud unlock are included with every key."
    },
    {
      question: "How is White-Label pricing structured?",
      answer: "White-label packages are tailored to your monthly volume, custom apps, domain setup, and ERP integrations."
    }
  ],
  services: [
    {
      question: "How long does a white-label brand build take?",
      answer: "Most branded Android APK, Smart TV, and web dealer portal launches go live within 5 to 7 business days."
    },
    {
      question: "Can our own logo and helpline appear on locked screens?",
      answer: "Yes. Every reminder banner, UPI lock screen, and customer app displays your brand logo, colors, and support number."
    },
    {
      question: "Does Android TV locking block factory resets?",
      answer: "Yes. The Android TV overlay blocks sideloading and unauthorized resets while keeping UPI payment QR access clear."
    },
    {
      question: "How is iPhone MDM supervision provisioned?",
      answer: "Devices enroll through Apple Business Manager (ABM / DEP) supervision so profile removal and factory erase stay locked."
    }
  ],
  blog: [
    {
      question: "Why do pre-due visual reminders reduce defaults?",
      answer: "Non-intrusive T-3 day banners with a 1-tap UPI link settle most installments before an overdue lock is ever needed."
    },
    {
      question: "How quickly does cloud unlock happen after payment?",
      answer: "Once the payment webhook or shop confirmation triggers, the device unlocks in around 0.8 seconds over mobile data or Wi-Fi."
    },
    {
      question: "What if a borrower swaps the SIM card?",
      answer: "Lockverse detects the SIM change immediately, logs the new number in your shop panel, and sends an alert."
    },
    {
      question: "Are all lock actions reversible by the dealer?",
      answer: "Yes. Authorized dealers and admins can send reminders, unlock temporarily, or release permanently at any time."
    }
  ],
  contact: [
    {
      question: "How fast can I get trial keys to test?",
      answer: "Our onboarding desk responds within 2 hours during business hours and provisions same-day trial keys."
    },
    {
      question: "What is the minimum pack to get started?",
      answer: "You can start immediately with our 50-key starter pack across Android, iPhone, Smart TV, or EV devices."
    },
    {
      question: "Do you provide live onboarding training for shop staff?",
      answer: "Yes. Every dealer receives a quick live walkthrough covering 30-second QR enrollment and key management."
    },
    {
      question: "Can we migrate existing financed devices to Lockverse?",
      answer: "Our technical team reviews your current fleet and helps plan a smooth rollout or white-label migration."
    }
  ],
  legal: [
    {
      question: "Should merchants disclose EMI locking before sale?",
      answer: "Yes. Merchants must inform buyers clearly before financing and capture written customer consent."
    },
    {
      question: "Is device telemetry retained after loan closure?",
      answer: "Once the final EMI settles and the device is released, active EMI lock policies are permanently removed."
    },
    {
      question: "Can a locked phone still dial emergency numbers?",
      answer: "Yes. Emergency SOS calling and the merchant support helpline remain accessible even while locked."
    },
    {
      question: "Who controls lock and unlock decisions?",
      answer: "Only the financing merchant, distributor, or NBFC operating the loan contract triggers policy actions under local rules."
    }
  ],
  device_android: [
    {
      question: "How fast does Android QR enrollment work?",
      answer: "Scan the shop QR code during first setup or zero-touch provisioning to bind the phone in under 30 seconds."
    },
    {
      question: "Can a customer uninstall the app or factory reset?",
      answer: "No. Device Owner & FRP protection block APK removal, safe mode bypass, and unauthorized factory resets."
    },
    {
      question: "What happens if the customer changes the SIM card?",
      answer: "Lockverse detects the SIM swap immediately and logs the new SIM details with an alert to your dealer panel."
    },
    {
      question: "Do emergency calls still work on a locked Android phone?",
      answer: "Yes. Emergency SOS dialing and your shop support number stay reachable even when all other apps are locked."
    }
  ],
  device_iphone: [
    {
      question: "How does iPhone EMI locking work?",
      answer: "iPhones enroll via Apple Business Manager (ABM / DEP) supervised MDM so profile removal and erase stay locked until payoff."
    },
    {
      question: "Can we show our own shop message on the iOS lock screen?",
      answer: "Yes. Custom overdue notices, payment instructions, and a direct Call Shop action appear right on the iPhone lock screen."
    },
    {
      question: "What happens after the final iPhone EMI is paid?",
      answer: "You trigger a 1-click release from the panel and the supervised MDM profile clears automatically."
    },
    {
      question: "Does Lost-Mode GPS tracking work on supervised iPhones?",
      answer: "Yes. Dealers can enable supervised Lost Mode to lock the screen and view location pings during recovery."
    }
  ],
  device_tv: [
    {
      question: "How do Android TV EMI reminders appear?",
      answer: "A non-intrusive corner banner reminds viewers before the due date without interrupting the show or movie."
    },
    {
      question: "What happens when a Smart TV EMI becomes overdue?",
      answer: "A full-screen UPI payment overlay locks streaming while displaying your QR code and shop helpline."
    },
    {
      question: "Can users reset or sideload apps to bypass the TV lock?",
      answer: "No. Sideloading, settings tampering, and factory resets remain blocked until the final EMI clears."
    },
    {
      question: "How quickly does the TV unlock after UPI payment?",
      answer: "Once payment settles, cloud sync restores live channels and apps in under a second."
    }
  ],
  device_ev: [
    {
      question: "Can an EV scooter lock while someone is riding it?",
      answer: "Never. Park-safe telemetry waits until speed reaches 0 km/h and the scooter is stationary before immobilizing ignition."
    },
    {
      question: "How do dealers locate an overdue electric scooter?",
      answer: "Use the Locate command to trigger live GPS coordinates along with a horn and indicator blink signal."
    },
    {
      question: "What telemetry is visible in the EV dashboard?",
      answer: "Battery state of charge (SOC), live speed, riding mode (ECO / SPORT), geofence breaches, and ignition status."
    },
    {
      question: "How soon can the rider start the scooter after paying EMI?",
      answer: "Ignition unlocks immediately over IoT telemetry once the overdue EMI settles."
    }
  ],
  device_dlc: [
    {
      question: "What is Google Device Lock Controller (DLC)?",
      answer: "Google DLC is Android's native OEM-level financing lock framework built into eligible devices without manual APK sideloading."
    },
    {
      question: "How is a phone enrolled with Google DLC keys?",
      answer: "Register the phone's IMEI in Lockverse before sale; when the buyer sets up the device, it pulls the EMI policy automatically."
    },
    {
      question: "Can a user bypass Google DLC by flashing or resetting?",
      answer: "No. DLC policies are enforced at the Android OS level and persist across factory resets until you release the device."
    },
    {
      question: "What happens when the final EMI is settled?",
      answer: "One-click release from your Lockverse panel clears the DLC lock permanently and restores full retail ownership."
    }
  ]
};

export const FALLBACK_POSTS = [
  {
    slug: "visual-emi-reminders-cut-defaults",
    tag: "Operations",
    title: "How Pre-Due Reminders Cut Late EMIs by 68%",
    summary: "Send friendly T-3 day on-screen alerts with a 1-tap UPI link so customers pay on time without needing a device lock.",
    readTime: "3 min",
    deviceLink: "/devices/android",
    deviceLabel: "Try Android Simulator",
    points: [
      "Send a polite countdown banner 3 days before the EMI due date.",
      "Include a direct UPI payment button inside the reminder card.",
      "Keep emergency SOS and shop support calls open at all times."
    ],
    steps: [
      { title: "T-3 Days: Gentle Banner", desc: "A small non-blocking notice reminds the buyer of the upcoming amount and date." },
      { title: "Due Day: Direct UPI Tap", desc: "Customer taps Pay Now to settle via any UPI app in seconds." },
      { title: "Auto Receipt & Sync", desc: "Cloud webhook marks the installment paid and resets the next due cycle." }
    ]
  },
  {
    slug: "google-dlc-vs-enterprise-keys",
    tag: "Platform",
    title: "Google DLC vs Android Keys: Which One to Use?",
    summary: "A plain-English comparison to help shops choose between native Google Device Lock Controller and universal QR keys.",
    readTime: "4 min",
    deviceLink: "/devices/dlc",
    deviceLabel: "Try Google DLC Simulator",
    points: [
      "Google DLC binds at checkout using IMEI—zero manual APK install.",
      "Universal Android Keys work across all Android showroom brands in 30s.",
      "Both block factory resets and release cleanly after the final EMI."
    ],
    steps: [
      { title: "Check Device Eligibility", desc: "Use Google DLC for certified OEM models and Android Keys for every other phone." },
      { title: "Enroll at Sale Counter", desc: "Register IMEI for DLC or scan a 30-second QR code for Android Keys." },
      { title: "Manage From One Panel", desc: "Track, remind, lock, and release both key types in one unified dealer wallet." }
    ]
  },
  {
    slug: "park-safe-ev-immobilization",
    tag: "EV Mobility",
    title: "How 0 km/h Safe-Lock Protects EV Scooters Safely",
    summary: "See how Lockverse waits until an electric scooter is completely parked at 0 km/h before blocking the next ignition start.",
    readTime: "3 min",
    deviceLink: "/devices/ev",
    deviceLabel: "Try EV Scooter Simulator",
    points: [
      "Never cuts power or slows down a scooter while it is moving.",
      "Waits for 0 km/h stationary telemetry before engaging park-lock.",
      "Includes live battery SOC, GPS tracking, and horn/blinker locate."
    ],
    steps: [
      { title: "Continuous Speed Check", desc: "IoT telematics reads real-time wheel speed and parked status." },
      { title: "Safe Coast to 0 km/h", desc: "If an overdue command arrives mid-ride, it queues safely until parked." },
      { title: "Instant Start on Payment", desc: "Once EMI settles, the next ignition start unlocks immediately." }
    ]
  },
  {
    slug: "iphone-abm-supervision-guide",
    tag: "Apple iOS",
    title: "iPhone EMI Control with Apple ABM Supervision",
    summary: "Learn how financed iPhones enroll via Apple Business Manager so profile removal stays locked until full payment.",
    readTime: "4 min",
    deviceLink: "/devices/iphone",
    deviceLabel: "Try iPhone MDM Simulator",
    points: [
      "Supervised ABM / DEP enrollment blocks factory erase and profile removal.",
      "Custom EMI due notices and Call Shop button show on the lock screen.",
      "1-click profile release restores standard retail iPhone mode on payoff."
    ],
    steps: [
      { title: "Enroll via ABM / DEP", desc: "Link the financed iPhone serial to your supervised Lockverse MDM server." },
      { title: "Automated Due Alerts", desc: "Push clean Dynamic Island and lock-screen reminders on schedule." },
      { title: "Clean Final Release", desc: "Remove the supervision profile remotely with one click after loan closure." }
    ]
  },
  {
    slug: "smart-tv-upi-lock-workflow",
    tag: "Smart TV",
    title: "Smart TV Corner Alerts & UPI QR Lock Screens",
    summary: "Keep living-room EMI reminders polite before due date and collect overdue TV installments fast using on-screen UPI QR codes.",
    readTime: "3 min",
    deviceLink: "/devices/tv",
    deviceLabel: "Try Android TV Simulator",
    points: [
      "Corner toast reminders appear cleanly without blocking TV shows.",
      "Full-screen UPI QR overlay activates only when an EMI is overdue.",
      "Blocks settings resets and sideloading while restoring streaming in 0.8s."
    ],
    steps: [
      { title: "Bind TV Serial", desc: "Link the Android TV MAC/serial number to the customer's EMI schedule." },
      { title: "Gentle Corner Reminder", desc: "Display a small due-date card in the bottom corner before default." },
      { title: "Scan QR to Resume", desc: "Customer scans the on-screen UPI QR code and streaming resumes instantly." }
    ]
  }
];
