import { useState } from "react";
import { Check } from "lucide-react";
import { KeyGlyph } from "../BrandMark";

const TIERS = [
  { id: "50", label: "50 Keys", mult: 1, tag: "Starter" },
  { id: "250", label: "250 Keys", mult: 0.88, tag: "-12% Pack" },
  { id: "1000", label: "1,000+ Keys", mult: 0.75, tag: "-25% Pack" }
];

function calcPrice(priceLabel, mult) {
  const num = Number(String(priceLabel).replace(/[^0-9]/g, ""));
  if (!num) return priceLabel;
  return `₹${Math.round(num * mult)}`;
}

export function PricingMatrixSection({ plans, onOpenContact }) {
  const [tierId, setTierId] = useState("250");
  const tier = TIERS.find((t) => t.id === tierId) || TIERS[0];

  return (
    <section id="pricing" className="py-16 lg:py-24 scroll-mt-24">
      <div className="bento-gut">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
              Key Matrix
            </span>
            <h2 className="mt-2 text-[clamp(30px,4vw,52px)] font-bold leading-none text-carbon">
              Transparent packs for every volume.
            </h2>
          </div>

          <div className="inline-flex flex-wrap rounded-2xl bg-carbon p-1.5 shadow-carbon gap-1">
            {TIERS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTierId(t.id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  tierId === t.id ? "bg-lime text-carbon" : "text-white/75 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan) => {
            const featured = plan.slug === "android-keys";
            const price = calcPrice(plan.priceLabel, tier.mult);
            return (
              <div
                key={plan.slug}
                className={`rounded-[26px] p-6 border flex flex-col justify-between transition ${
                  featured
                    ? "bg-carbon text-white border-carbon shadow-bento"
                    : "bg-white text-carbon border-stoneLine hover:border-carbon"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                        featured ? "text-lime" : "text-cobalt"
                      }`}
                    >
                      {plan.platform}
                    </span>
                    {plan.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          featured ? "bg-lime text-carbon" : "bg-sand text-carbon"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-2xl font-bold">{plan.name}</h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-bold">{price}</span>
                    <span className={`text-xs ${featured ? "text-white/60" : "text-carbon/60"}`}>
                      {price === "Custom" ? plan.unitLabel : `${plan.unitLabel} · ${tier.tag}`}
                    </span>
                  </div>

                  <ul
                    className={`mt-5 space-y-2 border-t pt-4 ${
                      featured ? "border-white/10" : "border-stoneLine"
                    }`}
                  >
                    {plan.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs font-semibold">
                        <Check className={`w-4 h-4 shrink-0 ${featured ? "text-lime" : "text-cobalt"}`} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenContact(plan.name)}
                  className="btn-carbon mt-6 w-full h-11 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-2"
                >
                  <KeyGlyph className="w-4 h-4" />
                  <span>Order {plan.name}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
