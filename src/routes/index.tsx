import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Code2, Globe, Smartphone, Layers, Rocket, Shield, Sparkles, ArrowRight,
  Database, Cloud, Cpu, Zap, Palette,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rian Tech — Build the Future, Faster" },
      { name: "description", content: "Custom software, websites, web apps and mobile apps engineered to scale your business." },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Globe, title: "Websites", desc: "Stunning marketing sites, landing pages and corporate portals built for conversion." },
  { icon: Layers, title: "Web Applications", desc: "Complex SaaS dashboards, portals and platforms with enterprise-grade architecture." },
  { icon: Smartphone, title: "Mobile Apps", desc: "Native-feel iOS & Android apps using React Native and Flutter." },
  { icon: Code2, title: "Custom Software", desc: "Bespoke desktop and back-office software tailored to your workflows." },
  { icon: Database, title: "APIs & Backend", desc: "Scalable APIs, microservices, databases and cloud infrastructure." },
  { icon: Palette, title: "UI / UX Design", desc: "Pixel-perfect, research-driven product design that users love." },
];

const stats = [
  { value: "120+", label: "Projects Shipped" },
  { value: "45+", label: "Happy Clients" },
  { value: "8+", label: "Years Experience" },
  { value: "24/7", label: "Support" },
];

const stack = ["React", "Next.js", "TanStack", "Node.js", "Python", "Go", "PostgreSQL", "Flutter", "Swift", "Kotlin", "AWS", "GCP", "Docker", "Kubernetes"];

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative px-6">
        <div className="mx-auto max-w-6xl text-center pt-10 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Engineering tomorrow's software, today
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]"
          >
            We build{" "}
            <span
              className="text-gradient inline-block"
              style={{ backgroundSize: "200% 200%" }}
            >
              software
            </span>
            <br />
            that ships.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground"
          >
            Rian Tech is a full-stack product studio crafting websites, web apps,
            mobile apps and custom software for startups and enterprises worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/plans"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-neon hover:scale-105 transition-transform"
            >
              View Plans <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-medium hover:border-primary/50 transition-colors"
            >
              Explore Our Work
            </Link>
          </motion.div>

          {/* Floating orb / visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative mt-20 mx-auto max-w-4xl"
          >
            <div className="relative aspect-[16/9] rounded-2xl glass glow-border overflow-hidden animate-float">
              <div className="absolute inset-0 bg-grid opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-6 p-8">
                  {[Cpu, Cloud, Zap, Rocket, Shield, Sparkles].map((Icon, i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                      className="h-20 w-20 rounded-2xl glass flex items-center justify-center"
                    >
                      <Icon className="h-8 w-8 text-primary" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl -z-10 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center hover:border-primary/40 transition-colors"
            >
              <div className="text-4xl font-bold text-gradient">{s.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="px-6 mt-32">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold">What we <span className="text-gradient">build</span></h2>
            <p className="mt-4 text-muted-foreground">
              From idea to launch — and beyond. We handle every layer of the stack so you can focus on growth.
            </p>
          </motion.div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative glass rounded-2xl p-6 overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-30 blur-3xl transition-opacity" />
                <div className="h-12 w-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-neon">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack marquee */}
      <section className="mt-32 overflow-hidden">
        <div className="text-center mb-8 px-6">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">Our Tech Stack</p>
        </div>
        <div className="relative">
          <div className="flex gap-4 animate-marquee w-max">
            {[...stack, ...stack].map((tech, i) => (
              <div key={i} className="px-6 py-3 rounded-full glass text-sm font-medium whitespace-nowrap">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 mt-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl relative glass glow-border rounded-3xl p-10 md:p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-primary opacity-10" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold">Ready to build something <span className="text-gradient">remarkable?</span></h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Let's turn your vision into a product your users love.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-neon hover:scale-105 transition-transform"
            >
              Start your project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
