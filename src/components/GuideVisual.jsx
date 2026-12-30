export function GuideVisual({ slug, compact = false }) {
  const heightClass = compact
    ? "h-40 sm:h-44"
    : "h-48 sm:h-56 max-w-2xl";

  if (slug === "google-dlc-vs-enterprise-keys") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-stoneLine bg-[#0E183A] ${heightClass}`}>
        <svg viewBox="0 0 640 340" className="h-full w-full" aria-label="Google DLC vs Android Keys visual">
          <rect width="640" height="340" fill="#0E183A" />
          {/* Left Side: Google DLC */}
          <rect x="28" y="28" width="268" height="218" rx="18" fill="#172554" stroke="#60A5FA" strokeWidth="2" />
          <text x="52" y="64" fill="#60A5FA" fontSize="14" fontWeight="700" fontFamily="monospace">OPTION A · GOOGLE DLC</text>
          <rect x="52" y="84" width="220" height="58" rx="12" fill="#0B132B" />
          <g fill="#C9F31D">
            <rect x="74" y="98" width="6" height="30" />
            <rect x="86" y="98" width="4" height="30" />
            <rect x="96" y="98" width="9" height="30" />
            <rect x="112" y="98" width="5" height="30" />
            <rect x="124" y="98" width="8" height="30" />
          </g>
          <text x="150" y="118" fill="#FFFFFF" fontSize="14" fontWeight="700">IMEI Bind</text>
          <text x="52" y="174" fill="#FFFFFF" fontSize="15" fontWeight="700">Zero APK Sideload</text>
          <text x="52" y="198" fill="#94A3B8" fontSize="13">Certified Android models</text>
          <rect x="52" y="212" width="126" height="20" rx="10" fill="#2563EB" />
          <text x="68" y="226" fill="#FFFFFF" fontSize="11" fontWeight="700">OS-LEVEL LOCK</text>

          {/* Right Side: Universal Android Keys */}
          <rect x="344" y="28" width="268" height="218" rx="18" fill="#172554" stroke="#C9F31D" strokeWidth="2" />
          <text x="368" y="64" fill="#C9F31D" fontSize="14" fontWeight="700" fontFamily="monospace">OPTION B · ANDROID KEYS</text>
          <rect x="368" y="84" width="220" height="58" rx="12" fill="#0B132B" />
          <rect x="386" y="95" width="36" height="36" rx="6" fill="#FFFFFF" />
          <rect x="392" y="101" width="10" height="10" fill="#172554" />
          <rect x="406" y="101" width="10" height="10" fill="#172554" />
          <rect x="392" y="115" width="10" height="10" fill="#172554" />
          <text x="438" y="118" fill="#FFFFFF" fontSize="14" fontWeight="700">30s QR Scan</text>
          <text x="368" y="174" fill="#FFFFFF" fontSize="15" fontWeight="700">Works on All Brands</text>
          <text x="368" y="198" fill="#94A3B8" fontSize="13">Any showroom OEM phone</text>
          <rect x="368" y="212" width="136" height="20" rx="10" fill="#C9F31D" />
          <text x="382" y="226" fill="#172554" fontSize="11" fontWeight="800">UNIVERSAL KEY</text>

          {/* Bottom Unified Bar */}
          <rect x="130" y="268" width="380" height="44" rx="22" fill="#C9F31D" />
          <text x="320" y="295" textAnchor="middle" fill="#172554" fontSize="15" fontWeight="800">
            Managed Together in 1 Lockverse Panel
          </text>
        </svg>
      </div>
    );
  }

  if (slug === "park-safe-ev-immobilization") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-stoneLine bg-[#0E183A] ${heightClass}`}>
        <svg viewBox="0 0 640 340" className="h-full w-full" aria-label="0 km/h Safe-Lock EV Scooter visual">
          <rect width="640" height="340" fill="#0E183A" />
          {/* Left Card: Moving Ride */}
          <rect x="28" y="34" width="262" height="272" rx="20" fill="#172554" stroke="#C9F31D" strokeWidth="2" />
          <circle cx="80" cy="82" r="22" fill="#C9F31D" fillOpacity="0.2" />
          <text x="116" y="78" fill="#C9F31D" fontSize="13" fontWeight="700" fontFamily="monospace">WHILE RIDING</text>
          <text x="116" y="98" fill="#FFFFFF" fontSize="22" fontWeight="800">45 km/h</text>
          {/* Mini Scooter */}
          <circle cx="110" cy="200" r="22" fill="#0B132B" stroke="#C9F31D" strokeWidth="4" />
          <circle cx="215" cy="200" r="22" fill="#0B132B" stroke="#C9F31D" strokeWidth="4" />
          <path d="M110 200 L185 200 L198 138 L215 200" stroke="#60A5FA" strokeWidth="6" fill="none" strokeLinecap="round" />
          <line x1="72" y1="226" x2="250" y2="226" stroke="#C9F31D" strokeWidth="3" strokeDasharray="10 8" />
          <rect x="52" y="246" width="214" height="38" rx="12" fill="#C9F31D" fillOpacity="0.18" />
          <text x="159" y="270" textAnchor="middle" fill="#C9F31D" fontSize="13" fontWeight="800">
            NEVER LOCKS MID-RIDE
          </text>

          {/* Center Arrow */}
          <path d="M300 170 L338 170" stroke="#C9F31D" strokeWidth="4" strokeLinecap="round" />
          <polygon points="334,160 350,170 334,180" fill="#C9F31D" />

          {/* Right Card: Parked at 0 km/h */}
          <rect x="356" y="34" width="256" height="272" rx="20" fill="#172554" stroke="#FF6B4A" strokeWidth="2" />
          <text x="382" y="78" fill="#FF6B4A" fontSize="13" fontWeight="700" fontFamily="monospace">WHEN PARKED</text>
          <text x="382" y="102" fill="#FFFFFF" fontSize="24" fontWeight="800">0 km/h</text>
          {/* Lock Icon */}
          <circle cx="484" cy="182" r="42" fill="#E84A27" fillOpacity="0.2" stroke="#FF6B4A" strokeWidth="2" />
          <rect x="466" y="176" width="36" height="28" rx="6" fill="#FF6B4A" />
          <path d="M474 176 V166 A10 10 0 0 1 494 166 V176" fill="none" stroke="#FFFFFF" strokeWidth="4" />
          <rect x="380" y="246" width="208" height="38" rx="12" fill="#E84A27" />
          <text x="484" y="270" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
            SAFE PARK-LOCK ACTIVE
          </text>
        </svg>
      </div>
    );
  }

  if (slug === "iphone-abm-supervision-guide") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-stoneLine bg-[#0E183A] ${heightClass}`}>
        <svg viewBox="0 0 640 340" className="h-full w-full" aria-label="iPhone ABM Supervision visual">
          <rect width="640" height="340" fill="#0E183A" />
          {/* Step 1: Apple ABM */}
          <rect x="28" y="68" width="166" height="204" rx="20" fill="#172554" stroke="#60A5FA" strokeWidth="2" />
          <text x="48" y="106" fill="#60A5FA" fontSize="12" fontWeight="700" fontFamily="monospace">STEP 01</text>
          <text x="48" y="132" fill="#FFFFFF" fontSize="18" fontWeight="800">Apple ABM</text>
          <text x="48" y="156" fill="#94A3B8" fontSize="13">DEP Supervision</text>
          <rect x="48" y="184" width="126" height="58" rx="12" fill="#0B132B" />
          <text x="111" y="218" textAnchor="middle" fill="#C9F31D" fontSize="13" fontWeight="700">Erase Locked</text>

          {/* Arrow */}
          <path d="M204 170 L236 170" stroke="#C9F31D" strokeWidth="4" strokeLinecap="round" />

          {/* Step 2: iPhone Lock Screen */}
          <rect x="242" y="28" width="160" height="284" rx="28" fill="#09122E" stroke="#60A5FA" strokeWidth="4" />
          <rect x="286" y="42" width="72" height="14" rx="7" fill="#000000" />
          <text x="322" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="800">9:30</text>
          <rect x="260" y="122" width="124" height="114" rx="16" fill="#172554" stroke="#FF6B4A" strokeWidth="2" />
          <text x="322" y="150" textAnchor="middle" fill="#FF6B4A" fontSize="12" fontWeight="700">EMI OVERDUE</text>
          <text x="322" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Pay or Call</text>
          <rect x="272" y="192" width="100" height="28" rx="8" fill="#C9F31D" />
          <text x="322" y="210" textAnchor="middle" fill="#172554" fontSize="11" fontWeight="800">PAY UNLOCK</text>

          {/* Arrow */}
          <path d="M412 170 L444 170" stroke="#C9F31D" strokeWidth="4" strokeLinecap="round" />

          {/* Step 3: Clean Release */}
          <rect x="450" y="68" width="162" height="204" rx="20" fill="#172554" stroke="#C9F31D" strokeWidth="2" />
          <text x="470" y="106" fill="#C9F31D" fontSize="12" fontWeight="700" fontFamily="monospace">STEP 03</text>
          <text x="470" y="132" fill="#FFFFFF" fontSize="18" fontWeight="800">Final Pay</text>
          <circle cx="531" cy="198" r="34" fill="#C9F31D" />
          <path d="M515 198 L527 210 L549 186" fill="none" stroke="#172554" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  if (slug === "smart-tv-upi-lock-workflow") {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-stoneLine bg-[#0E183A] ${heightClass}`}>
        <svg viewBox="0 0 640 340" className="h-full w-full" aria-label="Smart TV Corner Alert and UPI Lock visual">
          <rect width="640" height="340" fill="#0E183A" />
          {/* Left TV: Reminder */}
          <rect x="28" y="48" width="268" height="176" rx="14" fill="#09122E" stroke="#64748B" strokeWidth="5" />
          <rect x="112" y="224" width="100" height="10" rx="4" fill="#475569" />
          <text x="48" y="84" fill="#60A5FA" fontSize="12" fontWeight="700" fontFamily="monospace">BEFORE DUE DATE</text>
          <text x="48" y="114" fill="#FFFFFF" fontSize="18" fontWeight="800">Live TV Playing</text>
          <rect x="148" y="138" width="134" height="70" rx="10" fill="#172554" stroke="#C9F31D" strokeWidth="2" />
          <text x="162" y="162" fill="#C9F31D" fontSize="10" fontWeight="800">EMI DUE IN 2D</text>
          <text x="162" y="182" fill="#FFFFFF" fontSize="11">Corner Notice</text>
          <text x="162" y="276" textAnchor="middle" fill="#94A3B8" fontSize="13" fontWeight="700">No Stream Interruption</text>

          {/* Arrow */}
          <path d="M306 138 L334 138" stroke="#C9F31D" strokeWidth="4" strokeLinecap="round" />

          {/* Right TV: Full UPI QR Lock */}
          <rect x="344" y="48" width="268" height="176" rx="14" fill="#172554" stroke="#FF6B4A" strokeWidth="5" />
          <rect x="428" y="224" width="100" height="10" rx="4" fill="#475569" />
          {/* QR Box */}
          <rect x="372" y="82" width="76" height="76" rx="8" fill="#FFFFFF" />
          <rect x="384" y="94" width="20" height="20" fill="#172554" />
          <rect x="416" y="94" width="20" height="20" fill="#172554" />
          <rect x="384" y="126" width="20" height="20" fill="#172554" />
          <rect x="416" y="126" width="20" height="20" fill="#2563EB" />
          <text x="466" y="106" fill="#FF6B4A" fontSize="12" fontWeight="800">OVERDUE LOCK</text>
          <text x="466" y="130" fill="#FFFFFF" fontSize="16" fontWeight="800">Scan UPI QR</text>
          <rect x="466" y="144" width="116" height="26" rx="8" fill="#C9F31D" />
          <text x="524" y="161" textAnchor="middle" fill="#172554" fontSize="11" fontWeight="800">UNLOCK 0.8s</text>
          <text x="478" y="276" textAnchor="middle" fill="#C9F31D" fontSize="13" fontWeight="700">Instant Resume After Pay</text>
        </svg>
      </div>
    );
  }

  /* Default: Pre-Due Reminders Cut Late EMIs by 68% */
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-stoneLine bg-[#0E183A] ${heightClass}`}>
      <svg viewBox="0 0 640 340" className="h-full w-full" aria-label="Pre-due UPI EMI reminder flow visual">
        <rect width="640" height="340" fill="#0E183A" />
        {/* Step 1: T-3 Banner */}
        <rect x="28" y="54" width="176" height="232" rx="22" fill="#172554" stroke="#60A5FA" strokeWidth="2" />
        <text x="48" y="90" fill="#60A5FA" fontSize="12" fontWeight="700" fontFamily="monospace">T-3 DAYS</text>
        <text x="48" y="116" fill="#FFFFFF" fontSize="18" fontWeight="800">Polite Alert</text>
        <rect x="48" y="140" width="136" height="72" rx="12" fill="#0B132B" stroke="#C9F31D" strokeWidth="1.5" />
        <text x="62" y="168" fill="#C9F31D" fontSize="12" fontWeight="700">EMI ₹1,650 Due</text>
        <rect x="62" y="182" width="90" height="20" rx="6" fill="#C9F31D" />
        <text x="107" y="196" textAnchor="middle" fill="#172554" fontSize="10" fontWeight="800">TAP TO PAY</text>
        <text x="48" y="254" fill="#94A3B8" fontSize="12">Customer stays happy</text>

        {/* Arrow 1 */}
        <path d="M214 170 L242 170" stroke="#C9F31D" strokeWidth="4" strokeLinecap="round" />

        {/* Step 2: 1-Tap UPI */}
        <rect x="250" y="54" width="150" height="232" rx="22" fill="#172554" stroke="#C9F31D" strokeWidth="2" />
        <text x="270" y="90" fill="#C9F31D" fontSize="12" fontWeight="700" fontFamily="monospace">INSTANT UPI</text>
        <text x="270" y="116" fill="#FFFFFF" fontSize="18" fontWeight="800">Paid Early</text>
        <circle cx="325" cy="186" r="36" fill="#C9F31D" />
        <path d="M308 186 L320 198 L344 174" fill="none" stroke="#172554" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="325" y="254" textAnchor="middle" fill="#C9F31D" fontSize="12" fontWeight="700">No Lock Triggered</text>

        {/* Arrow 2 */}
        <path d="M410 170 L438 170" stroke="#C9F31D" strokeWidth="4" strokeLinecap="round" />

        {/* Step 3: Result Metric */}
        <rect x="446" y="54" width="166" height="232" rx="22" fill="#C9F31D" />
        <text x="468" y="96" fill="#172554" fontSize="12" fontWeight="800" fontFamily="monospace">SHOP RESULT</text>
        <text x="468" y="168" fill="#172554" fontSize="52" fontWeight="800">-68%</text>
        <text x="468" y="202" fill="#172554" fontSize="16" fontWeight="800">Late EMIs</text>
        <text x="468" y="232" fill="#172554" fontSize="12" fontWeight="600">Faster cashflow &amp;</text>
        <text x="468" y="250" fill="#172554" fontSize="12" fontWeight="600">zero follow-up calls</text>
      </svg>
    </div>
  );
}
