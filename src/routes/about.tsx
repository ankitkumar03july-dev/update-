import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin, Phone, Mail } from "lucide-react";
import { Header, Footer } from "./index";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About AeroDrone Robotics | Designing India's Future in the Sky" },
      { name: "description", content: "AeroDrone Robotics is an emerging leader in defence UAV manufacturing, DGCA-approved drone pilot training and Drone-as-a-Service. Headquartered in Gurugram, Haryana, building India's drone ecosystem under Make in India." },
      { property: "og:title", content: "About AeroDrone Robotics — Designing India's Future in the Sky" },
      { property: "og:description", content: "Indigenous defence UAV manufacturing, DGCA training and nationwide Drone-as-a-Service — building India's complete drone ecosystem." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function AboutPage() {
  const trained = [
    "Indian Army",
    "Bihar Police",
    "Indian Railways",
    "NDA",
    "Civilian Professionals",
    "University and Colleges",
    "Corporate Offices",
  ];
  const expertise = [
    "Defence Drone Manufacturing",
    "DGCA-Approved Drone Pilot Training",
    "Surveillance & Tactical Solutions",
    "Mapping & Inspection Services",
    "Research & Product Development",
  ];
  const values = [
    { t: "Innovation", d: "Continuously developing advanced UAV technologies to meet tomorrow's challenges." },
    { t: "Quality", d: "Building reliable, high-performance drone systems that exceed industry standards." },
    { t: "Safety", d: "Maintaining strict aviation safety protocols across manufacturing, training and operations." },
    { t: "Excellence", d: "Delivering precision engineering, professional training and dependable drone services." },
    { t: "Integrity", d: "Operating with transparency, responsibility and long-term customer commitment." },
  ];
  const tabs = [
    ["overview", "Overview"],
    ["vision", "Vision & Mission"],
    ["values", "Core Values"],
    ["expertise", "Our Expertise"],
  ] as const;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-slate-950 sm:min-h-[640px] lg:min-h-[700px]">
          <video
            className="absolute inset-0 -z-20 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="AeroDrone Robotics engineers assembling industrial drones"
          >
            <source src="/about-manufacturing-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/20" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/45 via-transparent to-black/15" aria-hidden="true" />
          <div className="mx-auto w-full max-w-[1320px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-4xl text-left text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-sm sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#EF8030]" /> About AeroDrone Robotics
              </div>
              <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-7xl">Designing India's Future in the Sky</h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
                From precision drone manufacturing and DGCA-approved pilot training to professional Drone-as-a-Service, we build aerial solutions for India's evolving needs.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#about-content" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110">Explore About Us <ArrowRight className="h-4 w-4" /></a>
                <a href="/#contact" className="inline-flex items-center gap-2 rounded-lg border border-white/50 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20">Get in Touch</a>
              </div>
            </div>
          </div>
        </section>

        <section id="about-content" className="py-16 sm:py-24">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mb-10 border-b border-border pb-5">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Who We Are</span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                About AeroDrone Robotics
              </h2>
              <nav aria-label="About page sections" className="-mx-1 mt-6 flex max-w-full gap-2 overflow-x-auto px-1 pb-2">
                {tabs.map(([id, label]) => (
                  <a
                    key={id}
                    href={`#about-${id}`}
                    className="shrink-0 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-foreground transition hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="grid items-start gap-10 lg:grid-cols-3">
              <div className="min-w-0 space-y-12 lg:col-span-2">
                <section id="about-overview" aria-labelledby="about-overview-heading" className="scroll-mt-28">
                  <h2 id="about-overview-heading" className="mb-5 font-display text-2xl font-bold text-foreground">Overview</h2>
                  <div className="space-y-4 text-muted-foreground">
                    <p>AeroDrone Robotics is one of India's emerging leaders in drone technology, defence UAV manufacturing, DGCA-approved drone pilot training and professional Drone-as-a-Service (DaaS). Headquartered in Gurugram, Haryana, we are committed to advancing India's aerial capabilities through indigenous innovation under the Make in India initiative.</p>
                    <p>We believe drones are more than flying machines — they are intelligent aerial platforms that enhance defence preparedness, industrial efficiency, infrastructure monitoring and operational excellence. Our mission is to empower organizations and individuals with reliable, high-performance drone solutions that meet the evolving demands of modern industries.</p>
                    <p>From conceptual design and engineering to manufacturing, certified pilot training and nationwide drone operations, AeroDrone Robotics provides comprehensive UAV solutions under one roof. Today, we proudly support defence organizations, government agencies, industrial enterprises, educational institutions and aspiring drone professionals with world-class drone technologies and services.</p>
                    <p className="font-semibold text-foreground">To deliver reliable, mission-ready drone technology that empowers India.</p>
                  </div>
                </section>

                <section id="about-vision" aria-labelledby="about-vision-heading" className="scroll-mt-28">
                  <h2 id="about-vision-heading" className="mb-5 font-display text-2xl font-bold text-foreground">Vision &amp; Mission</h2>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                      <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Our Vision</div>
                      <p className="mt-3 text-muted-foreground">To position India among the world's leading drone nations by developing indigenous UAV technologies, producing highly skilled drone professionals and enabling organizations through advanced aerial solutions.</p>
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                      <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Our Mission</div>
                      <p className="mt-3 text-muted-foreground">To design, manufacture, operate and train world-class drone systems that combine innovation, safety, precision and operational excellence while contributing to India's technological self-reliance.</p>
                    </div>
                  </div>
                </section>

                <section id="about-values" aria-labelledby="about-values-heading" className="scroll-mt-28">
                  <h2 id="about-values-heading" className="mb-5 font-display text-2xl font-bold text-foreground">Core Values</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {values.map((v) => (
                      <div key={v.t} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                        <div className="font-display text-lg font-semibold text-primary">{v.t}</div>
                        <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="about-expertise" aria-labelledby="about-expertise-heading" className="scroll-mt-28">
                  <h2 id="about-expertise-heading" className="mb-5 font-display text-2xl font-bold text-foreground">Our Expertise</h2>
                  <p className="text-muted-foreground">Our vision extends far beyond manufacturing drones. We are building a complete ecosystem where innovation, engineering excellence, certified training and professional drone operations come together to shape the future of unmanned aviation in India.</p>
                  <div className="mt-7 grid gap-x-10 sm:grid-cols-2">
                    {expertise.map((e, index) => (
                      <div key={e} className="flex min-w-0 items-start gap-4 border-b border-border/80 py-4">
                        <span className="mt-0.5 font-mono text-xs font-semibold tracking-wide text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm font-medium leading-6 text-foreground">{e}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <a href="/#contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm hover:brightness-110">
                  Get in Touch <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <aside className="h-fit self-start rounded-xl border border-border bg-slate-50/70 p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold">Trusted by professionals from</h3>
                <ul className="mt-6 grid gap-3">
                  {trained.map((t) => (
                    <li key={t} className="flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-3">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <span className="font-medium">{t}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Gurugram · New Delhi · Rewari</div>
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 9667354466</div>
                   <div className="flex min-w-0 items-center gap-2 break-all"><Mail className="h-4 w-4 shrink-0 text-primary" /> info@aerodronerobotics.com</div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-24" aria-labelledby="aerodrone-in-action-title">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Our People · Our Platforms</span>
              <h2 id="aerodrone-in-action-title" className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">AeroDrone Robotics in Action</h2>
              <p className="mt-4 text-muted-foreground">Meet the team behind our work and explore our indigenous drone systems on display.</p>
            </div>
            <div className="grid items-stretch gap-6 lg:grid-cols-2">
              <figure className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-[16/10]">
                  <img src="/images/about/aerodrone-team-exhibition.jpg" alt="AeroDrone Robotics team at a drone exhibition" loading="lazy" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <figcaption className="p-5 sm:p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">The Team Behind AeroDrone</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Our team showcasing AeroDrone Robotics and its drone technology at an industry exhibition.</p>
                </figcaption>
              </figure>
              <figure className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-[16/10]">
                  <img src="/images/about/aerodrone-indigenous-drone-display.png" alt="AeroDrone Robotics indigenous drone systems exhibition display" loading="lazy" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <figcaption className="p-5 sm:p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">Indigenous Drone Systems</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">A showcase of our drone platforms and mission-focused solutions for defence, security and industrial applications.</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
