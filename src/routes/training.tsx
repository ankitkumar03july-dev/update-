import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "./index";
import {
  CheckCircle2, GraduationCap, Award, Users, Plane, BookOpen, MapPin, ArrowRight,
  ShieldCheck, Cpu, Building2, BedDouble, Utensils, Wrench, Radio,
} from "lucide-react";

export const Route = createFileRoute("/training")({
  component: TrainingPage,
  head: () => ({
    meta: [
      { title: "DGCA-Approved Drone Training | Basic & Advanced Drone Pilot Courses – Aerodrone Robotics" },
      { name: "description", content: "Join Aerodrone Robotics — India’s DGCA-approved RPTO offering Basic and Advanced Drone Pilot Training. Learn drone operations, aerial mapping, and flight safety with certified instructors." },
      { property: "og:title", content: "DGCA-Approved Drone Training | Basic & Advanced Drone Pilot Courses – Aerodrone Robotics" },
      { property: "og:description", content: "Join India’s DGCA-approved RPTO offering Basic and Advanced Drone Pilot Training with certified instructors and real-world flight experience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/training" }],
  }),
});

function TrainingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-slate-950 sm:min-h-[640px] lg:min-h-[700px]">
          <video className="absolute inset-0 -z-20 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" aria-label="AeroDrone Robotics drone pilot training">
            <source src="/drone-training-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/20" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/45 via-transparent to-black/15" aria-hidden="true" />
          <div className="mx-auto w-full max-w-[1320px] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="max-w-4xl text-left text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-sm sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#EF8030]" /> Drone Training</div>
              <h1 className="mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-7xl">DGCA-Approved Drone Training by AeroDrone Robotics.</h1>
              <p className="mt-6 max-w-3xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">Your path to becoming a certified drone pilot. As a DGCA-Approved Remote Pilot Training Organization (RPTO), we deliver Basic and Advanced Drone Training Programs aligned with India’s UAS Rules 2021.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110">Explore Training <ArrowRight className="h-4 w-4" /></a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-white/50 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20">Enquire Now</a>
              </div>
            </div>
          </div>
        </section>
        <TrainingIntro />
        <WhyTrain />
        <Programs />
        <Infrastructure />
        <Eligibility />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

function TrainingIntro() {
  return (
    <section className="border-t border-border bg-muted/50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:px-8">
        <div className="order-2 text-left lg:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Start Your UAV Career
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">Learn with real-world drone infrastructure.</h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            At Aerodrone Robotics, we help you take off — literally. Whether you’re a beginner, an industry professional, or part of a defence or government organization, our courses equip you with the skills, certification, and confidence to operate drones safely and effectively.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110">Enroll Now <ArrowRight className="h-4 w-4" /></a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary">Download Course Brochure</a>
          </div>
        </div>
        <figure className="order-1 overflow-hidden rounded-2xl border border-border bg-white shadow-lg lg:order-2">
          <img src="/training-centre-aerodrone.jpg" alt="AeroDrone Robotics training centre and outdoor training grounds" loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-center sm:aspect-[5/3] lg:aspect-[4/3]" />
          <figcaption className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-muted-foreground sm:px-5"><Building2 className="h-4 w-4 shrink-0 text-primary" /> AeroDrone Robotics training infrastructure</figcaption>
        </figure>
      </div>
    </section>
  );
}

function WhyTrain() {
  const advantages = [
    { i: ShieldCheck, t: "DGCA-Approved Curriculum", d: "Structured as per UAS Rules 2021 for both Basic & Advanced RPAS categories." },
    { i: Award, t: "Certified Instructors", d: "DGCA-accredited professionals with defence and aviation backgrounds." },
    { i: Plane, t: "Hands-On Flying Sessions", d: "Real drone flights at our dedicated airfield in Rewari, Haryana." },
    { i: Cpu, t: "World-Class Simulators", d: "Train with high-end FPV and mission simulators before live flights." },
    { i: Building2, t: "Make-in-India Drones", d: "All training conducted using Aerodrone’s indigenous UAVs." },
    { i: BedDouble, t: "Accommodation Support", d: "On-site lodging and catering near the training field." },
  ];

  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1320px] text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Why Train with Us</div>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Why Train with Aerodrone Robotics?</h2>
          <p className="mt-4 text-muted-foreground">We’re not just a training centre — we’re a drone technology powerhouse, combining manufacturing expertise and aviation training to deliver India’s most comprehensive UAV learning experience.</p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map(({ i: Icon, t, d }) => (
            <div key={t} className="group rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-md">
              <div className="inline-flex rounded-lg bg-primary/15 p-3 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Programs() {
  const basicModules = [
    "Introduction to RPAS Systems & Air Regulations",
    "Airspace Structure, ATC Procedures & DGCA Rules",
    "Drone Hardware, Components & Preventive Maintenance",
    "Flight Theory: Aerodynamics, Stability & Control",
    "Pre-Flight Checks, Safety Procedures & NPNT Protocol",
    "Simulator Training + On-Field Live Flight Operations",
    "DGCA Remote Pilot Exam & Certification Practical Test",
  ];
  const basicOutcomes = [
    "Become a DGCA-certified Remote Pilot for Small Category Drones (up to 25 kg)",
    "Gain skills to operate drones for photography, mapping, surveillance & industrial applications",
    "Qualification recognized under DGCA guidelines across India",
    "Access commercial drone opportunities across industrial, commercial & defence sectors",
  ];
  const advancedModules = [
    "Drone Payload Integration & Management",
    "FPV Training: Basic Maneuvering, Angle Mode & Acro Mode",
    "Mission Planning & Autonomous Flying",
    "GIS (Geographic Information System) Training",
    "Survey & Mapping",
    "Automated Flight Planning Software (Mission Planner, QGroundControl)",
    "Advanced Simulator Training & Real Mission Practice",
    "FPV Building and Maintenance",
  ];
  const advancedOutcomes = [
    "Operate Small Category Drones",
    "Skilled for industrial, surveying, agriculture, and security operations",
    "Improved employability in defence, GIS mapping, and UAV service sectors",
  ];

  return (
    <section className="border-t border-border bg-muted/50 py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1320px] text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Training Programs</div>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Training Programs Offered</h2>
          <p className="mt-4 text-muted-foreground">Choose the certification path that matches your goals — from foundational pilot training to advanced professional UAV operations.</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Basic */}
          <div className="relative overflow-hidden rounded-2xl border border-border bg-background p-8 shadow-sm">
            <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-transparent blur-2xl" />
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/15 p-3 text-primary"><GraduationCap className="h-6 w-6" /></div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-primary">DGCA Certified</div>
                <h3 className="font-display text-2xl font-bold">1. Basic Drone Training</h3>
              </div>
            </div>
            <p className="mt-4 text-muted-foreground">
              Our Basic Drone Training Program provides a complete foundation in RPAS systems, drone operations, and flight safety — preparing candidates for DGCA certification under UAS Rules 2021.
            </p>
            <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-card p-3 text-center">
                <div className="font-display text-lg font-bold text-primary">5 Days</div>
                <div className="text-xs text-muted-foreground">Duration</div>
              </div>
              <div className="rounded-lg border border-border bg-card p-3 text-center">
                <div className="font-display text-lg font-bold text-primary">10th Pass</div>
                <div className="text-xs text-muted-foreground">Eligibility</div>
              </div>
              <div className="rounded-lg border border-border bg-card p-3 text-center">
                <div className="font-display text-lg font-bold text-primary">10 Years</div>
                <div className="text-xs text-muted-foreground">Certification Validity</div>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">Key Modules</h4>
              <ul className="mt-3 space-y-2">
                {basicModules.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {m}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">Outcome</h4>
              <ul className="mt-3 space-y-2">
                {basicOutcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {o}</li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110">Enroll for Basic Training</a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-primary hover:text-primary">Request Information</a>
            </div>
          </div>

          {/* Advanced */}
          <div className="relative overflow-hidden rounded-2xl border border-border bg-background p-8 shadow-sm">
            <div className="absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-transparent blur-2xl" />
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/15 p-3 text-primary"><BookOpen className="h-6 w-6" /></div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-primary">Professional Level</div>
                <h3 className="font-display text-2xl font-bold">2. Advanced Drone Training</h3>
              </div>
            </div>
            <p className="mt-4 text-muted-foreground">
              The Advanced Drone Training Program is designed for professionals seeking to specialize in commercial, defence, and industrial drone operations — enhancing flight precision, mission planning, and advanced UAV systems knowledge.
            </p>
            <div className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-lg border border-border bg-card p-3 text-center">
                <div className="font-display text-lg font-bold text-primary">7–10 Days</div>
                <div className="text-xs text-muted-foreground">Duration</div>
              </div>
              <div className="rounded-lg border border-border bg-card p-3 text-center">
                <div className="font-display text-lg font-bold text-primary">Basic RPC</div>
                <div className="text-xs text-muted-foreground">Eligibility</div>
              </div>
              <div className="rounded-lg border border-border bg-card p-3 text-center">
                <div className="font-display text-lg font-bold text-primary">Advanced</div>
                <div className="text-xs text-muted-foreground">Certificate</div>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">Key Modules</h4>
              <ul className="mt-3 space-y-2">
                {advancedModules.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {m}</li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground">Outcome</h4>
              <ul className="mt-3 space-y-2">
                {advancedOutcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {o}</li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110">Join Advanced Course</a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-primary hover:text-primary">Contact Training Advisor</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Infrastructure() {
  const facilities = [
    { i: MapPin, t: "Dedicated Flying Ground", d: "Rewari, Haryana — expansive airfield for safe live-flight practice." },
    { i: Cpu, t: "Advanced Simulator Labs", d: "High-end FPV and mission simulators for risk-free skill building." },
    { i: Wrench, t: "UAV Maintenance Bay", d: "On-site manufacturing and maintenance workshops for hands-on learning." },
    { i: BookOpen, t: "Interactive Classrooms", d: "AV-equipped classrooms with structured DGCA-approved curriculum." },
    { i: Utensils, t: "Meal Facilities", d: "Affordable on-site catering for residential trainees." },
    { i: BedDouble, t: "Accommodation", d: "Comfortable lodging options near the training field." },
  ];

  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1320px] text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Infrastructure</div>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Training Infrastructure & Facilities</h2>
          <p className="mt-4 text-muted-foreground">Our training ecosystem blends classroom learning with practical flying sessions for real-world readiness.</p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map(({ i: Icon, t, d }) => (
            <div key={t} className="group rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-md">
              <div className="inline-flex rounded-lg bg-primary/15 p-3 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold shadow-sm transition hover:border-primary hover:text-primary">View Training Locations</a>
        </div>
      </div>
    </section>
  );
}

function Eligibility() {
  const groups = [
    { i: Users, t: "Students & Enthusiasts", d: "Learn drone technology and get DGCA certified." },
    { i: Building2, t: "Corporate Professionals", d: "Upgrade skills for mapping, inspection, and logistics." },
    { i: ShieldCheck, t: "Government / Defence Personnel", d: "Train for ISR, surveillance, and tactical operations." },
    { i: Radio, t: "Agriculture / Industrial Users", d: "Apply drones for analytics, crop assessment, and inspections." },
  ];

  return (
    <section className="border-t border-border bg-muted/50 py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1320px] text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Eligibility</div>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Who Can Enroll?</h2>
          <p className="mt-4 text-muted-foreground">Our programs are designed for anyone looking to build a professional drone career or apply UAV technology in their domain.</p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map(({ i: Icon, t, d }) => (
            <div key={t} className="rounded-xl border border-border bg-background p-6 text-center shadow-sm transition hover:border-primary/60">
              <div className="mx-auto inline-flex rounded-lg bg-primary/15 p-3 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110">
            Start Your Drone Journey Today <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { q: "The Advanced Drone Training at Aerodrone was exceptional. The simulators and live flying sessions gave me confidence to work in the defence UAV sector.", n: "Sgt. Rajesh Kumar", r: "Indian Army" },
    { q: "Aerodrone’s instructors make drone training simple yet professional. I earned my DGCA certification in just 5 days!", n: "Pooja Singh", r: "RPAS Certified Pilot" },
  ];

  return (
    <section className="border-t border-border py-24">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1320px] text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Testimonials</div>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">What Our Trainees Say</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map(({ q, n, r }) => (
            <blockquote key={n} className="relative rounded-2xl border border-border bg-card p-8 shadow-sm">
              <div className="absolute -top-4 left-6 text-6xl leading-none text-primary/60">"</div>
              <p className="text-lg leading-relaxed">{q}</p>
              <footer className="mt-6 border-t border-border pt-4">
                <div className="font-display font-semibold">{n}</div>
                <div className="text-sm text-primary">{r}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,oklch(0.72_0.17_47/0.18),transparent_60%)]" />
      <div className="mx-auto max-w-[1320px] px-4 text-left sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">Enroll Today</div>
        <h2 className="mt-6 font-display text-4xl font-bold sm:text-5xl">
          <span className="text-gradient-brand">Ready to Become a Certified Drone Pilot?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
          Join India’s trusted DGCA-approved RPTO and take the first step toward a professional UAV career in defence, enterprise, or commercial operations.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="tel:+919667354466" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:brightness-110">
            Call +91 9667354466
          </a>
          <a href="mailto:info@aerodronerobotics.com" className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-6 py-3 text-sm font-semibold transition hover:border-primary hover:text-primary">
            Email Our Training Team
          </a>
        </div>
      </div>
    </section>
  );
}
