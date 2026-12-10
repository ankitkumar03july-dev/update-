import { Crosshair, Eye, GraduationCap, Radar, Target } from "lucide-react";

type Drone = {
  name: string;
  series: string;
  role: string;
  icon: typeof Eye;
  specs: [string, string][];
  matrix: string[];
};

export const brochureDrones: Drone[] = [
  {
    name: "AERO FPV 5 INCH",
    series: "Kamikaze Series",
    role: "VTOL · Precision Strike",
    icon: Crosshair,
    specs: [
      ["Type", "VTOL"], ["Range (one way)", "5 km"], ["Endurance", "15–20 min"],
      ["Weight with payload", "1.2 kg"], ["Warhead weight", "300–500 gm"],
      ["OP altitude", "3000–4000 m"], ["Camera", "RGB*"], ["OP temperature", "-10°C to 45°C"],
      ["Wind tolerance", "20 km/h"], ["Speed", "90–120 km/h"],
    ],
    matrix: [
      "High-speed FPV reconnaissance in contested environments",
      "Precision strike / kamikaze missions",
      "Close-range battlefield ISR and target confirmation",
      "Rapid-response tactical missions",
    ],
  },
  {
    name: "AERO FPV 7 INCH",
    series: "Kamikaze Series",
    role: "VTOL · Medium-range Strike",
    icon: Crosshair,
    specs: [
      ["Type", "VTOL"], ["Range (one way)", "5–10 km"], ["Endurance", "20–25 min"],
      ["Weight with payload", "3.5 kg"], ["Warhead weight", "1–2 kg"],
      ["OP altitude", "3000–4000 m"], ["Camera", "RGB*"], ["OP temperature", "-10°C to 45°C"],
      ["Wind tolerance", "20 km/h"], ["Speed", "100 km/h"],
    ],
    matrix: [
      "Precision strike / kamikaze missions",
      "Close-range battlefield ISR and target confirmation",
      "Rapid-response tactical missions",
    ],
  },
  {
    name: "AERO FPV 10 INCH",
    series: "Kamikaze Series",
    role: "VTOL · Long-range Strike",
    icon: Crosshair,
    specs: [
      ["Type", "VTOL"], ["Range (one way)", "10–15 km"], ["Endurance", "20–25 min"],
      ["Weight with payload", "4.5 kg"], ["Warhead weight", "2 kg"],
      ["OP altitude", "3000–4000 m"], ["Camera", "RGB*"], ["OP temperature", "-10°C to 45°C"],
      ["Wind tolerance", "30 km/h"], ["Speed", "100 km/h"],
    ],
    matrix: [
      "Extended-range precision strike missions",
      "Battlefield ISR and target confirmation",
      "Rapid-response tactical missions",
    ],
  },
  {
    name: "AEROABHYAS",
    series: "Training Drone",
    role: "Pilot Training Platform",
    icon: GraduationCap,
    specs: [
      ["Type", "Training"], ["Flying modes", "Alt Hold, Loiter, Position Hold"],
      ["Range (one way)", "1–2 km"], ["Endurance", "15–20 min"], ["Weight with payload", "800 g"],
      ["OP altitude", "Up to 3000 m"], ["Camera", "RGB (day / moonlight)"],
      ["Safety features", "RTL, Land Mode"], ["OP temperature", "-10°C to 45°C"],
      ["Wind tolerance", "30 km/h"], ["Speed", "25–50 km/h"],
    ],
    matrix: [
      "Basic and advanced UAV pilot training",
      "Practice of autonomous and assisted flight modes",
      "Navigation, endurance and safety procedure training",
      "Skill development for ISR-class UAV operations",
    ],
  },
  {
    name: "VYOMNETRA",
    series: "Surveillance & Defence Drone",
    role: "ISR",
    icon: Eye,
    specs: [
      ["Type", "ISR"], ["Range (one way)", "5 km"], ["Endurance", "25–30 min"],
      ["Weight with payload", "3.5 kg"], ["OP altitude", "4000 m"],
      ["Camera", "2K with 4× zoom"], ["Thermal camera", "384 × 288"],
      ["OP temperature", "-10°C to 45°C"], ["Wind tolerance", "35 km/h"],
      ["Speed", "25–50 km/h"], ["Modifications", "Payload / grenade dropping"],
    ],
    matrix: [
      "Border / LOC surveillance and real-time intrusion detection",
      "Urban and semi-urban monitoring for counter-insurgency operations",
      "Battlefield reconnaissance and short-range enemy position identification",
      "Night and low-visibility surveillance using thermal payload",
      "Convoy movement monitoring and ROP support",
    ],
  },
  {
    name: "VYOMNETRA (SPOOL)",
    series: "Surveillance & Defence Drone",
    role: "Kamikaze · Single-use",
    icon: Target,
    specs: [
      ["Type", "Kamikaze"], ["Range (one way)", "1, 3, 5, 10 km"], ["Endurance", "12–15 min"],
      ["Weight with payload", "2.8 kg"], ["OP altitude", "4000 m"], ["Camera", "FPV cam"],
      ["Thermal camera", "None"], ["OP temperature", "-10°C to 45°C"],
      ["Wind tolerance", "35 km/h"], ["Speed", "25–50 km/h"], ["Modifications", "Payload / customised"],
    ],
    matrix: [
      "Kamikaze role for destruction of enemy VAs / VPs / targets",
      "Lightweight and portable deployment system",
      "Real-time video transmission for target confirmation",
      "Secure communication link",
      "Only for one-time use",
    ],
  },
  {
    name: "SARVNETRA",
    series: "Surveillance & Reconnaissance (ISR)",
    role: "ISR · 60-minute endurance",
    icon: Radar,
    specs: [
      ["Type", "ISR"], ["Range (one way)", "7–8 km"], ["Endurance", "60 min"],
      ["Battery", "325 watts"], ["Size", "650 × 650 × 330 mm"],
      ["Wind condition", "30 km/h (max)"], ["Speed", "45 km/h"],
      ["OP temperature", "-10°C to 45°C"], ["Weight with payload", "4 kg"],
      ["Camera", "3-axis gimbal, 4K HD, 4× digital zoom, TI capability"],
      ["GCS features", "Live flight parameters, real-time video streaming"],
      ["Failsafe", "Return to Home on low battery & signal loss"],
      ["Working principle", "Manual flying, autonomous waypoint flying"],
      ["OP altitude", "3000–4000 m"],
    ],
    matrix: [
      "Short to medium-range ISR missions",
      "Urban, semi-urban and infrastructure surveillance",
      "Static asset and perimeter security",
      "Day and night observation support",
    ],
  },
  {
    name: "VIKRAAL",
    series: "Surveillance & Defence Drone",
    role: "VTOL · Long-endurance ISR",
    icon: Eye,
    specs: [
      ["Type", "VTOL"], ["Range (one way)", "8–10 km"],
      ["Endurance", "35–60 min (payload / altitude dependent)"], ["OP altitude", "Up to 4500 m"],
      ["Battery", "882 watts"], ["Size", "820 × 820 × 500 mm"], ["Wind condition", "35 km/h"],
      ["Speed", "45 km/h"], ["OP temperature", "-10°C to 45°C"], ["Weight with payload", "6 kg"],
      ["Failsafe", "Return to Home on signal loss & low battery"],
      ["Working principle", "Manual flying, autonomous waypoint flying"],
      ["GCS features", "Live flight parameters, real-time video & UAV position"],
      ["Camera", "3-axis gimbal, 4K HD, 4× digital zoom, TI capability"],
      ["Modifications", "Payload dropping / multiple grenades / claymore-mine attachment"],
    ],
    matrix: [
      "Long-endurance ISR and wide-area surveillance",
      "Border, coastal and critical infrastructure monitoring",
      "Command-level reconnaissance and live video feed support",
      "Autonomous waypoint-based missions",
    ],
  },
];

const summary: string[][] = [
  ["KAMIKAZE (5\")", "VTOL", "5 km", "15–20 min", "1.2 kg", "300–500 gm", "3000–4000 m", "RGB*", "—", "20 km/h", "90–120 km/h"],
  ["KAMIKAZE (7\")", "VTOL", "5–10 km", "20–25 min", "3.5 kg", "1–2 kg", "3000–4000 m", "RGB*", "—", "20 km/h", "100 km/h"],
  ["KAMIKAZE (10\")", "VTOL", "10–15 km", "20–25 min", "4.5 kg", "2 kg", "3000–4000 m", "RGB*", "—", "30 km/h", "100 km/h"],
  ["AEROABHYAS", "Training", "1–2 km", "15–20 min", "800 gm", "—", "3000 m", "RGB", "—", "30 km/h", "25–50 km/h"],
  ["VYOMNETRA", "VTOL", "5 km", "25–30 min", "3.5 kg", "Up to 1 kg", "4000 m", "2K, 4× zoom", "384×288", "35 km/h", "25–50 km/h"],
  ["VYOMNETRA (SPOOL)", "Kamikaze", "1,3,5,10 km", "12–15 min", "2.8 kg", "Up to 1 kg", "4000 m", "FPV cam", "—", "35 km/h", "25–50 km/h"],
  ["SARVNETRA", "ISR", "7–8 km", "60 min", "4 kg", "—", "<350 m AGL", "4K HD gimbal", "Optional TI", "30 km/h", "45 km/h"],
  ["VIKRAAL", "VTOL", "8–10 km", "35–60 min", "6 kg", "—", "4500 m", "4K HD gimbal", "Optional TI", "35 km/h", "45 km/h"],
];

const headers = ["Model", "Type", "Range", "Endurance", "Weight", "Warhead", "OP alt", "Camera", "Thermal", "Wind", "Speed"];

export function BrochureFleet() {
  return (
    <>
      <section id="fleet" className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
              Defence Drones
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl lg:text-4xl">Our Drone Fleet</h2>
            <p className="mt-4 text-sm text-muted-foreground sm:text-base">
              Kamikaze, ISR, surveillance and training UAVs engineered for the Indian Armed Forces — full specifications and operational matrix for every platform.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 xl:grid-cols-3">
            {brochureDrones.map((d) => {
              const Icon = d.icon;
              return (
                <article key={d.name} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-md sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex shrink-0 rounded-lg bg-primary/15 p-2.5 text-primary"><Icon className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{d.series}</div>
                      <h3 className="mt-1 font-display text-lg font-bold leading-tight break-words sm:text-xl">{d.name}</h3>
                      <p className="text-xs text-muted-foreground">{d.role}</p>
                    </div>
                  </div>

                  <dl className="mt-5 divide-y divide-border/70 border-y border-border/70 text-sm">
                    {d.specs.map(([k, v]) => (
                      <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-1.5">
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd className="text-right font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Operational Matrix</div>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                      {d.matrix.map((m) => <li key={m}>• {m}</li>)}
                    </ul>
                  </div>

                  <a href="/contact" className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
                    Request Details
                  </a>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">*The camera can be customized or replaced based on the end user's specific operational requirements.</p>
        </div>
      </section>

      <section className="border-b border-border bg-muted/50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Summary of Specifications</h2>
          <p className="mt-2 text-sm text-muted-foreground">Swipe horizontally to view all columns.</p>
           <div role="region" aria-label="Drone specifications comparison" tabIndex={0} className="mt-6 -mx-4 max-w-[calc(100vw-2rem)] overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-primary/10 text-xs uppercase tracking-wider text-primary">
                  {headers.map((h) => <th key={h} className="whitespace-nowrap border border-border px-3 py-2 font-semibold">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {summary.map((row) => (
                  <tr key={row[0]} className="odd:bg-background even:bg-card">
                    {row.map((cell, i) => (
                      <td key={i} className={`whitespace-nowrap border border-border px-3 py-2 ${i === 0 ? "font-semibold" : "text-muted-foreground"}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
