import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Factory, Radar, ShieldCheck, Target, X } from "lucide-react";
import { Header, Footer } from "./index";

export const Route = createFileRoute("/manufacturing")({
  component: ManufacturingPage,
  head: () => ({
    meta: [
      { title: "Drone Manufacturing | AeroDrone Robotics" },
      { name: "description", content: "Explore AeroDrone Robotics defence and training UAVs with model names, brochure specifications, imagery and operational applications." },
    ],
  }),
});

type Spec = { label: string; value: string };
type Model = {
  name: string;
  series: string;
  category: string;
  image: string;
  intro: string;
  specs: Spec[];
  operations: string[];
};

const models: Model[] = [
  {
    name: "KAMIKAZE – 5 INCH",
    series: "KAMIKAZE SERIES",
    category: "VTOL FPV / Tactical Platform",
    image: "/drones/fpv.png",
    intro: "The 5-inch KAMIKAZE configuration is presented in the AeroDrone brochure as a VTOL platform for operational reconnaissance and mission-specific applications.",
    specs: [
      { label: "Type", value: "VTOL" }, { label: "Range (one way)", value: "5 km" }, { label: "Endurance", value: "15–20 min" },
      { label: "Weight with payload", value: "1.2 kg" }, { label: "Warhead weight", value: "300–500 gm" }, { label: "OP altitude", value: "3000–4000 m" },
      { label: "Camera", value: "RGB*" }, { label: "OP temperature", value: "−10°C to 45°C" }, { label: "Wind tolerance", value: "20 km/h" }, { label: "Speed", value: "90–120 km/h" },
    ],
    operations: ["High-speed reconnaissance in contested environments", "Precision strike / kamikaze missions", "Close-range battlefield and target confirmation", "Rapid-response tactical missions"],
  },
  {
    name: "KAMIKAZE – 7 INCH",
    series: "KAMIKAZE SERIES",
    category: "VTOL FPV / Tactical Platform",
    image: "/drones/fpv.png",
    intro: "The 7-inch KAMIKAZE configuration provides the middle range and payload configuration shown in the brochure specification matrix.",
    specs: [
      { label: "Type", value: "VTOL" }, { label: "Range (one way)", value: "5–10 km" }, { label: "Endurance", value: "20–25 min" },
      { label: "Weight with payload", value: "3.5 kg" }, { label: "Warhead weight", value: "1–2 kg" }, { label: "OP altitude", value: "3000–4000 m" },
      { label: "Camera", value: "RGB*" }, { label: "OP temperature", value: "−10°C to 45°C" }, { label: "Wind tolerance", value: "20 km/h" }, { label: "Speed", value: "100 km/h" },
    ],
    operations: ["High-speed reconnaissance in contested environments", "Precision strike / kamikaze missions", "Close-range battlefield and target confirmation", "Rapid-response tactical missions", "Tested up to 18,000 ft AMSL and 500–600 ft AGL"],
  },
  {
    name: "KAMIKAZE – 10 INCH",
    series: "KAMIKAZE SERIES",
    category: "VTOL FPV / Tactical Platform",
    image: "/drones/fpv.png",
    intro: "The 10-inch KAMIKAZE configuration is the largest of the three variants listed in the brochure and carries the highest payload and range in this matrix.",
    specs: [
      { label: "Type", value: "VTOL" }, { label: "Range (one way)", value: "10–15 km" }, { label: "Endurance", value: "20–25 min" },
      { label: "Weight with payload", value: "4.5 kg" }, { label: "Warhead weight", value: "2 kg" }, { label: "OP altitude", value: "3000–4000 m" },
      { label: "Camera", value: "RGB*" }, { label: "OP temperature", value: "−10°C to 45°C" }, { label: "Wind tolerance", value: "30 km/h" }, { label: "Speed", value: "100 km/h" },
    ],
    operations: ["High-speed reconnaissance in contested environments", "Precision strike / kamikaze missions", "Close-range battlefield and target confirmation", "Rapid-response tactical missions"],
  },
  {
    name: "AEROABHYAS",
    series: "TRAINING SERIES",
    category: "Training Drone",
    image: "/drones/aeroabhyas.png",
    intro: "AEROABHYAS is the training platform presented in the brochure for basic and advanced pilot training and operational skill development.",
    specs: [
      { label: "Type", value: "Training" }, { label: "Flying modes", value: "Alt Hold, Loiter, Position Hold" }, { label: "Range (one way)", value: "1–2 km" },
      { label: "Endurance", value: "15–20 minutes" }, { label: "Weight with payload", value: "800 g" }, { label: "OP altitude", value: "Up to 3000 m" },
      { label: "Camera (day / moonlight)", value: "RGB" }, { label: "Safety features", value: "RTL, Land Mode" }, { label: "OP temperature", value: "−10°C to 45°C" },
      { label: "Wind tolerance", value: "30 km/h" }, { label: "Speed", value: "25–50 km/h" },
    ],
    operations: ["Basic and advanced UAV pilot training", "Practice of autonomous and assisted flight modes", "Navigation, endurance and safety procedure training", "Skill development for ISR-class UAV operations"],
  },
  {
    name: "VYOMNETRA",
    series: "SURVEILLANCE & DEFENCE SERIES",
    category: "ISR Drone",
    image: "/drones/vyomnetra.jpg",
    intro: "VYOMNETRA is presented as an ISR platform for surveillance, reconnaissance and operational monitoring with day and thermal imaging capability.",
    specs: [
      { label: "Type", value: "ISR" }, { label: "Range (one way)", value: "5 km" }, { label: "Endurance", value: "25–30 minutes" },
      { label: "Weight with payload", value: "3.5 kg" }, { label: "Warhead weight", value: "Up to 1 kg" }, { label: "OP altitude", value: "4000 m" },
      { label: "Camera", value: "2K with 4× Zoom" }, { label: "Thermal image camera", value: "384 × 288" }, { label: "OP temperature", value: "−10°C to 45°C" },
      { label: "Wind tolerance", value: "35 km/h" }, { label: "Speed", value: "25–50 km/h" }, { label: "Modifications", value: "Payload / Grenade dropping" },
    ],
    operations: ["Border / LOC surveillance and real-time intrusion detection", "Urban and semi-urban monitoring for counter-insurgency operations", "Battlefield reconnaissance and short-range enemy position identification", "Night and low-visibility surveillance using thermal payload", "Convoy movement monitoring and ROP support", "Tested up to 18,000 ft AMSL and 500–600 ft AGL"],
  },
  {
    name: "VYOMNETRA (SPOOL)",
    series: "SURVEILLANCE & DEFENCE SERIES",
    category: "Kamikaze / Payload Platform",
    image: "/drones/vyomnetra-spool.jpg",
    intro: "The VYOMNETRA (SPOOL) variant is listed separately in the brochure with a Kamikaze type, FPV camera and customised payload configuration.",
    specs: [
      { label: "Type", value: "Kamikaze" }, { label: "Range (one way)", value: "1, 3, 5, 10 km" }, { label: "Endurance", value: "12–15 min" },
      { label: "Weight with payload", value: "2.8 kg" }, { label: "Warhead weight", value: "Up to 1 kg" }, { label: "OP altitude", value: "4000 m" },
      { label: "Camera", value: "FPV (Cam)" }, { label: "Thermal image camera", value: "None listed" }, { label: "OP temperature", value: "−10°C to 45°C" },
      { label: "Wind tolerance", value: "35 km/h" }, { label: "Speed", value: "25–50 km/h" }, { label: "Modifications", value: "Payload / Customised" },
    ],
    operations: ["Kamikaze role for destruction of enemy VAS/FPV/target systems", "Lightweight and portable deployment support", "Real-time video transmission for target confirmation", "Secure communication link", "For one-time use"],
  },
  {
    name: "VEERNETRA",
    series: "SURVEILLANCE & DEFENCE SERIES",
    category: "VTOL Fixed-Wing UAV",
    image: "/drones/veernetra.jpg",
    intro: "VEERNETRA is the long-range VTOL fixed-wing platform named in the brochure for persistent aerial surveillance and reconnaissance.",
    specs: [
      { label: "Type", value: "VTOL" }, { label: "Range (one way)", value: "Up to 50 km" }, { label: "Endurance", value: "Up to 4 hrs*" },
      { label: "Battery", value: "Up to 4S6P 21,000 mAh Li-Ion" }, { label: "Wingspan / wing area", value: "2224 mm, 3783 cm²" }, { label: "Flight efficiency", value: "1.5 Wh/km" },
      { label: "Speed", value: "40–55 km/h" }, { label: "Maximum take-off weight", value: "4.5 kg" }, { label: "Root / Tip / Average chord", value: "220 mm, 124 mm, 172 mm" },
      { label: "Camera", value: "Customisable" }, { label: "Maximum L/D", value: "15" }, { label: "Sweep", value: "3°" }, { label: "Root / Tip airfoil", value: "NACA 6414, NACA 2410" },
    ],
    operations: ["Long-range aerial surveillance and reconnaissance", "Wide-area observation and monitoring", "Extended-endurance ISR missions", "Dual-perspective airborne observation", "Long-distance route and area monitoring", "Persistent aerial observation support", "Mission-specific camera and communication configurations"],
  },
  {
    name: "VIKRAAL",
    series: "SURVEILLANCE & DEFENCE SERIES",
    category: "VTOL Surveillance & Defence Drone",
    image: "/drones/vikraal.jpg",
    intro: "VIKRAAL is the brochure’s VTOL surveillance and defence platform, combining long-endurance ISR, real-time video and mission-specific payload configurations.",
    specs: [
      { label: "Type", value: "VTOL" }, { label: "Range (one way)", value: "8–10 km" }, { label: "Endurance", value: "35–60 minutes depending on payload / altitude" },
      { label: "OP altitude", value: "Up to 4500 m" }, { label: "Battery", value: "882 watts" }, { label: "Size", value: "820 × 820 × 500 mm" },
      { label: "Wind condition", value: "35 km/h" }, { label: "Speed", value: "45 km/h" }, { label: "OP temperature", value: "−10°C to 45°C" },
      { label: "Weight with payload", value: "6 kg" }, { label: "Failsafe feature", value: "Return to Home on signal loss & low battery" }, { label: "Working principle", value: "Manual flying, Autonomous waypoint flying" },
      { label: "GCS features", value: "Live flight parameters, Real-time video & UAV position" }, { label: "Camera", value: "3-axis gimbal, 4K HD, 4× digital zoom, TI capability" },
      { label: "Modifications", value: "Payload dropping / Multiple grenades dropping / Claymore-mine attachment" },
    ],
    operations: ["Long-endurance ISR and wide-area surveillance", "Border, coastal, and critical infrastructure monitoring", "Command-level reconnaissance and live video feed support", "Autonomous waypoint-based missions"],
  },
  {
    name: "VIKRAAL HIGH ALT (HA)",
    series: "SURVEILLANCE & DEFENCE SERIES",
    category: "VTOL High-Altitude Surveillance & Defence Drone",
    image: "/drones/vikraal.jpg",
    intro: "VIKRAAL HIGH ALT (HA) carries the VIKRAAL platform specifications, with an endurance configuration of 45–60 minutes.",
    specs: [
      { label: "Type", value: "VTOL" }, { label: "Range (one way)", value: "8–10 km" }, { label: "Endurance", value: "45–60 minutes" },
      { label: "OP altitude", value: "Up to 4500 m" }, { label: "Battery", value: "882 watts" }, { label: "Size", value: "820 × 820 × 500 mm" },
      { label: "Wind condition", value: "35 km/h" }, { label: "Speed", value: "45 km/h" }, { label: "OP temperature", value: "−10°C to 45°C" },
      { label: "Weight with payload", value: "6 kg" }, { label: "Failsafe feature", value: "Return to Home on signal loss & low battery" }, { label: "Working principle", value: "Manual flying, Autonomous waypoint flying" },
      { label: "GCS features", value: "Live flight parameters, Real-time video & UAV position" }, { label: "Camera", value: "3-axis gimbal, 4K HD, 4× digital zoom, TI capability" },
      { label: "Modifications", value: "Payload dropping / Multiple grenades dropping / Claymore-mine attachment" },
    ],
    operations: ["Long-endurance ISR and wide-area surveillance", "Border, coastal, and critical infrastructure monitoring", "Command-level reconnaissance and live video feed support", "Autonomous waypoint-based missions", "Tested up to 18,000 ft AMSL and 500–600 ft AGL"],
  },
];

const manufacturingCapabilities = [
  [Factory, "UAV Design & Manufacturing", "Indigenous UAV design, engineering, prototyping and manufacturing for defence, surveillance and training applications."],
  [Radar, "ISR & Surveillance", "Platforms configured for aerial intelligence, reconnaissance, monitoring and real-time video operations."],
  [Target, "Mission Configurations", "The brochure documents payload, camera, thermal and communication configurations across the fleet."],
  [ShieldCheck, "Operational Engineering", "Platforms are specified around range, endurance, altitude, speed, wind tolerance and operating temperature."],
];

function ManufacturingPage() {
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-slate-950 sm:min-h-[640px] lg:min-h-[700px]">
          <video className="absolute inset-0 -z-20 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" aria-label="AeroDrone Robotics drone manufacturing and engineering">
            <source src="/drone-manufacturing-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/20" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/45 via-transparent to-black/15" aria-hidden="true" />
          <div className="mx-auto w-full max-w-[1320px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-4xl text-left text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-sm sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#EF8030]" /> Drone Manufacturing</div>
              <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-7xl">Defence drones engineered for real missions.</h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">AeroDrone Robotics' manufacturing portfolio, spans KAMIKAZE, AEROABHYAS, VYOMNETRA, VEERNETRA and VIKRAAL platforms.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#fleet" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110">Explore the Fleet <ArrowRight className="h-4 w-4" /></a>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/50 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20">Request a Requirement</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Manufacturing Scope</div>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">One manufacturing ecosystem. Multiple mission profiles.</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {manufacturingCapabilities.map(([Icon, title, text]) => { const I = Icon as typeof Factory; return <div key={title as string} className="rounded-2xl border border-border p-6"><I className="h-6 w-6 text-primary" /><h3 className="mt-7 font-display text-xl font-bold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text as string}</p></div>; })}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-white py-14 sm:py-20">
          <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-12 lg:px-8">
            <figure className="overflow-hidden rounded-2xl border border-border bg-slate-50 shadow-lg">
              <img src="/manufacturing-showcase-aerodrone.jpg" alt="AeroDrone Robotics indigenous drone platforms showcased for industrial and defence applications" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-center sm:aspect-[5/3]" />
            </figure>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Designed & Built for Missions</div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Indigenous platforms. Mission-focused engineering.</h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground">Explore AeroDrone Robotics’ UAV ecosystem, from compact FPV platforms to surveillance systems and long-endurance aircraft. Each platform is developed around operational requirements, payload configuration and field conditions.</p>
              <a href="#fleet" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition hover:brightness-110">Explore the Fleet <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>

        <section id="fleet" className="border-b border-border bg-[#f7f7f5] py-16 sm:py-24">
          <div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8">
            <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Brochure Fleet</div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">All UAV names, images & specifications</h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground">The specifications below preserve the terminology and values shown in the supplied AeroDrone Robotics brochure. Where the brochure marks a value as customisable or with an asterisk, that notation is retained.</p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {models.map((m) => {
                const quickSpecs = m.specs.filter((spec) => /range|endurance|camera|altitude|speed|weight|type/i.test(spec.label)).slice(0, 3);
                return (
                  <article key={m.name} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-orange-50/70 p-4 sm:h-[245px] sm:p-6 lg:h-[275px]">
                      <div aria-hidden="true" className="pointer-events-none absolute inset-4 rounded-2xl border border-slate-200/70" />
                      <img src={m.image} alt={`${m.name} AeroDrone Robotics`} className="relative z-10 h-full w-full object-contain object-center" loading="lazy" />
                      <span className="absolute left-6 top-6 z-20 rounded-full border border-white/80 bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary shadow-sm">{m.series}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="font-display text-xl font-bold sm:text-2xl">{m.name}</h3>
                      <p className="mt-1 text-sm font-medium text-muted-foreground">{m.category}</p>
                      <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{m.intro}</p>
                      <div className="mt-5 grid grid-cols-1 gap-2">
                        {quickSpecs.map((spec) => (
                          <div key={`${m.name}-${spec.label}`} className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-3">
                            <span className="text-xs font-semibold text-muted-foreground">{spec.label}</span>
                            <span className="text-right text-sm font-bold text-foreground">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                      <button type="button" onClick={() => setSelectedModel(m)} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                        Know More <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {selectedModel && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-2 backdrop-blur-sm sm:p-4 md:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedModel(null); }}>
                <section role="dialog" aria-modal="true" aria-labelledby="model-modal-title" className="relative my-auto max-h-[96dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-2xl sm:max-h-[92dvh] sm:rounded-3xl">
                  <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-border bg-white/95 px-5 py-4 backdrop-blur sm:px-8">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Full Product Specifications</p>
                      <h3 id="model-modal-title" className="mt-1 font-display text-xl font-bold sm:text-2xl">{selectedModel.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{selectedModel.category}</p>
                    </div>
                    <button type="button" onClick={() => setSelectedModel(null)} aria-label="Close specifications" className="rounded-full border border-border p-2 text-foreground transition hover:bg-slate-100"><X className="h-5 w-5" /></button>
                  </div>
                  <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[0.8fr_1.2fr]">
                    <div>
                      <div className="flex min-h-[220px] items-center justify-center rounded-2xl bg-gradient-to-br from-slate-50 via-white to-orange-50/70 p-5 sm:min-h-[280px]">
                        <img src={selectedModel.image} alt={`${selectedModel.name} drone`} className="max-h-[280px] w-full object-contain" />
                      </div>
                      <p className="mt-4 text-sm leading-6 text-muted-foreground">{selectedModel.intro}</p>
                      <h4 className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-primary">Operational Applications</h4>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                        {selectedModel.operations.map((op) => <li key={op} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />{op}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">Complete Specifications</h4>
                      <dl className="overflow-hidden rounded-2xl border border-border">
                        {selectedModel.specs.map((spec, index) => (
                          <div key={`${selectedModel.name}-full-${spec.label}`} className={`grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-2 px-3 py-3 text-xs sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-4 sm:px-4 sm:text-sm ${index % 2 === 0 ? "bg-slate-50" : "bg-white"}`}>
                            <dt className="font-semibold text-foreground">{spec.label}</dt><dd className="break-words text-muted-foreground">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-4 text-xs leading-5 text-muted-foreground">Specifications are presented as listed in the supplied AeroDrone Robotics brochure. Please contact our team to confirm configuration-specific details.</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-end gap-3 border-t border-border bg-slate-50 px-5 py-4 sm:px-8">
                    <button type="button" onClick={() => setSelectedModel(null)} className="rounded-xl border border-border bg-white px-5 py-3 text-sm font-bold text-foreground transition hover:bg-slate-100">Close</button>
                    <Link to="/contact" onClick={() => setSelectedModel(null)} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:brightness-110">Request Details <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </section>
              </div>
            )}

            <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm leading-6 text-muted-foreground">
              <strong className="text-foreground">Brochure note:</strong> The KAMIKAZE specification table states that the camera can be changed as per the specification required by the end user. The brochure also uses an asterisk on selected entries; those marks are retained where applicable.
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#0a0d0f] p-7 text-white sm:p-10 lg:p-14">
              <div className="max-w-3xl">
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Custom Manufacturing</div>
                <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Need a configuration built around your mission?</h2>
                <p className="mt-5 text-base leading-7 text-white/65">Share your operating environment, payload requirement, endurance target and mission profile with our manufacturing team.</p>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white">Talk to Manufacturing <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
