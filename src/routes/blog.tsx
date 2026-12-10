import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "./index";

export const Route = createFileRoute("/blog")({ component: BlogPage, head: () => ({ meta: [{ title: "Blog | AeroDrone Robotics" }] }) });

const posts = [
  ["2025-03-26", "Drones: The Defining Element of Future Warfare"],
  ["2025-02-28", "Bihar Police Drone Training – Strengthening Security with UAVs"],
  ["2025-02-14", "Drone Technology: A Gateway to Exciting Career Opportunities – Highlights from ITI Rewari Workshop!"],
  ["2025-02-13", "Aerodrone Robotics Partners with Indira Gandhi University to Revolutionize Drone Training"],
  ["2025-02-06", "Aerodrone Robotics Joins CAPSI’s Mission to Train 2 Lakh Drone Warriors for National Security"],
  ["2025-01-28", "Revolutionizing Event Management with Drones: Lessons from Mahakumbh 2025"],
];

function BlogPage(){return <div className="min-h-screen"><Header/><main>
<section className="border-b border-border bg-hero-grid py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Insights</span><h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">The Latest News From Drone Life</h1><p className="mt-4 max-w-2xl text-lg text-muted-foreground">Updates, workshops, training stories and perspectives from AeroDrone Robotics.</p></div></section>
<section className="py-16"><div className="mx-auto grid max-w-6xl gap-5 px-4 sm:grid-cols-2 lg:grid-cols-3 sm:px-6 lg:px-8">{posts.map(([date,title])=><article key={title} className="rounded-2xl border border-border bg-card p-6 shadow-sm"><div className="text-xs font-semibold uppercase tracking-widest text-primary">{date}</div><h2 className="mt-3 font-display text-xl font-bold leading-tight">{title}</h2><a href="https://www.aerodronerobotics.com/blog.php" target="_blank" rel="noreferrer" className="mt-6 inline-flex text-sm font-semibold text-primary">Read article →</a></article>)}</div></section>
</main><Footer/></div>}
