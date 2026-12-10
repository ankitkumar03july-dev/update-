import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Header, Footer } from "./index";
import { ArrowRight, Building2, MapPin, Phone, Mail, GraduationCap, Plane, MessageSquare, Clock3 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us | AeroDrone Robotics" },
      { name: "description", content: "Contact AeroDrone Robotics for UAV manufacturing, DGCA drone training, Drone-as-a-Service, and custom engineering enquiries." },
      { property: "og:title", content: "Contact Us | AeroDrone Robotics" },
      { property: "og:description", content: "Connect with the AeroDrone Robotics team for UAV solutions, drone training and aerial operations." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

const contactLocations = [
  { title: "Corporate Office", icon: Building2, address: "Plot No. 251, Udyog Vihar, Phase IV, Sector 18, Gurugram, Haryana – 122015", note: "Business, partnerships and corporate enquiries" },
  { title: "Training Centre", icon: GraduationCap, address: "VPO Turkiawas, District Rewari, Haryana – 123502, India", note: "DGCA-authorised drone pilot training" },
  { title: "Flying Area", icon: Plane, address: "VPO Turkiawas, District Rewari, Haryana – 123502, India", note: "Practical flying sessions and field operations" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [topic, setTopic] = useState("General Enquiry");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setSent(false);
    setSubmitError("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      organisation: String(form.get("organisation") || "").trim(),
      topic,
      message: String(form.get("message") || "").trim(),
      website: String(form.get("website") || "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry. Please try again.");
      setSent(true);
      formElement.reset();
      setTopic("General Enquiry");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We couldn't send your enquiry. Please email info@aerodronerobotics.com directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#151719]">
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-[#080b0e] text-white">
          <div className="absolute inset-0 bg-hero-grid opacity-30" />
          <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Contact AeroDrone Robotics
              </div>
              <h1 className="text-5xl font-bold leading-[0.98] tracking-[-0.05em] sm:text-7xl">Let’s talk about <span className="text-primary">your mission.</span></h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">From indigenous UAV systems and DGCA drone training to aerial operations and custom engineering, connect with the right team at AeroDrone Robotics.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#send-enquiry" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:brightness-110">Send an Enquiry <ArrowRight className="h-4 w-4" /></a>
                <a href="tel:+919667354466" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-primary hover:text-primary"><Phone className="h-4 w-4" /> +91 96673 54466</a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {contactLocations.map(({ title, icon: Icon, address, note }) => (
              <article key={title} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" /></div>
                <h2 className="mt-5 text-xl font-bold">{title}</h2>
                <p className="mt-3 flex gap-2 text-sm leading-6 text-black/65"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />{address}</p>
                <p className="mt-4 border-t border-black/8 pt-4 text-xs leading-5 text-black/45">{note}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="send-enquiry" className="scroll-mt-24 border-y border-black/5 bg-[#f7f7f6] py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-primary">We’re here to help</p>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-5xl">How can we support you?</h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-black/60">Share a few details and tell us what you need. Your enquiry will be sent directly to our team by email.</p>
              <div className="mt-8 space-y-5">
                <a href="mailto:info@aerodronerobotics.com" className="flex items-start gap-4 rounded-xl border border-black/8 bg-white p-4 transition hover:border-primary/50">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Mail className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-black/45">Email us</span><span className="mt-1 block break-all text-sm font-semibold">info@aerodronerobotics.com</span></span>
                </a>
                <a href="tel:+919667354466" className="flex items-start gap-4 rounded-xl border border-black/8 bg-white p-4 transition hover:border-primary/50">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Phone className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-black/45">Call our team</span><span className="mt-1 block text-sm font-semibold">+91 96673 54466</span></span>
                </a>
                <div className="flex items-start gap-4 rounded-xl border border-black/8 bg-white p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Clock3 className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-wider text-black/45">Enquiries</span><span className="mt-1 block text-sm font-semibold">UAVs · Training · DaaS · Partnerships</span></span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm sm:p-8">
              <div className="mb-7 flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageSquare className="h-5 w-5" /></span><div><h3 className="text-xl font-bold">Send us a message</h3><p className="mt-1 text-xs text-black/45">Fields marked * are required</p></div></div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name *" name="name" placeholder="Your name" required />
                <Field label="Email Address *" name="email" type="email" placeholder="you@company.com" required />
                <Field label="Phone Number" name="phone" type="tel" placeholder="+91" />
                <Field label="Organisation" name="organisation" placeholder="Company / organisation" />
              </div>
              <label className="mt-5 block text-xs font-bold text-black/65">Enquiry Type *
                <select value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-2 min-h-12 w-full rounded-lg border border-black/15 bg-white px-3 text-sm font-normal outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15">
                  <option>General Enquiry</option><option>Drone Manufacturing</option><option>Drone Training</option><option>Drone as a Service (DaaS)</option><option>UAV / Custom Engineering</option><option>Partnerships</option><option>Media & Other Enquiries</option>
                </select>
              </label>
              <label className="mt-5 block text-xs font-bold text-black/65">How can we help? *
                <textarea name="message" required rows={5} placeholder="Tell us a little about your requirements…" className="mt-2 w-full resize-y rounded-lg border border-black/15 bg-white px-3 py-3 text-sm font-normal outline-none transition placeholder:text-black/35 focus:border-primary focus:ring-2 focus:ring-primary/15" />
              </label>
              <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <button type="submit" disabled={sending} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">{sending ? "Sending Enquiry…" : "Send Enquiry"} <ArrowRight className="h-4 w-4" /></button>
              {sent && <p role="status" className="mt-4 rounded-lg bg-green-50 p-3 text-sm leading-6 text-green-800">Thank you! Your enquiry has been sent to our team. We’ll get back to you as soon as possible.</p>}
              {submitError && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm leading-6 text-red-800">{submitError} You can also email <a className="font-semibold underline" href="mailto:info@aerodronerobotics.com">info@aerodronerobotics.com</a>.</p>}
              <p className="mt-4 text-xs leading-5 text-black/40">Your enquiry is securely submitted to our website and emailed to info@aerodronerobotics.com.</p>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Field({ label, name, placeholder, type = "text", required = false }: { label: string; name: string; placeholder: string; type?: string; required?: boolean }) {
  return <label className="block text-xs font-bold text-black/65">{label}<input name={name} type={type} placeholder={placeholder} required={required} className="mt-2 min-h-12 w-full rounded-lg border border-black/15 bg-white px-3 text-sm font-normal outline-none transition placeholder:text-black/35 focus:border-primary focus:ring-2 focus:ring-primary/15" /></label>;
}
