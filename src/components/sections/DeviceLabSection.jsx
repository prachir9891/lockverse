import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Smartphone, Tv, Zap } from "lucide-react";
import { KeyGlyph } from "../BrandMark";
import { AndroidSimulator } from "../AndroidSimulator";
import { IphoneSimulator } from "../IphoneSimulator";
import { SmartTvSimulator } from "../SmartTvSimulator";
import { EvScooterSimulator } from "../EvScooterSimulator";

const PLATFORMS = [
  { id: "android", num: "01", name: "Android Keys", tag: "Phone EMI", icon: Smartphone },
  { id: "iphone", num: "02", name: "iPhone MDM", tag: "Apple iOS", icon: Smartphone },
  { id: "tv", num: "03", name: "Android TV", tag: "Smart TV", icon: Tv },
  { id: "ev", num: "04", name: "EV Scooter", tag: "2W Telematics", icon: Zap }
];

export function DeviceLabSection({ onOpenContact, selectedPlatform, onSelectPlatform }) {
  const [internalPlatform, setInternalPlatform] = useState("android");
  const platform = selectedPlatform ?? internalPlatform;
  const setPlatform = (next) => {
    setInternalPlatform(next);
    onSelectPlatform?.(next);
  };
  const [tvMode, setTvMode] = useState("unlocked");
  const [evStatus, setEvStatus] = useState("paid");

  const activePlatform = PLATFORMS.find((p) => p.id === platform) || PLATFORMS[0];

  return (
    <section id="device-lab" className="py-16 lg:py-24 bg-sand/70 border-b border-stoneLine scroll-mt-20">
      <div className="bento-gut">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-stoneLine">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
              Unified Device Lab
            </span>
            <h2 className="mt-2 text-[clamp(32px,4vw,52px)] font-bold leading-none text-carbon">
              Test every device before you buy keys.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/devices/${activePlatform.id}`}
              className="inline-flex h-12 items-center gap-1.5 rounded-xl bg-white border border-stoneLine px-4 text-sm font-bold text-carbon hover:border-carbon transition"
            >
              <span>Open {activePlatform.name} Page</span>
              <ArrowUpRight className="w-4 h-4 text-cobalt" />
            </Link>
            <button
              type="button"
              onClick={() => onOpenContact(activePlatform.name)}
              className="btn-carbon inline-flex h-12 items-center gap-2 rounded-xl px-5 text-sm font-bold"
            >
              <KeyGlyph className="w-5 h-5" />
              <span>Get {activePlatform.name}</span>
            </button>
          </div>
        </div>

        {/* Sticky Left Platform Rail + Right Interactive Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-8 lg:gap-10 items-start">
          {/* Left Vertical Selector Rail */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3.5">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              const selected = platform === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatform(p.id)}
                  className={`rounded-2xl p-4 text-left transition-all duration-300 border flex items-center justify-between gap-3 ${
                    selected
                      ? "bg-carbon text-white border-carbon shadow-carbon -translate-y-0.5"
                      : "bg-white text-carbon border-stoneLine hover:border-carbon"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                        selected ? "bg-lime text-carbon" : "bg-sand text-carbon"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="block text-sm font-bold">{p.name}</span>
                      <span
                        className={`block font-mono text-[10px] ${
                          selected ? "text-cobalt-bright" : "text-carbon/55"
                        }`}
                      >
                        {p.tag}
                      </span>
                    </div>
                  </div>
                  <span className={`font-mono text-xs font-bold ${selected ? "text-lime" : "text-carbon/40"}`}>
                    {p.num}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Simulator Stage */}
          <div className="rounded-[24px] sm:rounded-[28px] bg-carbon p-4 sm:p-7 text-white shadow-bento min-h-[420px] sm:min-h-[500px] flex flex-col justify-center">
            {platform === "android" && <AndroidSimulator />}
            {platform === "iphone" && <IphoneSimulator />}
            {platform === "tv" && (
              <div className="stage-enter">
                <SmartTvSimulator mode={tvMode} onModeChange={setTvMode} />
              </div>
            )}
            {platform === "ev" && (
              <div className="stage-enter">
                <EvScooterSimulator status={evStatus} onStatusChange={setEvStatus} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
