import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Star, X } from "lucide-react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our Work — Rian Tech" },
      { name: "description", content: "Selected projects and clients we've shipped — from SaaS dashboards to mobile apps." },
    ],
  }),
  component: WorkPage,
});

type Project = {
  title: string;
  category: string;
  desc: string;
  color: string;
  tags: string[];
  client: string;
  year: string;
  highlights: string[];
};

const projects: Project[] = [
  { title: "Nimbus CRM", category: "Web App", desc: "All-in-one sales CRM with real-time pipeline & analytics.", color: "from-cyan-500 to-blue-600", tags: ["React", "Node", "Postgres"], client: "Nimbus Inc.", year: "2024", highlights: ["Real-time pipeline sync", "Custom analytics dashboards", "Slack & Gmail integration"] },
  { title: "FitPulse", category: "Mobile App", desc: "Cross-platform fitness tracker with AI workout plans.", color: "from-purple-500 to-pink-600", tags: ["Flutter", "Firebase"], client: "FitPulse Labs", year: "2024", highlights: ["AI-generated workouts", "Wearable device sync", "Social leaderboards"] },
  { title: "Lumen Bank", category: "FinTech", desc: "Secure neobank dashboard with KYC & instant transfers.", color: "from-emerald-500 to-teal-600", tags: ["Next.js", "Stripe"], client: "Lumen Financial", year: "2025", highlights: ["KYC + AML automation", "Instant UPI transfers", "PCI-DSS compliant"] },
  { title: "Voyage Co.", category: "E-commerce", desc: "Headless commerce platform for a luxury travel brand.", color: "from-amber-500 to-orange-600", tags: ["Shopify", "React"], client: "Voyage & Co.", year: "2023", highlights: ["Headless Shopify storefront", "Multi-currency checkout", "Itinerary builder"] },
  { title: "Atlas LMS", category: "Web App", desc: "Learning management system with live classes & quizzes.", color: "from-indigo-500 to-violet-600", tags: ["React", "WebRTC"], client: "Atlas Education", year: "2024", highlights: ["Live HD classrooms", "Auto-graded quizzes", "Progress analytics"] },
  { title: "Mediscan", category: "AI / ML", desc: "AI-powered diagnostic imaging assistant for clinics.", color: "from-rose-500 to-red-600", tags: ["Python", "TensorFlow"], client: "Mediscan Health", year: "2025", highlights: ["DICOM image processing", "94% diagnostic accuracy", "HIPAA compliant"] },
];

const categories = ["All", "Web App", "Mobile App", "FinTech", "E-commerce", "AI / ML"];

const clients = ["Nimbus", "FitPulse", "Lumen", "Voyage", "Atlas", "Mediscan", "Orbit", "Pixel", "Quantum", "Vertex"];

const testimonials = [
  { name: "Aarav Mehta", role: "CEO, Nimbus", text: "Rian Tech delivered our CRM in record time. The quality and attention to detail was outstanding." },
  { name: "Sara Lin", role: "Founder, FitPulse", text: "From design to launch, the team felt like an in-house extension. Our app store ratings speak for themselves." },
  { name: "Karthik R.", role: "CTO, Lumen Bank", text: "Enterprise-grade architecture with startup speed. Couldn't ask for a better technology partner." },
];

function WorkPage() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <div className="px-6">
      <section className="mx-auto max-w-6xl text-center pt-10 pb-12">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-bold">
          Selected <span className="text-gradient">work</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-5 text-muted-foreground max-w-2xl mx-auto">
          A glimpse at products we've designed, built and scaled with our partners.
        </motion.p>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-6xl flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((c) => {
          const isActive = filter === c;
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {isActive && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-gradient-primary shadow-neon"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{c}</span>
            </button>
          );
        })}
      </section>

      <section className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.button
              key={p.title}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 200, damping: 25 }}
              whileHover={{ y: -6 }}
              onClick={() => setActive(p)}
              className="group relative glass rounded-3xl overflow-hidden text-left"
            >
              <div className={`relative aspect-[4/3] bg-gradient-to-br ${p.color} overflow-hidden`}>
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-bold text-white/90 drop-shadow-lg">{p.title.split(" ").map((w) => w[0]).join("")}</span>
                </div>
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass text-xs">{p.category}</div>
                <ExternalLink className="absolute top-3 right-3 h-5 w-5 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md text-xs bg-secondary text-muted-foreground">{t}</span>
                  ))}
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="glass glow-border rounded-3xl max-w-2xl w-full overflow-hidden relative"
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full glass flex items-center justify-center hover:border-primary/60 transition-colors"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <div className={`relative aspect-[16/9] bg-gradient-to-br ${active.color}`}>
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-7xl font-bold text-white/90 drop-shadow-2xl">
                    {active.title.split(" ").map((w) => w[0]).join("")}
                  </span>
                </div>
              </div>
              <div className="p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground">{active.client} · {active.year}</div>
                    <h3 className="text-2xl font-bold mt-1">{active.title}</h3>
                  </div>
                  <span className="px-3 py-1 rounded-full glass text-xs whitespace-nowrap">{active.category}</span>
                </div>
                <p className="mt-4 text-muted-foreground">{active.desc}</p>

                <div className="mt-5">
                  <div className="text-sm font-semibold mb-2">Highlights</div>
                  <ul className="space-y-1.5">
                    {active.highlights.map((h) => (
                      <li key={h} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1">▸</span>{h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {active.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-md text-xs bg-secondary text-muted-foreground">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clients */}
      <section className="mt-24">
        <p className="text-center text-sm uppercase tracking-widest text-muted-foreground mb-8">Trusted by teams worldwide</p>
        <div className="overflow-hidden">
          <div className="flex gap-12 animate-marquee w-max items-center">
            {[...clients, ...clients].map((c, i) => (
              <div key={i} className="text-2xl md:text-3xl font-bold text-muted-foreground/60 hover:text-gradient whitespace-nowrap transition-colors">
                {c}.
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl mt-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center">What clients <span className="text-gradient">say</span></h2>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-primary text-primary" />)}
              </div>
              <p className="text-sm text-muted-foreground">"{t.text}"</p>
              <div className="mt-5 pt-5 border-t border-border/60">
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
