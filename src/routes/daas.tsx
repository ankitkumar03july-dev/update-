import { createFileRoute, Link } from "@tanstack/react-router";
import { Header, Footer, DaaS } from "./index";
import {
  ShieldCheck, Factory, Map, Sprout, Siren, Sparkles, Users,
  Radar, Thermometer, Radio, Lock, Timer, Globe2, BadgeCheck, ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/daas")({
  component: DaaSPage,
  head: () => ({
    meta: [
      { title: "Drone as a Service (DaaS) | Nationwide UAV Operations — AeroDrone Robotics" },
      { name: "description", content: "Professional Drone-as-a-Service across India — defence surveillance, industrial inspection, mapping, agriculture, disaster response — delivered by DGCA-certified pilots." },
      { property: "og:title", content: "Drone as a Service — AeroDrone Robotics" },
      { property: "og:description", content: "End-to-end UAV operations without capital investment — mission planning, execution and reporting by DGCA-certified pilots on indigenous drones." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/daas" }],
  }),
});

function DaaSPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-slate-950 sm:min-h-[640px] lg:min-h-[700px]">
          <video className="absolute inset-0 -z-20 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" aria-label="AeroDrone Robotics drone operations and aerial services">
            <source src="/drone-as-a-service-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/20" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/45 via-transparent to-black/15" aria-hidden="true" />
          <div className="mx-auto w-full max-w-[1320px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-4xl text-left text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-sm sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#EF8030]" /> Drone as a Service (DaaS)</div>
              <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-7xl">Drone operations, delivered end to end.</h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">Full UAV operations delivered by experts — from mission planning to execution and reporting — using indigenous drones and DGCA-certified pilots. No equipment investment required.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110">Explore Our Services <ArrowRight className="h-4 w-4" /></a>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/50 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20">Request a Requirement</Link>
              </div>
            </div>
          </div>
        </section>
        <Intro />
        <Domains />
        <Capabilities />
        <IndustriesServed />
        <DaaS />
      </main>
      <Footer />
    </div>
  );
}



function Intro() {
  return (
    <section className="border-b border-border py-20">
      <div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
          Drone as a Service by AeroDrone Robotics
        </div>
        <h2 className="mt-5 font-display text-3xl font-bold sm:text-4xl">
          End-to-End Drone Operations for Defence, Industry, Agriculture & Infrastructure
        </h2>
        <p className="mt-5 text-muted-foreground">
          At AeroDrone Robotics, we don't just manufacture drones — <span className="font-semibold text-foreground">we execute complete UAV missions for you</span>. Through our Drone as a Service (DaaS) model, we provide fully managed drone operations for surveillance, mapping, inspection, agriculture spraying, training and aerial event coverage.
        </p>
        <p className="mt-4 text-muted-foreground">
          Whether it's a defence deployment, industrial inspection, manpower security upgrade, smart farming solution or a large-scale public event, we deliver reliable drone services operated by <span className="font-semibold text-foreground">DGCA-certified pilots</span> using <span className="font-semibold text-foreground">indigenous UAV platforms</span> developed and tested in-house.
        </p>
      </div>
    </section>
  );
}

function Domains() {
  const domains = [
    { i: ShieldCheck, t: "Defence & Tactical Surveillance" },
    { i: Factory, t: "Industrial & Infrastructure Inspection" },
    { i: Map, t: "Mapping, Surveying & GIS Data Collection" },
    { i: Sprout, t: "Agricultural & Environmental Monitoring" },
    { i: Siren, t: "Emergency Response & Disaster Management" },
    { i: Sparkles, t: "Drone Light Shows & Aerial Entertainment" },
    { i: Users, t: "Manpower Security Enhancement" },
  ];
  return (
    <section className="border-b border-border bg-muted/50 py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">Our service covers multiple operational domains</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {domains.map(({ i: Icon, t }) => (
            <div key={t} className="rounded-xl border border-border bg-card p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-primary/60">
              <span className="inline-flex rounded-lg bg-primary/15 p-3 text-primary"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-4 font-display text-base font-semibold">{t}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const caps = [
    { i: Radar, t: "Advanced Mission Planning", image: "/daas-capability-mission-planning.png", alt: "Drone mission planning with mapped waypoints and flight route" },
    { i: Thermometer, t: "RGB, Thermal, LiDAR & Multispectral Data Capture", image: "/daas-capability-multispectral.png", alt: "Drone capturing RGB, thermal, LiDAR and multispectral survey data" },
    { i: Radio, t: "Real-Time Video & Data Relay", image: "/daas-capability-video-relay.png", alt: "Drone transmitting live video and mission data to operators" },
    { i: Lock, t: "Secure, Encrypted Communication", image: "/daas-capability-secure-network.png", alt: "Secure drone communication network with encrypted links" },
    { i: Timer, t: "Long-Endurance & High-Altitude Flights", image: "/daas-capability-high-altitude.png", alt: "Drone operations in high-altitude mountain environments" },
    { i: Globe2, t: "Nationwide Deployment", image: "/daas-capability-nationwide.png", alt: "Drone deployment network spanning locations across India" },
    { i: BadgeCheck, t: "Trained & Licensed Drone Pilots", image: "/daas-capability-trained-pilots.png", alt: "AeroDrone Robotics pilots conducting hands-on drone training" },
  ];
  return (
    <section className="border-b border-border py-14 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1320px] text-left">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Our Operational Expertise</h2>
          <p className="mt-4 text-muted-foreground">Every DaaS mission is powered by our in-house engineering and training ecosystem — combining the strength of a DGCA-Approved RPTO and a defence drone manufacturer.</p>
        </div>
        <h3 className="mt-10 text-center font-display text-2xl font-bold sm:mt-12">Our Capabilities Include</h3>
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {caps.map(({ i: Icon, t, image, alt }) => (
            <article key={t} className="group min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="w-full overflow-hidden bg-slate-100">
                <img src={image} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full object-contain object-center" />
              </div>
              <div className="flex min-h-[94px] items-start gap-3 p-4 sm:p-5">
                <span className="mt-0.5 inline-flex shrink-0 rounded-lg bg-primary/10 p-2 text-primary"><Icon className="h-5 w-5" /></span>
                <h4 className="pt-1 text-sm font-semibold leading-6 sm:text-base">{t}</h4>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustriesServed() {
  const industries = [
    {
      t: "Defence & Security Operations",
      d: "ISR drones for tactical surveillance and mission intelligence, designed for defence, border security and high-risk operations.",
      cap: ["Encrypted Live Video Relay", "Day/Night Monitoring (Thermal + IR)", "Rugged Performance in Harsh Environments", "Real-time Mission Intelligence", "Long-endurance Tactical Flight"],
      use: ["Border Patrol", "Convoy Surveillance", "Counter-Insurgency Support", "Disaster Response", "Search & Rescue Operations"],
    },
    {
      t: "Industrial & Infrastructure Inspection",
      d: "Precision drone inspection for plants, towers, utilities and large-scale industrial infrastructure.",
      cap: ["4K Imaging & Thermal Scanning", "Automated Inspection Routes", "Real-time Fault Detection", "Structural Health Monitoring", "Hard-to-reach Asset Coverage"],
      use: ["Oil & Gas", "Power Sector", "Mining", "Construction", "Telecom Towers"],
    },
    {
      t: "Aerial Mapping & Surveying",
      d: "High-accuracy drone mapping for government and private infrastructure development projects.",
      cap: ["LiDAR, RGB & Multispectral Surveying", "Orthomosaic & DEM Generation", "3D Modelling & Reconstruction", "GIS-Ready Deliverables", "High Precision GNSS Mapping"],
      use: ["Smart City Planning", "Land Surveying", "Urban Development", "Roads & Highways", "Irrigation & Water Projects"],
    },
    {
      t: "Agriculture – Spray DaaS & Crop Monitoring",
      d: "Advanced agricultural drone spraying and crop health monitoring using multispectral analytics.",
      cap: ["Uniform Pesticide & Fertilizer Spraying", "10–20L Tank Drones", "10× Faster than Manual Spraying", "Zero Chemical Exposure to Farmers", "NDVI & Multispectral Data"],
      use: ["Precision Farming", "Greenhouse Monitoring", "Large Farm Spraying", "Organic Farming"],
    },
    {
      t: "Manpower Security Applications",
      d: "Drone-based security solutions that enhance manpower teams with real-time aerial intelligence.",
      cap: ["Perimeter Patrol & Intrusion Alerts", "Rooftop & Blind-Spot Surveillance", "Thermal Night Security", "Integration with Ground Security Teams", "Automated Patrol Routes"],
      use: ["Industrial Plants", "Warehouses", "Townships & Campuses", "Large Events", "Ports & Logistics Yards"],
    },
    {
      t: "Drone Light Shows & Aerial Entertainment",
      d: "Drone light show services with synchronized 3D formations for events, festivals and brand promotions.",
      cap: ["3D Formations & Custom Logos", "Blockchain-based Synchronization", "Secure GPS & Failsafe Systems", "Indigenous Light-show Drones", "Complete Storyboarding & Animation"],
      use: ["Government Events", "Corporate Launches", "Weddings", "Festivals (Diwali, New Year)", "Tourism Promotion"],
    },
  ];
  return (
    <section className="border-b border-border bg-muted/50 py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">Industries & Applications We Serve</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {industries.map((ind) => (
            <div key={ind.t} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
              <h3 className="font-display text-xl font-bold">{ind.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{ind.d}</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Capabilities</div>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {ind.cap.map((c) => <li key={c}>• {c}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Use Cases</div>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                    {ind.use.map((c) => <li key={c}>• {c}</li>)}
                  </ul>
                </div>
              </div>
              <a href="/contact" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">Enquire Now <ArrowRight className="h-4 w-4" /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
