import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Phone,
  MapPin,
  ArrowUpRight,
  Smartphone,
  Tv,
  Zap,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { KeyGlyph, LockverseLogo } from "./BrandMark";

const QUICK_PLATFORMS = [
  { id: "android", to: "/devices/android", label: "Android", icon: Smartphone },
  { id: "iphone", to: "/devices/iphone", label: "iPhone", icon: Smartphone },
  { id: "tv", to: "/devices/tv", label: "Smart TV", icon: Tv },
  { id: "ev", to: "/devices/ev", label: "EV Scooter", icon: Zap }
];

export function Footer({ onOpenContact, onSelectPlatform }) {
  const location = useLocation();
  const navigate = useNavigate();

  const jump = (id, platformId) => {
    if (platformId) {
      onSelectPlatform?.(platformId);
    }
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-carbon text-white border-t border-cobalt/40 dot-grid-dark overflow-hidden">
      <div className="bento-gut relative z-10 py-8 sm:py-10">
        {/* Compact Top Bento Strip: Acid Lime CTA + Ecosystem Quick-Jump Card */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4">
          {/* Acid-Lime CTA Block */}
          <div className="rounded-2xl bg-lime p-5 sm:p-6 text-carbon flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-bento">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-carbon px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
                <Sparkles className="h-3 w-3" />
                <span>Ready for Deployment</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-bold leading-tight tracking-tight text-carbon">
                Lock financed assets. Zero guesswork.
              </h2>
              <p className="text-xs sm:text-sm font-medium text-carbon/75">
                Branded EMI keys, reminders &amp; 0.8s remote locks.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-col items-stretch gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenContact("Android Keys")}
                className="btn-carbon inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition"
              >
                <KeyGlyph className="w-4 h-4" />
                <span>Start Issuing Keys</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenContact("Live Demo")}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-carbon/25 bg-white/75 px-4 text-xs font-extrabold text-carbon hover:bg-white transition"
              >
                <span>Book Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 3D Studio Ecosystem Quick-Jump Card */}
          <div className="relative rounded-2xl border border-cobalt/40 bg-carbon-card overflow-hidden flex flex-col justify-between p-4 sm:p-5 shadow-bento">
            <img
              src="/images/ecosystem.jpg"
              alt="Lockverse connected phone, Smart TV, and EV scooter ecosystem"
              className="absolute inset-0 h-full w-full object-cover opacity-50"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon via-carbon/65 to-carbon/35" />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-carbon/85 border border-lime/40 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-lime">
                <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse" />
                <span>Unified Asset OS</span>
              </span>
              <span className="font-mono text-[10px] text-white/75">0.8s Cloud Lock</span>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-5">
              {QUICK_PLATFORMS.map((p) => {
                const Icon = p.icon;
                return (
                  <Link
                    key={p.id}
                    to={p.to}
                    className="group rounded-xl border border-white/15 bg-carbon/85 backdrop-blur-md px-2.5 py-1.5 text-left hover:border-lime hover:bg-carbon transition flex items-center gap-1.5"
                  >
                    <Icon className="h-3.5 w-3.5 text-lime shrink-0" />
                    <span className="text-[11px] font-bold text-white group-hover:text-lime truncate">
                      {p.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Middle Navigation & Brand Grid */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-carbon-card/65 p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[1.3fr_0.9fr_0.9fr_0.9fr_1.1fr] gap-6 items-start">
            {/* Brand Column with Enlarged Logo */}
            <div className="space-y-3">
              <LockverseLogo darkText={false} size="lg" />
              <p className="text-xs text-white/70 leading-relaxed max-w-xs">
                Built for mobile shops, consumer durable dealers, EV fleets, and NBFC lenders across India.
              </p>
            </div>

            {/* Device Hub Links */}
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-lime mb-2.5">
                Device Hub
              </p>
              <ul className="space-y-1.5 text-xs text-white/75 font-medium">
                <li>
                  <Link to="/devices/android" className="hover:text-lime transition">
                    01 · Android Keys
                  </Link>
                </li>
                <li>
                  <Link to="/devices/iphone" className="hover:text-lime transition">
                    02 · iPhone MDM
                  </Link>
                </li>
                <li>
                  <Link to="/devices/tv" className="hover:text-lime transition">
                    03 · Android TV
                  </Link>
                </li>
                <li>
                  <Link to="/devices/ev" className="hover:text-lime transition">
                    04 · EV Scooter
                  </Link>
                </li>
                <li>
                  <Link to="/devices/dlc" className="hover:text-lime transition">
                    05 · Google DLC
                  </Link>
                </li>
              </ul>
            </div>

            {/* White-Label Links */}
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt-bright mb-2.5">
                White-Label
              </p>
              <ul className="space-y-1.5 text-xs text-white/75 font-medium">
                <li>
                  <Link to="/services/white-label" className="hover:text-white transition">
                    Custom Brand Suite
                  </Link>
                </li>
                <li>
                  <Link to="/services/android" className="hover:text-white transition">
                    Android Locker APK
                  </Link>
                </li>
                <li>
                  <Link to="/services/iphone" className="hover:text-white transition">
                    iPhone Supervised MDM
                  </Link>
                </li>
                <li>
                  <Link to="/services/tv" className="hover:text-white transition">
                    Android TV App
                  </Link>
                </li>
                <li>
                  <Link to="/services/ev" className="hover:text-white transition">
                    EV Immobilizer App
                  </Link>
                </li>
              </ul>
            </div>

            {/* Platform Links */}
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2.5">
                Platform
              </p>
              <ul className="space-y-1.5 text-xs text-white/75 font-medium">
                <li>
                  <Link to="/pricing" className="hover:text-white transition">
                    Key Pack Matrix
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition">
                    About Lockverse
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white transition">
                    Deployment Guides
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white transition">
                    FAQ &amp; Compliance
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition">
                    Contact Sales
                  </Link>
                </li>
              </ul>
            </div>

            {/* Compact Dealer Desk Card */}
            <div className="rounded-xl border border-cobalt/40 bg-carbon p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
                  Dealer Desk
                </span>
                <ShieldCheck className="h-3.5 w-3.5 text-cobalt-bright" />
              </div>
              <div className="space-y-1.5 text-xs text-white/80 font-medium">
                <a href="tel:+918882653043" className="flex items-center gap-2 hover:text-lime font-mono font-bold transition">
                  <Phone className="w-3.5 h-3.5 text-lime shrink-0" />
                  <span>+91 88826 53043</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-cobalt-bright shrink-0" />
                  <span>Sector 62, Noida, India</span>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-between rounded-lg bg-lime px-3 py-2 text-[11px] font-extrabold text-carbon hover:bg-lime-deep transition"
              >
                <span>Open Onboarding Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Lockverse EMI OS. All rights reserved.</p>
          <span className="font-mono text-[10px] text-white/45 hidden sm:inline">
            Android · iOS · Smart TV · EV · Google DLC
          </span>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-white transition">About</Link>
            <Link to="/blog" className="hover:text-white transition">Guides</Link>
            <Link to="/disclaimer" className="hover:text-white transition">Disclaimer</Link>
            <Link to="/privacy-policy" className="hover:text-white transition">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
