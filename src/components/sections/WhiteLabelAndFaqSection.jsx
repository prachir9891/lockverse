import { Link } from "react-router-dom";
import { Smartphone, Tv, Zap, ArrowRight } from "lucide-react";
import { KeyGlyph } from "../BrandMark";
import { WhiteLabelSimulator } from "../WhiteLabelSimulator";
import { FaqSection } from "./FaqSection";

const SERVICES = [
  { slug: "android", title: "Android Locker APK", tag: "Custom APK", icon: Smartphone },
  { slug: "iphone", title: "iPhone MDM App", tag: "Apple DEP", icon: Smartphone },
  { slug: "tv", title: "Android TV App", tag: "TV Overlay", icon: Tv },
  { slug: "ev", title: "EV Scooter App", tag: "0 km/h Lock", icon: Zap }
];

export function WhiteLabelAndFaqSection({ faqs, onOpenContact }) {
  return (
    <>
      {/* White-Label Visual Band — Interactive Brand & Lock Engine Simulator */}
      <section className="py-16 lg:py-24 bg-white border-y border-stoneLine">
        <div className="bento-gut grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-12 items-center">
          <WhiteLabelSimulator />

          <div className="flex flex-col justify-between gap-8">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                White-Label Suite
              </span>
              <h2 className="mt-3 text-[clamp(30px,3.8vw,48px)] font-bold leading-[1.03] text-carbon">
                Your brand, your logo, our lock engine.
              </h2>
              <p className="mt-4 text-base text-carbon/70">
                Launch custom customer apps and a dealer web portal under your domain in days.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className="group rounded-2xl border border-stoneLine bg-alabaster p-4 hover:border-carbon transition flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-carbon text-lime">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div>
                          <span className="block text-sm font-bold text-carbon">{svc.title}</span>
                          <span className="block font-mono text-[10px] text-carbon/55">{svc.tag}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-carbon group-hover:translate-x-1 transition" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenContact("White-Label")}
                className="btn-carbon inline-flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-bold"
              >
                <KeyGlyph className="w-4 h-4" />
                <span>Launch White-Label</span>
              </button>
              <Link
                to="/services/white-label"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-cobalt-soft border border-cobalt/20 px-5 text-sm font-bold text-cobalt hover:bg-cobalt hover:text-white transition"
              >
                <span>View Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} onOpenContact={onOpenContact} />
    </>
  );
}
