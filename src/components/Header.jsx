import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Smartphone,
  Tv,
  Zap,
  ShieldCheck,
  Layers,
  ChevronDown,
  Menu,
  X
} from "lucide-react";
import { KeyGlyph, LockverseLogo } from "./BrandMark";

const DEVICE_MENU = [
  { label: "Android Keys", to: "/devices/android", tag: "01 · Phone", icon: Smartphone },
  { label: "iPhone MDM", to: "/devices/iphone", tag: "02 · Apple", icon: Smartphone },
  { label: "Android TV", to: "/devices/tv", tag: "03 · Smart TV", icon: Tv },
  { label: "EV Scooter", to: "/devices/ev", tag: "04 · 2W IoT", icon: Zap },
  { label: "Google DLC", to: "/devices/dlc", tag: "05 · OEM", icon: ShieldCheck }
];

const SERVICE_MENU = [
  { label: "White-Label Suite", to: "/services/white-label", tag: "Your Brand", icon: Layers },
  { label: "Android Locker App", to: "/services/android", tag: "Custom APK", icon: Smartphone },
  { label: "iPhone MDM App", to: "/services/iphone", tag: "Supervised", icon: Smartphone },
  { label: "Android TV App", to: "/services/tv", tag: "TV Overlay", icon: Tv },
  { label: "EV Immobilizer App", to: "/services/ev", tag: "Telematics", icon: Zap }
];

export function Header({ onOpenContact, onSelectPlatform }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const jump = (item) => {
    const to = typeof item === "string" ? item : item.to;
    if (typeof item === "object" && item.platform) {
      onSelectPlatform?.(item.platform);
    }
    setOpenMenu(null);
    setMobileOpen(false);
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 120);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    navigate(to);
  };

  const activeItems = openMenu === "devices" ? DEVICE_MENU : openMenu === "services" ? SERVICE_MENU : [];
  const navCls = (path) =>
    `py-1.5 transition ${
      location.pathname === path ? "text-cobalt underline underline-offset-8 decoration-2" : "hover:text-cobalt"
    }`;

  return (
    <header ref={headerRef} className="sticky top-2 z-50 bento-gut">
      <div className="h-14 sm:h-16 px-3 sm:px-5 rounded-2xl border border-stoneLine bg-alabaster/95 backdrop-blur-md shadow-bento flex items-center justify-between">
        <Link to="/" aria-label="Lockverse Home">
          <LockverseLogo darkText compact />
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-6 text-sm font-bold text-carbon">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === "devices" ? null : "devices")}
            className="inline-flex items-center gap-1 py-1.5 hover:text-cobalt transition"
          >
            <span>Devices</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === "devices" ? "rotate-180" : ""}`} />
          </button>

          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
            className="inline-flex items-center gap-1 py-1.5 hover:text-cobalt transition"
          >
            <span>White-Label</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${openMenu === "services" ? "rotate-180" : ""}`} />
          </button>

          <Link to="/pricing" className={navCls("/pricing")}>
            Pricing
          </Link>
          <Link to="/about" className={navCls("/about")}>
            About
          </Link>
          <Link to="/blog" className={navCls("/blog")}>
            Guides
          </Link>
          <Link to="/faq" className={navCls("/faq")}>
            FAQ
          </Link>
          <Link to="/contact" className={navCls("/contact")}>
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => onOpenContact("Android Keys")}
            className="btn-carbon inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-bold transition"
          >
            <KeyGlyph className="w-4 h-4" />
            <span>Get Keys</span>
          </button>
        </nav>

        {/* Mobile Buttons */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenContact("Android Keys")}
            className="btn-carbon rounded-xl px-3 py-1.5 text-xs font-bold"
          >
            Get Keys
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="rounded-xl bg-carbon p-2 text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mega Drawer */}
      {openMenu && (
        <div className="mt-2 hidden lg:block">
          <div className="rounded-2xl border border-cobalt/30 bg-carbon p-4 shadow-bento grid grid-cols-5 gap-3">
            {activeItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => jump(item)}
                  className="group rounded-xl border border-white/10 bg-carbon-card p-3.5 text-left hover:border-lime transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt/25 text-lime group-hover:bg-lime group-hover:text-carbon transition">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[10px] text-white/55">{item.tag}</span>
                  </div>
                  <span className="mt-3 block text-sm font-bold text-white group-hover:text-lime transition">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 rounded-2xl border border-stoneLine bg-carbon p-4 sm:p-5 text-white shadow-bento space-y-4 max-h-[82svh] overflow-y-auto">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-lime mb-2">
              Devices
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEVICE_MENU.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => jump(item)}
                  className="rounded-xl bg-carbon-card px-3 py-2 text-left text-xs font-bold hover:text-lime transition"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-cobalt-bright mb-2">
              White-Label
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SERVICE_MENU.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => jump(item)}
                  className="rounded-xl bg-carbon-card px-3 py-2 text-left text-xs font-bold hover:text-lime transition"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-xs sm:text-sm font-bold">
            <Link to="/pricing" className="rounded-lg py-1.5 hover:text-lime">Pricing</Link>
            <Link to="/about" className="rounded-lg py-1.5 hover:text-lime">About</Link>
            <Link to="/blog" className="rounded-lg py-1.5 hover:text-lime">Guides</Link>
            <Link to="/faq" className="rounded-lg py-1.5 hover:text-lime">FAQ</Link>
            <Link to="/contact" className="rounded-lg py-1.5 hover:text-lime">Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
}
