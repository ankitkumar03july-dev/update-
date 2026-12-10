import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Header, Footer } from "./index";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({ meta: [{ title: "Gallery | AeroDrone Robotics" }] }),
});

const workshopImages = Array.from({ length: 24 }, (_, index) => ({
  title: `Drone training workshop photo ${index + 1}`,
  src: `/images/workshop/workshop-${String(index + 1).padStart(2, "0")}.jpeg`,
  category: "Workshop",
}));

const trainingGroundImages = Array.from({ length: 5 }, (_, index) => ({
  title: `Training ground photo ${index + 1}`,
  src: `/images/training-ground/training-ground-${String(index + 1).padStart(2, "0")}.jpeg`,
  category: "Training Ground",
}));

const foodAccommodationImages = Array.from({ length: 7 }, (_, index) => ({
  title: `Food and accommodation photo ${index + 1}`,
  src: `/images/food-accommodation/food-accommodation-${String(index + 1).padStart(2, "0")}.jpeg`,
  category: "Food & Accommodation",
}));

const ndaCadetImages = Array.from({ length: 10 }, (_, index) => ({
  title: `NDA cadet training photo ${index + 1}`,
  src: `/images/nda-cadets/nda-cadets-${String(index + 1).padStart(2, "0")}.png`,
  category: "NDA Cadets Trained",
}));

const indianArmyTrainedImages = [
  { title: "Indian Army training group with certificates", src: "/images/indian-army-trained/indian-army-trained-01.png", category: "Indian Army Trained" },
  { title: "Indian Army training group outside AeroDrone Robotics", src: "/images/indian-army-trained/indian-army-trained-02.png", category: "Indian Army Trained" },
  { title: "Indian Army training session group photograph", src: "/images/indian-army-trained/indian-army-trained-03.png", category: "Indian Army Trained" },
];

const biharPoliceTrainedImages = Array.from({ length: 12 }, (_, index) => ({
  title: `Bihar Police drone training photo ${index + 1}`,
  src: `/images/bihar-police-trained/bihar-police-trained-${String(index + 1).padStart(2, "0")}.jpg`,
  category: "Bihar Police Trained",
}));

const indianRailwaysTrainedImages = [
  { title: "Indian Railways trainee receiving certificate", src: "/images/indian-railways-trained/indian-railways-trained-01.png", category: "Indian Railways Trained" },
  { title: "Indian Railways trainee receiving certificate", src: "/images/indian-railways-trained/indian-railways-trained-02.png", category: "Indian Railways Trained" },
];

const candidatesTrainedImages = Array.from({ length: 9 }, (_, index) => ({
  title: `Drone training candidate photo ${index + 1}`,
  src: `/images/200-candidates-trained/200-candidates-trained-${String(index + 1).padStart(2, "0")}.jpeg`,
  category: "250+ Candidates Trained",
}));

// Feature the four requested photos first: two group photographs followed by
// the two certificate-presentation photographs. Keep the remaining photos after them.
const certifiedImageOrder = [15, 16, 19, 20, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 18];
const certifiedImages = certifiedImageOrder.map((photoNumber, index) => ({
  title: `Certified trainee photo ${index + 1}`,
  src: `/images/certified/certified-${String(photoNumber).padStart(2, "0")}.jpeg`,
  category: "Certified",
}));

const testimonialVideos = [
  "https://www.youtube.com/embed/le2i64ZeGNA",
  "https://www.youtube.com/embed/wv2xWtzjVis",
  "https://www.youtube.com/embed/QwF34SQj1RY",
  "https://www.youtube.com/embed/QskAyKT2bQo",
  "https://www.youtube.com/embed/BlhDtmgSucE",
  "https://www.youtube.com/embed/7PzPsVvZupA",
];

function GalleryPage() {
  const [activeTab, setActiveTab] = useState("Workshop");
  const visibleImages = activeTab === "Training Ground"
    ? trainingGroundImages
    : activeTab === "FOOD & ACCOMMODATION"
      ? foodAccommodationImages
      : activeTab === "NDA CADETS TRAINED"
        ? ndaCadetImages
        : activeTab === "CERTIFIED"
          ? certifiedImages
          : activeTab === "INDIAN ARMY TRAINED"
            ? indianArmyTrainedImages
            : activeTab === "BIHAR POLICE TRAINED"
              ? biharPoliceTrainedImages
              : activeTab === "INDIAN RAILWAYS TRAINED"
                ? indianRailwaysTrainedImages
                : activeTab === "250+ CANDIDATES TRAINED"
                  ? candidatesTrainedImages
                  : workshopImages;
  const isTestimonials = activeTab === "Testimonials";
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((index) => index === null ? null : (index + 1) % visibleImages.length);
      if (event.key === "ArrowLeft") setSelectedIndex((index) => index === null ? null : (index - 1 + visibleImages.length) % visibleImages.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, visibleImages.length]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="border-b border-border bg-hero-grid py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Gallery</span>
            <h1 className="mt-4 font-display text-4xl font-bold sm:text-5xl">AeroDrone in the Field</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Highlights from our drone training workshop.
            </p>
          </div>
        </section>
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap gap-3" role="tablist" aria-label="Gallery categories">
              {["Workshop", "Training Ground", "Testimonials", "FOOD & ACCOMMODATION", "NDA CADETS TRAINED", "CERTIFIED", "INDIAN ARMY TRAINED", "BIHAR POLICE TRAINED", "INDIAN RAILWAYS TRAINED", "250+ CANDIDATES TRAINED"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => { setActiveTab(tab); setSelectedIndex(null); }}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === tab
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {isTestimonials ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {testimonialVideos.map((video, index) => (
                  <article key={video} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                    <div className="aspect-video w-full bg-black">
                      <iframe
                        src={video}
                        title={`AeroDrone testimonial video ${index + 1}`}
                        className="h-full w-full"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </article>
                ))}
              </div>
            ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleImages.map((image) => (
                <figure key={image.src} className="group overflow-hidden rounded-2xl border border-border bg-card">
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(visibleImages.findIndex((item) => item.src === image.src))}
                    aria-label={`Open ${image.title} in full screen`}
                    className="block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-muted">
                      <img
                        src={image.src}
                        alt={image.title}
                        loading="lazy"
                        onError={(event) => {
                          // Keep a missing asset from appearing as a broken-image icon.
                          event.currentTarget.closest("figure")?.classList.add("hidden");
                        }}
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                </figure>
              ))}
            </div>
            )}
          </div>
        </section>
      </main>
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen gallery photo viewer"
          onClick={() => setSelectedIndex(null)}
        >
          <button type="button" onClick={() => setSelectedIndex(null)} aria-label="Close full-screen photo" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-3xl text-white hover:bg-white/25">×</button>
          <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedIndex((selectedIndex - 1 + visibleImages.length) % visibleImages.length); }} aria-label="Previous photo" className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-3xl text-white hover:bg-white/25 sm:left-5">‹</button>
          <img
            src={visibleImages[selectedIndex].src}
            alt={visibleImages[selectedIndex].title}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-5rem)] object-contain sm:max-h-[calc(100dvh-3rem)] sm:max-w-[calc(100vw-8rem)]"
          />
          <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedIndex((selectedIndex + 1) % visibleImages.length); }} aria-label="Next photo" className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-3xl text-white hover:bg-white/25 sm:right-5">›</button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-2 text-sm text-white">{selectedIndex + 1} / {visibleImages.length}</div>
        </div>
      )}
      <Footer />
    </div>
  );
}
