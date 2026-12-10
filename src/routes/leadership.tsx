import { createFileRoute } from "@tanstack/react-router";
import { Header, Footer } from "./index";

export const Route = createFileRoute("/leadership")({
  component: LeadershipPage,
  head: () => ({ meta: [{ title: "Leadership | AeroDrone Robotics" }] }),
});

const promotersAndDirectors = [
  {
    name: "Lt Col Randeep Hundal",
    role: "CMD, Executive Director",
    image: "/leadership/randeep-hundal.png",
  },
  {
    name: "Mr. Uday Pal Singh",
    role: "CEO, Executive Director",
    image: "/leadership/uday-pal-singh.jpg",
  },
];

const teamAerodrone = [
  {
    name: "Capt (IN) Sunil D Dogra, VSM",
    role: "DVP Aerodrone, Robotics",
    image: "/leadership/sunil-d-dogra.jpg",
  },
  {
    name: "Col Abdul Hameed Khan",
    role: "Consultant, Aerodrone Robotics",
    image: "/leadership/abdul-hameed-khan.jpg",
  },
  {
    name: "Gp Capt Bibhuti Prakash",
    role: "Consultant, Aerodrone Robotics",
    image: "/leadership/bibhuti-prakash.jpg",
  },
  {
    name: "Hony.LT (IN) Satdev Yadav (Retd.)",
    role: "Chief Security Officer, Aerodrone Robotics",
    image: "/leadership/satdev-yadav.jpg",
  },
];

function LeadershipPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="border-b border-border bg-hero-grid py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              Leadership
            </span>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight tracking-[-0.04em] sm:text-6xl">
              Leadership & Team AeroDrone
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
              Meet the leadership and professional team guiding AeroDrone Robotics
              across UAV technology, aviation, training and field operations.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
            <div>
              <div className="mb-8 text-center">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                  Company Leadership
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Promoters &amp; Directors
                </h2>
              </div>
              <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
                {promotersAndDirectors.map((leader) => (
                  <article
                    key={leader.name}
                    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="aspect-[4/3.7] overflow-hidden bg-muted">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold">{leader.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{leader.role}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-8 text-center">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                  Our People
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Team AeroDrone
                </h2>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {teamAerodrone.map((leader) => (
                  <article
                    key={leader.name}
                    className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="aspect-[4/3.7] overflow-hidden bg-muted">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold">{leader.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{leader.role}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
