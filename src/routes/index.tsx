import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight, Award, BatteryCharging, Building2, Camera, CheckCircle2,
  ChevronDown, Cpu, Factory, GraduationCap, Map, Menu, Plane, Radar,
  Rocket, ShieldCheck, Sprout, Target, Users, X, Zap,
} from "lucide-react";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "AeroDrone Robotics | Engineering the Future of Flight" },
      { name: "description", content: "AeroDrone Robotics develops indigenous UAV platforms, drone components, DGCA-approved pilot training and Drone-as-a-Service solutions for defence, industry and infrastructure." },
      { property: "og:title", content: "AeroDrone Robotics | Engineering the Future of Flight" },
      { property: "og:description", content: "Indigenous UAV technology, professional drone training and managed aerial operations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Our Platforms", href: "/platforms" },
  { label: "Services", href: "/manufacturing", children: [
    ["Drone Manufacturing", "/manufacturing"],
    ["Drone Training", "/training"],
    ["Drone as a Service", "/daas"],
  ] },
  { label: "Gallery", href: "/gallery" },
  { label: "Insights", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 text-[#151719] shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex min-h-[68px] max-w-[1536px] items-center justify-between gap-3 px-4 py-2 sm:min-h-[76px] sm:px-6 lg:px-8 xl:gap-5 2xl:px-10">
        <a href="/" onClick={closeMenu} className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3" aria-label="AeroDrone Robotics home">
          <img src={logo} alt="AeroDrone Robotics" className="h-10 w-auto sm:h-11" />
          <span className="hidden border-l border-black/10 pl-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-black/45 lg:block">Focus · Future</span>
        </a>

        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-1">
          {nav.map((item) => (
            <div key={item.label} className="group relative">
              <a href={item.href} className="flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-3 text-[12px] font-semibold text-black/70 transition hover:bg-black/[0.04] hover:text-primary 2xl:px-2.5 2xl:text-[13px]">
                {item.label}{item.children && <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />}
              </a>
              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 w-60 translate-y-2 rounded-xl border border-black/10 bg-white p-2 opacity-0 shadow-2xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {item.children.map(([label, href]) => (
                    <a key={label} href={href} className="block rounded-lg px-3 py-2.5 text-sm text-black/65 transition hover:bg-primary/10 hover:text-primary">{label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a href="/contact" className="inline-flex min-h-10 items-center justify-center rounded-xl border border-black/10 px-3 py-2 text-[12px] font-semibold leading-tight text-black/75 transition hover:border-primary hover:text-primary 2xl:px-4 2xl:text-[13px]">Talk to an Expert</a>
          <a href="/contact" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-[12px] font-bold text-white transition hover:brightness-110 2xl:gap-3 2xl:px-4 2xl:text-[13px]">Get a Quote <ArrowRight className="h-4 w-4" /></a>
        </div>

        <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-site-navigation" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-black/10 text-black xl:hidden" aria-label={open ? "Close navigation menu" : "Open navigation menu"}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-site-navigation" className="max-h-[calc(100svh-68px)] overflow-y-auto border-t border-black/10 bg-white xl:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {nav.map((item) => (
              <div key={item.label} className="border-b border-black/5 last:border-0">
                {item.children ? (
                  <>
                    <div className="flex items-center gap-2">
                      <a href={item.href} onClick={closeMenu} className="flex-1 py-3.5 text-left text-sm font-semibold text-black/75">{item.label}</a>
                      <button type="button" onClick={() => setServicesOpen((value) => !value)} aria-expanded={servicesOpen} aria-label="Toggle service pages" className="flex h-10 w-10 items-center justify-center rounded-lg text-primary hover:bg-primary/5">
                        <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    {servicesOpen && (
                      <div className="grid grid-cols-1 gap-1 pb-3 pl-3 sm:grid-cols-2">
                        {item.children.map(([label, href]) => (
                          <a key={label} href={href} onClick={closeMenu} className="rounded-md px-2 py-2 text-sm text-black/60 transition hover:bg-primary/5 hover:text-primary">{label}</a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a href={item.href} onClick={closeMenu} className="flex min-h-12 items-center justify-between py-3 text-sm font-semibold text-black/75">
                    {item.label}<ArrowRight className="h-4 w-4 text-primary" />
                  </a>
                )}
              </div>
            ))}
            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a href="/contact" onClick={closeMenu} className="flex min-h-11 items-center justify-center rounded-lg border border-black/10 px-4 py-3 text-sm font-semibold text-black/75">Talk to an Expert</a>
              <a href="/contact" onClick={closeMenu} className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white">Get a Quote <ArrowRight className="h-4 w-4" /></a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-[#050607] text-white">
      <div className="absolute inset-0">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          src="/aerodrone-hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="AeroDrone Robotics aerial operations"
        />
        <div className="absolute inset-0 bg-[#050607]/48" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050607]/95 via-[#050607]/60 to-[#050607]/20" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050607] to-transparent" />
      </div>
      <div className="relative mx-auto flex min-h-[calc(100svh-76px)] max-w-7xl items-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-white/85 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_14px_#ef8030]" /> Indigenous UAV Technology · R&D · Operations
          </div>
          <h1 className="max-w-4xl font-display text-5xl font-bold leading-[0.94] tracking-[-0.05em] sm:text-7xl lg:text-[92px]">
            Engineering the <span className="text-primary">Future of Flight.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
            Advanced UAV systems engineered in India for defence, surveillance, industrial operations, professional training and mission-critical applications.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#uav-solutions" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_40px_rgba(239,128,48,.22)] transition hover:brightness-110">Explore UAV Solutions <ArrowRight className="h-4 w-4" /></a>
            <a href="/contact" className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/8 px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition hover:border-primary hover:text-primary">Talk to Our Experts</a>
          </div>
          <div className="mt-12 grid w-full max-w-7xl grid-cols-2 gap-x-5 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-4 sm:gap-x-6 lg:gap-x-8">
            {[['INDIGENOUS R&D', 'Designed & engineered in India'], ['UAV SOLUTIONS', 'Built around the mission'], ['DGCA TRAINING', 'Professional pilot pathway'], ['END-TO-END', 'Design · Build · Train · Operate']].map(([k, v]) => <div key={k} className="min-w-0"><div className="whitespace-nowrap text-[10px] font-bold tracking-[0.14em] text-primary">{k}</div><div className="mt-1 whitespace-normal break-words text-[11px] leading-5 text-white/55">{v}</div></div>)}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-70" />
    </section>
  );
}

function SectionHeader({ eyebrow, title, sub, dark = false }: { eyebrow: string; title: string; sub?: string; dark?: boolean }) {
  return <div className="mx-0 max-w-4xl text-left"><div className={`text-[10px] font-bold uppercase tracking-[0.25em] ${dark ? 'text-primary' : 'text-primary'}`}>{eyebrow}</div><h2 className={`mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-5xl ${dark ? 'text-white' : 'text-foreground'}`}>{title}</h2>{sub && <p className={`mt-5 max-w-2xl text-base leading-7 ${dark ? 'text-white/60' : 'text-muted-foreground'}`}>{sub}</p>}</div>;
}

function AboutIntro() {
  return <section className="border-b border-border bg-white py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8"><div><div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Who We Are</div><h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-6xl">Building India’s next generation of <span className="text-primary">UAV technology.</span></h2></div><div className="lg:pt-8"><p className="text-base leading-7 text-muted-foreground">AeroDrone Robotics, based in Gurugram, India, is a leading drone technology company and a DGCA-approved drone training organization. Under the ‘Make in India’ initiative, we design and develop advanced UAV solutions for surveillance, inspection, mapping, and industrial applications.</p><p className="mt-5 text-base leading-7 text-muted-foreground">We have successfully trained professionals from government organizations, public sector units, educational institutions, and a wide range of civilian and industry professionals. Our mission is to empower industries with intelligent drone solutions while nurturing certified and skilled drone pilots to support India’s rapidly growing drone ecosystem.</p><a href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-foreground transition hover:text-primary">Discover AeroDrone Robotics <ArrowRight className="h-4 w-4 text-primary" /></a></div></div></section>;
}

const divisions = [
  { n: '01', icon: Factory, image: '/manufacturing-showcase-aerodrone.jpg', imageAlt: 'AeroDrone Robotics drone platforms on display', title: 'Drone Manufacturing', text: 'AeroDrone Robotics designs and manufactures advanced UAVs for industrial, commercial, surveying, inspection, and surveillance applications. Our drones are engineered for precision navigation, stable communication, and reliable performance across diverse operating environments.', href: '/manufacturing' },
  { n: '02', icon: GraduationCap, image: '/training-centre-aerodrone.jpg', imageAlt: 'AeroDrone Robotics training centre', title: 'DGCA-Approved Drone Training', text: 'As a DGCA-approved RPTO, AeroDrone Robotics provides Basic and Advanced Drone Pilot Training aligned with India’s civil aviation standards. We empower students and professionals with hands-on flight experience and certification.', href: '/training' },
  { n: '03', icon: Radar, image: '/daas-railway-field-operations.jpg', imageAlt: 'Drone monitoring railway infrastructure at sunset', title: 'Drone as a Service (DaaS)', text: 'Our DaaS model delivers ready-to-deploy UAV operations for industrial, infrastructure, agriculture, and surveying applications. From inspection to mapping, we provide skilled pilots and compliant drone operations.', href: '/daas' },
];

function Capabilities() {
  return <section id="uav-solutions" className="border-b border-border bg-[#f7f7f5] py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8"><SectionHeader eyebrow="Our Capabilities" title="Our Core Divisions" sub="From indigenous UAV manufacturing and DGCA-approved training to complete Drone-as-a-Service operations, AeroDrone Robotics supports the growing UAV ecosystem." /><div className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">{divisions.map(({ n, icon: Icon, title, text, href, image, imageAlt }) => <a href={href} key={title} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-white text-left transition duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-xl"><div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100"><img src={image} alt={imageAlt} loading="lazy" decoding="async" className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]" /><span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary shadow-sm">{n}</span><span className="absolute right-4 top-4 rounded-xl bg-white/95 p-3 text-primary shadow-sm"><Icon className="h-5 w-5" /></span></div><div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8"><h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-[15px]">{text}</p><span className="mt-auto pt-7 inline-flex items-center gap-2 text-sm font-bold">Explore <ArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-1" /></span></div></a>)}</div></div></section>;
}

const manufacturingFleet = [
  ["FPV DRONE", "FPV Tactical Series", "/drones/fpv.png"],
  ["VIKRAAL", "Surveillance & Defence", "/drones/vikraal.jpg"],
  ["VEERNETRA", "Long-Range VTOL", "/drones/veernetra.jpg"],
  ["VYOMNETRA (SPOOL)", "Payload Platform", "/drones/vyomnetra-spool.jpg"],
  ["AEROABHYAS", "Training Series", "/drones/aeroabhyas.png"],
  ["VYOMNETRA", "Surveillance & Defence", "/drones/vyomnetra.jpg"],
];

function Platforms() {
  return <section id="platforms" className="border-b border-border bg-white py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeader eyebrow="Drone Manufacturing" title="A fleet engineered around the mission." sub="Explore the UAV platforms and variants presented in the AeroDrone Robotics brochure, with model-specific imagery and manufacturing specifications." /><a href="/manufacturing" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-foreground">View full manufacturing portfolio <ArrowRight className="h-4 w-4 text-primary" /></a></div><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">{manufacturingFleet.map(([name, type, image]) => <a key={name} href="/manufacturing" className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="drone-product-image flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-white p-3 sm:p-4 md:p-5"><img src={image} alt={name} loading="lazy" decoding="async" className="h-full w-full object-contain object-center" /></div><div className="flex flex-1 flex-col p-4 sm:p-5"><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{type}</div><h3 className="mt-2 font-display text-2xl font-bold">{name}</h3><p className="mt-1 text-sm text-muted-foreground">View brochure specifications</p></div></a>)}</div></div></section>;
}

function Defence() {
  const points = ['Surveillance & reconnaissance', 'Aerial situational awareness', 'Mission-specific payload integration', 'Real-time aerial intelligence', 'Reliable operation in demanding environments', 'Custom platforms for specialised requirements'];
  return <section id="defence" className="relative overflow-hidden bg-[#0a0d0f] py-20 text-white sm:py-28"><div className="absolute inset-0 opacity-[0.06] bg-hero-grid" /><div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Defence & Security</div><h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-6xl">Aerial intelligence for the <span className="text-primary">real world.</span></h2><p className="mt-5 max-w-xl text-base leading-7 text-white/60">UAV systems designed to extend visibility, improve mobility and support faster information gathering in complex operational environments.</p><a href="/manufacturing" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold">Explore Defence UAVs <ArrowRight className="h-4 w-4" /></a></div><div className="grid gap-3 sm:grid-cols-2">{points.map((p, i) => <div key={p} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-5"><span className="font-display text-xl font-bold text-primary">0{i + 1}</span><div><div className="font-semibold">{p}</div><p className="mt-1 text-xs leading-5 text-white/45">Mission-oriented capability built around operational requirements.</p></div></div>)}</div></div></section>;
}

const industries = [
  [Building2, 'Infrastructure', 'Inspection, monitoring and aerial documentation for complex assets and sites.'],
  [Sprout, 'Agriculture', 'Precision monitoring, spraying and aerial intelligence for smarter farming workflows.'],
  [Map, 'Survey & Mapping', 'Fast aerial data capture for surveying, GIS, construction and development.'],
  [Camera, 'Inspection', 'Reach difficult assets with aerial imaging, thermal and specialised payloads.'],
  [ShieldCheck, 'Security', 'Extend ground teams with aerial visibility and real-time situational awareness.'],
  [Factory, 'Energy & Utilities', 'Support inspection and monitoring of infrastructure that is difficult to access manually.'],
];

function Industries() {
  return <section className="border-b border-border bg-[#f7f7f5] py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8"><SectionHeader eyebrow="Industries" title="One technology. Multiple industries." sub="Aerial systems become powerful when they solve a specific operational problem. We build around that problem." /><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{industries.map(([Icon, title, text]) => { const I = Icon as typeof Building2; return <div key={title as string} className="rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><I className="h-6 w-6 text-primary" /><h3 className="mt-6 font-display text-xl font-bold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text as string}</p></div>; })}</div></div></section>;
}

function TrainingSection() {
  return <section id="training" className="border-b border-border bg-white py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8"><div><SectionHeader eyebrow="DGCA-Approved Training" title="Learn. Fly. Build a professional drone skillset." sub="Structured learning that connects aviation fundamentals with simulation, equipment knowledge and supervised practical flying." /><a href="/training" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white">Explore Training Programs <ArrowRight className="h-4 w-4" /></a></div><div className="grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-[#0a0d0f] p-6 text-white"><GraduationCap className="h-7 w-7 text-primary" /><h3 className="mt-8 font-display text-xl font-bold">Learn</h3><p className="mt-2 text-sm leading-6 text-white/55">Understand UAV systems, regulations, aerodynamics, weather and mission planning.</p></div><div className="rounded-2xl border border-border p-6"><Radar className="h-7 w-7 text-primary" /><h3 className="mt-8 font-display text-xl font-bold">Simulate</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Build confidence through structured simulator practice before field operations.</p></div><div className="rounded-2xl border border-border p-6"><Cpu className="h-7 w-7 text-primary" /><h3 className="mt-8 font-display text-xl font-bold">Understand</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Learn the architecture, equipment and maintenance fundamentals behind UAV systems.</p></div><div className="rounded-2xl bg-primary p-6 text-white"><Plane className="h-7 w-7" /><h3 className="mt-8 font-display text-xl font-bold">Fly</h3><p className="mt-2 text-sm leading-6 text-white/80">Develop practical flying skills through supervised field training and assessment.</p></div></div></div></section>;
}

function DaasSection() {
  const items = ['Mission planning', 'Certified pilot operations', 'UAV deployment', 'Aerial data capture', 'Inspection & monitoring', 'Operational reporting'];
  return <section id="daas" className="border-b border-border bg-[#111416] py-20 text-white sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-end"><div><div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Drone-as-a-Service</div><h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-6xl">You define the mission. <span className="text-primary">We operate the drone.</span></h2><p className="mt-5 max-w-xl text-base leading-7 text-white/60">Access professional UAV capability without building an in-house drone team. We plan, deploy, capture and report with trained operators and mission-ready systems.</p><a href="/daas" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold">Explore DaaS <ArrowRight className="h-4 w-4" /></a></div><div className="grid gap-3 sm:grid-cols-2">{items.map((item, i) => <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4"><CheckCircle2 className="h-5 w-5 shrink-0 text-primary" /><span className="text-sm font-medium">{item}</span><span className="ml-auto text-[10px] text-white/30">0{i + 1}</span></div>)}</div></div></div></section>;
}

function TrainingDetails() {
  const classes = [['Nano','0 to 250 grams'],['Micro','250 grams to 2 kg'],['Small','2 kg to 25 kg'],['Medium','25 kg to 150 kg'],['Large','More than 150 kg']];
  return <section className="border-b border-border bg-[#f7f7f5] py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8"><SectionHeader eyebrow="Training Programs" title="Choose the training path that fits your goals." sub="AeroDrone Robotics offers DGCA-certified basic and professional-level advanced drone training with practical flight experience." /><div className="mt-12 grid gap-5 lg:grid-cols-2"><div className="rounded-2xl border border-border bg-white p-7"><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Basic Drone Training (DGCA Certified)</div><h3 className="mt-3 font-display text-2xl font-bold">Small Category Drone Pilot Course</h3><div className="mt-6 grid gap-3 text-sm text-muted-foreground"><p><strong className="text-foreground">Duration:</strong> 5 Days</p><p><strong className="text-foreground">Eligibility:</strong> 10th Pass | Age 18–65</p><p><strong className="text-foreground">Certification:</strong> DGCA-Approved Remote Pilot Certificate (RPC)</p><p><strong className="text-foreground">Course Fees:</strong> ₹18,500 + 18% GST</p><p><strong className="text-foreground">Food & Accommodation:</strong> ₹500/day</p></div><div className="mt-6 grid grid-cols-2 gap-2 text-xs"><span className="rounded-lg bg-primary/10 p-3 font-semibold">DGCA Approved Course</span><span className="rounded-lg bg-primary/10 p-3 font-semibold">5 Day Course</span><span className="rounded-lg bg-primary/10 p-3 font-semibold">Flight Simulator</span><span className="rounded-lg bg-primary/10 p-3 font-semibold">Field Flying</span></div><a href="/training" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white">Read More <ArrowRight className="h-4 w-4" /></a></div><div className="rounded-2xl bg-[#0a0d0f] p-7 text-white"><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Advanced Drone Training</div><h3 className="mt-3 font-display text-2xl font-bold">Professional Level</h3><div className="mt-6 grid gap-3 text-sm text-white/65"><p><strong className="text-white">Duration:</strong> 7–10 Days</p><p><strong className="text-white">Eligibility:</strong> DGCA Basic Drone Training Certified | Age 18–65</p><p><strong className="text-white">Certification:</strong> DGCA-Approved Advanced Remote Pilot Certificate</p><p><strong className="text-white">Course Fees:</strong> ₹6,000/day + 18% GST</p><p><strong className="text-white">Food & Accommodation:</strong> ₹500/day</p></div><div className="mt-6 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2"><span className="rounded-lg bg-white/10 p-3 font-semibold text-white">FPV Training: Basic Maneuvering, Angle Mode & Acro Mode</span><span className="rounded-lg bg-white/10 p-3 font-semibold text-white">Mission Planning & Autonomous Flying</span><span className="rounded-lg bg-white/10 p-3 font-semibold text-white">GIS Training</span><span className="rounded-lg bg-white/10 p-3 font-semibold text-white">Survey & Mapping</span></div><a href="/training" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold">Read More <ArrowRight className="h-4 w-4" /></a></div></div><div className="mt-8 rounded-2xl border border-border bg-white p-7"><h3 className="font-display text-xl font-bold">RPAS Classifications</h3><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{classes.map(([a,b])=><div key={a} className="rounded-xl border border-border p-4"><div className="font-bold text-primary">{a}</div><div className="mt-1 text-sm text-muted-foreground">{b}</div></div>)}</div></div></div></section>;
}

function RPASLicense() {
  return <section className="border-b border-border bg-white py-20 sm:py-28"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8"><div><div className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">RPAS Drone Pilot License</div><h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">Command RPAS weighing up to <span className="text-primary">25 kg.</span></h2></div><div><p className="text-base leading-7 text-muted-foreground">At AeroDrone Robotics,we offer an intensive and DGCA-approved RPAS Drone Pilot License training program designed to equip you for the skies in just 5 working days.</p><p className="mt-5 text-base leading-7 text-muted-foreground">Experience an intensive course covering the essentials of RPAS operations and practical flight training for a professional journey in the skies.</p><a href="/training" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white">Know More <ArrowRight className="h-4 w-4" /></a></div></div></section>;
}

function Testimonials() {
  const items = [['Shardha','Using their industrial drone solutions, our company has seen a significant improvement in operational efficiency. The asset inspection and surveying capabilities have been a game-changer for our business.'],['Ankita Mittal','We rely on Aerodrone for aerial inspection and surveillance, and their technology has been instrumental in enhancing our security measures. The real-time monitoring capabilities have given us peace of mind.'],['Rohit Rao','We have been impressed by the professionalism and expertise of Aerodrone. Their drone technology and services have added a new dimension to our business operations.']];
  return <section className="border-b border-border bg-[#f7f7f5] py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8"><SectionHeader eyebrow="Client Feedback" title="What people say about us." /><div className="mt-12 grid gap-4 lg:grid-cols-3">{items.map(([name,text])=><div key={name} className="rounded-2xl border border-border bg-white p-7"><div className="text-3xl text-primary">“</div><p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p><div className="mt-6 text-sm font-bold">{name}</div></div>)}</div></div></section>;
}

function NewsSection() {
  const posts = [['2025-03-26','Drones: The Defining Element of Future Warfare'],['2025-02-28','Bihar Police Drone Training – Strengthening Security with UAVs'],['2025-02-14','Drone Technology: A Gateway to Exciting Career Opportunities – Highlights from ITI Rewari Workshop!']];
  return <section className="border-b border-border bg-white py-20 sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><SectionHeader eyebrow="Insights" title="The latest news from drone life." /><a href="/blog" className="inline-flex items-center gap-2 text-sm font-bold">View all insights <ArrowRight className="h-4 w-4 text-primary" /></a></div><div className="mt-12 grid gap-4 lg:grid-cols-3">{posts.map(([date,title])=><a href="/blog" key={title} className="group rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{date}</div><h3 className="mt-5 font-display text-xl font-bold leading-snug group-hover:text-primary">{title}</h3><div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">Read Article <ArrowRight className="h-4 w-4 text-primary" /></div></a>)}</div></div></section>;
}

function Technology() {
  const tech = [['01', 'Flight Control', 'Stable, responsive and mission-aware flight systems.'], ['02', 'Navigation', 'Positioning and navigation architecture built for dependable operation.'], ['03', 'Sensors & Payloads', 'RGB, thermal and mission-specific sensing capabilities.'], ['04', 'Software & Data', 'Digital workflows that turn aerial capture into useful information.'], ['05', 'Embedded Electronics', 'Integrated electronics and power systems engineered around the platform.'], ['06', 'AI-Enabled Capability', 'Intelligent detection, analytics and automation where the mission benefits.']];
  return <section className="border-b border-border bg-white py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8"><SectionHeader eyebrow="Our Technology" title="Where aerospace meets intelligence." sub="Modern UAVs are integrated systems. We bring flight, electronics, sensing, software and data together around the mission." /><div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">{tech.map(([n, t, d]) => <div key={n} className="bg-white p-6 sm:p-7"><span className="text-xs font-bold text-primary">{n}</span><h3 className="mt-10 font-display text-xl font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{d}</p></div>)}</div></div></section>;
}

function WhyChoose() {
  const items = [
    [ShieldCheck, 'Indigenous Engineering', 'UAV technology developed with a focus on practical Indian operating requirements.'],
    [Rocket, 'End-to-End Capability', 'Design, components, manufacturing, training and drone operations in one ecosystem.'],
    [Target, 'Mission Focused', 'Solutions shaped around operational requirements instead of one-size-fits-all hardware.'],
    [Award, 'Professional Training', 'Structured learning that connects theory, simulation and practical flying.'],
    [Users, 'Experienced Team', 'Engineering, electronics, software, aviation and field-operation capabilities.'],
    [Building2, 'Industry Ready', 'Platforms and services designed for government, enterprise and industrial applications.'],
  ];
  return <section className="border-b border-border bg-white py-20 sm:py-28"><div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6 lg:px-8"><SectionHeader eyebrow="Why AeroDrone" title="Technology is our foundation. Field experience is our advantage." /><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(([Icon, title, text]) => { const I = Icon as typeof ShieldCheck; return <div key={title as string} className="rounded-2xl border border-border p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"><I className="h-6 w-6 text-primary" /><h3 className="mt-7 font-display text-lg font-bold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text as string}</p></div>; })}</div></div></section>;
}


export function Manufacturing() { return null; }

export function DaaS() {
  return <section className="border-t border-border bg-[#f7f7f5] py-20"><div className="mx-auto max-w-4xl px-4 text-center sm:px-6"><SectionHeader eyebrow="Drone-as-a-Service" title="Professional aerial capability, delivered as a service." sub="From mission planning to field operations and reporting, AeroDrone Robotics can provide the operational layer around your UAV requirement." /><a href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white">Discuss a Mission <ArrowRight className="h-4 w-4" /></a></div></section>;
}

export function Contact() {
  return <section id="contact" className="border-t border-border bg-white py-20 sm:py-28"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]"><SectionHeader eyebrow="Get in Touch" title="Let's talk about your mission." sub="Tell us what you are trying to achieve. Our team can help identify the right UAV, service, training or custom engineering path." /><div className="rounded-2xl bg-[#0a0d0f] p-7 text-white"><div className="grid gap-6 sm:grid-cols-2"><div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Corporate Office</div><p className="mt-2 text-sm leading-6 text-white/65">Plot No. 251, Udyog Vihar, Phase IV, Sector 18, Gurugram, Haryana – 122015</p></div><div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Phone</div><p className="mt-2 text-sm text-white/65">+91 96673 54466</p><div className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Email</div><p className="mt-2 break-all text-sm text-white/65">info@aerodronerobotics.com</p></div><div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Training Centre</div><p className="mt-2 text-sm leading-6 text-white/65">VPO Turkiawas, District Rewari, Haryana – 123502, India</p></div><div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Flying Area</div><p className="mt-2 text-sm leading-6 text-white/65">VPO Turkiawas, District Rewari, Haryana – 123502, India</p></div></div><a href="/contact" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold">Start a Conversation <ArrowRight className="h-4 w-4" /></a></div></div></div></section>;
}

function CTA() {
  return <section className="relative overflow-hidden bg-primary py-20 text-white sm:py-24"><div className="absolute inset-0 opacity-10 bg-hero-grid" /><div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6"><div className="text-[10px] font-bold uppercase tracking-[0.25em]">Ready to take flight?</div><h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">Let’s build what comes next.</h2><p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/80">Whether you need a UAV, professional training, components, drone operations or a custom aerial solution — let's talk about the mission.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-[#111]">Start a Conversation <ArrowRight className="h-4 w-4" /></a><a href="/manufacturing" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-bold text-white">Explore Drone Manufacturing</a></div></div></section>;
}

export function Footer() {
  const quick = [['About Us', '/about'], ['Leadership', '/leadership'], ['UAV Solutions', '/manufacturing'], ['Training', '/training'], ['DaaS', '/daas'], ['Insights', '/blog'], ['Gallery', '/gallery'], ['Contact', '/contact']];
  return <footer className="bg-[#080a0c] text-white"><div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_.6fr_.8fr] lg:px-8"><div><div className="inline-flex rounded-xl bg-white px-4 py-3 shadow-sm"><img src={logo} alt="AeroDrone Robotics" className="h-14 w-auto object-contain" /></div><p className="mt-5 max-w-md text-sm leading-6 text-white/50">Engineering the future of flight through indigenous UAV technology, professional training and mission-ready aerial operations.</p><div className="mt-6 text-sm text-white/55">Gurugram, Haryana · India</div><div className="mt-2 text-sm text-white/55">+91 96673 54466</div><div className="mt-2 text-sm text-white/55">info@aerodronerobotics.com</div></div><div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Explore</div><ul className="mt-5 space-y-3 text-sm text-white/55">{quick.map(([label, href]) => <li key={label}><a href={href} className="transition hover:text-primary">{label}</a></li>)}</ul></div><div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Connect</div><p className="mt-5 max-w-xs text-sm leading-6 text-white/50">Follow AeroDrone Robotics for UAV technology, training, field operations and company updates.</p><div className="mt-5 flex flex-wrap gap-2">
          {[
            ['LinkedIn', 'https://www.linkedin.com/showcase/aerodrone-robotics/'],
            ['Instagram', 'https://lnkd.in/g2g7gfJX'],
            ['Facebook', 'https://lnkd.in/gukGAyYH'],
            ['YouTube', 'https://lnkd.in/gmi_iWWi'],
            ['Threads', 'https://lnkd.in/gywGgFS3'],
            ['X', 'https://lnkd.in/gQBkndAg'],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`AeroDrone Robotics on ${label}`}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 transition hover:border-primary hover:text-primary"
            >
              {label}
            </a>
          ))}
        </div></div></div><div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"><span>© {new Date().getFullYear()} AeroDrone Robotics Pvt. Ltd. All Rights Reserved.</span><span>Made in India · UAV Technology · Training · DaaS</span></div></div></footer>;
}

function Home() {
  return <div className="min-h-screen"><Header /><main><Hero /><AboutIntro /><Capabilities /><Platforms /><Defence /><Industries /><TrainingSection /><TrainingDetails /><RPASLicense /><DaasSection /><Technology /><WhyChoose /><Testimonials /><NewsSection /><CTA /><Contact /></main><Footer /></div>;
}
