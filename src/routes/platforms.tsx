import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "./index";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/platforms")({
  component: PlatformsPage,
  head: () => ({
    meta: [
      { title: "UAV Platforms | AeroDrone Robotics" },
      { name: "description", content: "Explore AeroDrone Robotics UAV platforms including VIKRAAL, SARVNETRA, FPV Viraj series, VYOMNETRA and AEROABHYAS." },
    ],
  }),
});

const models = [
  { name: "VIKRAAL", series: "High Altitude Series", type: "Surveillance Drones", specs: ["6.5 Kg tare weight", "40–60 minutes flight time"], image: "https://www.aerodronerobotics.com/assets/img/drones/Vikraal.jpg" },
  { name: "SARVNETRA", series: "High Altitude Series", type: "Surveillance Drones", specs: ["2.2 Kg tare weight", "20–30 minutes flight time"], image: "https://www.aerodronerobotics.com/assets/img/drones/Sarvnetra.jpg" },
  { name: "VIRAJ 1.0", series: "KAMIKAZE Series", type: "FPV (5 INCH)", specs: ["500 gram payload", "10–20 minutes flight time"], image: "https://www.aerodronerobotics.com/assets/img/drones/FPV%205%20Inch.jpg" },
  { name: "VIRAJ 2.0", series: "KAMIKAZE Series", type: "FPV (7 INCH)", specs: ["1 Kg payload", "10–20 minutes flight time"], image: "https://www.aerodronerobotics.com/assets/img/drones/FPV%207%20Inch.jpg" },
  { name: "VIRAJ 3.0", series: "KAMIKAZE Series", type: "FPV (10 INCH)", specs: ["3 Kg payload", "10–20 minutes flight time"], image: "https://www.aerodronerobotics.com/assets/img/drones/FPV%2010%20Inch.jpg" },
  { name: "VIKRAAL (Base Variant)", series: "Surveillance & Defense Series", type: "Surveillance & Defense Drones", specs: ["1.5 Kg payload", "40–45 min without payload", "30–35 min with payload"], image: "https://www.aerodronerobotics.com/assets/img/drones/Vikraal.jpg" },
  { name: "SARVNETRA (Base Variant)", series: "Surveillance Series", type: "Surveillance", specs: ["2.2 Kg tare weight", "40–45 minutes flight time"], image: "https://www.aerodronerobotics.com/assets/img/drones/Sarvnetra.jpg" },
  { name: "VYOMNETRA", series: "Surveillance Series", type: "Surveillance Drones", specs: ["1 Kg", "20–30 min without payload", "30–40 min with payload"], image: "https://www.aerodronerobotics.com/assets/img/drones/Vyomnetra.jpg" },
  { name: "AEROABHYAS", series: "Training Series", type: "Training Drone", specs: ["800 grams tare weight", "20 min endurance"], image: "https://www.aerodronerobotics.com/assets/img/drones/AEROABHYAS.jpg" },
];

function PlatformsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="border-b border-border bg-hero-grid py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Our UAV Fleet</span>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold sm:text-5xl lg:text-6xl">UAV Platforms</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Explore AeroDrone Robotics platforms across high-altitude surveillance, tactical FPV, surveillance & defence and pilot-training categories.</p>
          </div>
        </section>
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {models.map((m) => (
                <article key={m.name} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg">
                  <div className="aspect-[4/3] overflow-hidden bg-[#f18431]"><img src={m.image} alt={m.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" /></div>
                  <div className="p-6">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">{m.series}</div>
                    <h2 className="mt-2 font-display text-xl font-bold">{m.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{m.type}</p>
                    <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm">{m.specs.map((x) => <li key={x}>{x}</li>)}</ul>
                    <a href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Enquire now <ArrowRight className="h-4 w-4" /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
