import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, X, Sparkles, Crown, Rocket } from "lucide-react";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title: "Plans & Pricing — Rian Tech" },
      {
        name: "description",
        content:
          "Transparent pricing for websites, web applications, and mobile apps. Regular, Prime and Premium plans.",
      },
    ],
  }),
  component: PlansPage,
});

const plans = [
  {
    name: "Regular",
    icon: Rocket,
    tagline: "For startups & small businesses",
    price: "₹4,999",
    monthly: "₹1,999 / mo",
    delivery: "2–3 weeks",
    revisions: "3 rounds",
    highlight: false,
    features: [
      "simple 1-page website",
      "Atractive UI design",
      "Just PC optimized",
      "15 days warranty",
      "Contact form (Google form) integration",
      "1 month free maintenance",
      "Normal Email support",
      "Extra charges making website responsive",
    ],
  },
  {
    name: "Prime",
    icon: Sparkles,
    tagline: "Most loved by growing teams",
    price: "₹9,999",
    monthly: "₹2,999 / mo",
    delivery: "4–6 weeks",
    revisions: "Unlimited",
    highlight: true,
    features: [
      "Up to 2-5 pages website / web app",
      "Fully custom UI",
      "CMS integration (admin panel)",
      "Database & user authentication",
      "Payment gateway integration",
      "30 days warranty",
      "3 months free maintenance",
      "free Hosting assistance",
      "Proffesional email support",
    ],
  },
  {
    name: "Premium",
    icon: Crown,
    tagline: "Enterprise & scale-ups",
    price: "₹14,999",
    monthly: "₹4,999 / mo",
    delivery: "8–12 weeks",
    revisions: "Unlimited",
    highlight: false,
    features: [
      "Pages as per requirment (website or web app)",
      "Custom website",
      "Mobile app (iOS + Android) included",
      "Custom backend & APIs",
      "Real-time features & notifications",
      "AI / ML integrations on request",
      "Multi-language & multi-region",
      "6 month maintenance included",
      "45 days warranty",
      "24/7 client support on call",
      "users testimonials",
      "Customize your own website — pick every layout, colour & feature",
    ],
  },
];

const addons = [
  { name: "Logo & Brand Identity", price: "₹9,999" },
  { name: "Content Writing (per page)", price: "₹1,499" },
  { name: "Extra Mobile App Platform", price: "₹49,999" },
  { name: "Advanced SEO Package", price: "₹14,999 / mo" },
];

function PlansPage() {
  return (
    <div className="px-6">
      <section className="mx-auto max-w-6xl text-center pt-10 pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Plans built for <span className="text-gradient">every stage</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-5 text-muted-foreground max-w-2xl mx-auto"
        >
          Transparent, fixed pricing — no hidden fees. All plans include source code ownership and
          post-launch support.
        </motion.p>
      </section>

      <section className="mx-auto max-w-7xl grid lg:grid-cols-3 gap-6">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className={`relative glass rounded-3xl p-8 flex flex-col ${plan.highlight ? "glow-border shadow-violet" : ""}`}
          >
            {plan.highlight && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold bg-gradient-primary text-primary-foreground shadow-neon">
                MOST POPULAR
              </div>
            )}

            <div className="flex items-center gap-3">
              <div
                className={`h-12 w-12 rounded-xl flex items-center justify-center ${plan.highlight ? "bg-gradient-primary shadow-neon" : "glass"}`}
              >
                <plan.icon
                  className={`h-6 w-6 ${plan.highlight ? "text-primary-foreground" : "text-primary"}`}
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="text-xs text-muted-foreground">{plan.tagline}</p>
              </div>
            </div>

            <div className="mt-6 pb-6 border-b border-border/60">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gradient">{plan.price}</span>
                <span className="text-sm text-muted-foreground">one-time</span>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                + <span className="text-foreground font-medium">{plan.monthly}</span> maintenance
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="glass rounded-lg p-3">
                <div className="text-muted-foreground">Delivery</div>
                <div className="font-semibold mt-0.5">{plan.delivery}</div>
              </div>
              <div className="glass rounded-lg p-3">
                <div className="text-muted-foreground">Revisions</div>
                <div className="font-semibold mt-0.5">{plan.revisions}</div>
              </div>
            </div>

            <ul className="mt-6 space-y-3 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <span
                    className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${plan.highlight ? "bg-gradient-primary" : "bg-secondary"}`}
                  >
                    <Check className="h-3 w-3 text-primary-foreground" />
                  </span>
                  <span className="text-muted-foreground">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              className={`mt-8 inline-flex items-center justify-center px-5 py-3 rounded-xl font-medium transition-transform hover:scale-105 ${
                plan.highlight
                  ? "bg-gradient-primary text-primary-foreground shadow-neon"
                  : "glass hover:border-primary/50"
              }`}
            >
              Choose {plan.name}
            </Link>
          </motion.div>
        ))}
      </section>

      {/* Comparison table */}
      <ComparisonTable />

      {/* Maintenance includes */}
      <section className="mx-auto max-w-6xl mt-24">
        <div className="glass rounded-3xl p-8 md:p-12">
          <h2 className="text-3xl font-bold">
            What's in <span className="text-gradient">monthly maintenance?</span>
          </h2>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            {[
              { t: "Bug fixes & updates", d: "Continuous fixes and dependency updates." },
              { t: "Hosting management", d: "Server, SSL & uptime monitoring." },
              { t: "Backups", d: "Automated daily backups with 30-day retention." },
              { t: "Security patches", d: "OWASP-grade hardening & regular audits." },
              { t: "Minor design tweaks", d: "Small content & UI changes on request." },
              { t: "Performance audits", d: "Quarterly Lighthouse & speed optimisation." },
              { t: "Analytics reports", d: "Monthly traffic & conversion reports." },
              { t: "Support window", d: "Dedicated response per plan tier." },
            ].map((x) => (
              <div key={x.t}>
                <div className="font-semibold">{x.t}</div>
                <div className="mt-1 text-muted-foreground">{x.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="mx-auto max-w-6xl mt-16">
        <h2 className="text-2xl font-bold mb-6">
          Optional <span className="text-gradient">add-ons</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {addons.map((a) => (
            <div
              key={a.name}
              className="glass rounded-2xl p-5 hover:border-primary/40 transition-colors"
            >
              <div className="text-sm text-muted-foreground">{a.name}</div>
              <div className="mt-1 text-lg font-bold text-gradient">{a.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl mt-24">
        <h2 className="text-3xl font-bold text-center">
          Frequently asked <span className="text-gradient">questions</span>
        </h2>
        <div className="mt-10 space-y-3">
          {[
            {
              q: "Can I customize a plan?",
              a: "Absolutely. Every plan is a starting point — we tailor scope, timeline and pricing to your exact needs.",
            },
            {
              q: "Do I own the source code?",
              a: "Yes. You own 100% of the code, designs and assets after final payment.",
            },
            {
              q: "What if I need more than what's listed?",
              a: "We handle anything from AI integrations to enterprise SaaS. Just talk to us — we'll quote a custom plan.",
            },
            {
              q: "How does maintenance billing work?",
              a: "Billed monthly, cancel anytime after the included free period. First 1–12 months are free depending on plan.",
            },
          ].map((f, i) => (
            <motion.details
              key={f.q}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 group"
            >
              <summary className="cursor-pointer font-medium flex items-center justify-between">
                {f.q}
                <span className="text-primary group-open:rotate-45 transition-transform text-2xl leading-none">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </motion.details>
          ))}
        </div>
      </section>
    </div>
  );
}

const compareRows: {
  feature: string;
  values: [string | boolean, string | boolean, string | boolean];
}[] = [
  { feature: "Pages included", values: ["Up to 5", "Up to 15", "Unlimited"] },
  { feature: "Custom UI/UX design", values: [false, true, true] },
  { feature: "Mobile & tablet responsive", values: [true, true, true] },
  { feature: "CMS / Admin panel", values: [false, true, true] },
  { feature: "Database & authentication", values: [false, true, true] },
  { feature: "Payment gateway", values: [false, true, true] },
  { feature: "Mobile app (iOS + Android)", values: [false, false, true] },
  { feature: "Custom backend & APIs", values: [false, "Basic", "Advanced"] },
  { feature: "Cloud architecture (AWS/GCP)", values: [false, false, true] },
  { feature: "AI / ML integrations", values: [false, false, true] },
  { feature: "Multi-language support", values: [false, false, true] },
  { feature: "SEO setup", values: ["Basic", "Advanced", "Enterprise"] },
  { feature: "Revisions", values: ["3 rounds", "Unlimited", "Unlimited"] },
  { feature: "Free maintenance", values: ["1 month", "3 months", "12 months"] },
  { feature: "Dedicated PM", values: [false, false, true] },
  { feature: "Support", values: ["Email", "Priority chat", "24/7 SLA"] },
  { feature: "Customize your own website", values: [false, false, true] },
  { feature: "One-time price", values: ["₹29,999", "₹79,999", "₹1,99,999+"] },
  { feature: "Monthly maintenance", values: ["₹1,999", "₹4,999", "₹9,999"] },
];

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check className="h-5 w-5 text-primary mx-auto" />;
  if (v === false) return <X className="h-5 w-5 text-muted-foreground/40 mx-auto" />;
  return <span className="text-sm">{v}</span>;
}

function ComparisonTable() {
  const headers = ["Regular", "Prime", "Premium"];
  return (
    <section className="mx-auto max-w-6xl mt-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-center"
      >
        Compare <span className="text-gradient">all features</span>
      </motion.h2>
      <p className="text-center text-muted-foreground mt-3 text-sm">
        Side-by-side breakdown of every plan
      </p>

      {/* Desktop / tablet table */}
      <div className="hidden md:block mt-10 glass rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 bg-secondary/30">
                <th className="text-left p-4 font-semibold w-[40%]">Feature</th>
                {headers.map((h, i) => (
                  <th
                    key={h}
                    className={`p-4 font-semibold text-center ${i === 1 ? "text-gradient" : ""}`}
                  >
                    {h}
                    {i === 1 && (
                      <div className="text-[10px] font-normal text-muted-foreground">
                        Most popular
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row, idx) => (
                <tr
                  key={row.feature}
                  className={`border-b border-border/30 ${idx % 2 ? "bg-secondary/10" : ""} hover:bg-primary/5 transition-colors`}
                >
                  <td className="p-4 text-muted-foreground">{row.feature}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className={`p-4 text-center ${i === 1 ? "bg-primary/5" : ""}`}>
                      <Cell v={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden mt-8 space-y-4">
        {headers.map((h, colIdx) => (
          <details
            key={h}
            className={`glass rounded-2xl overflow-hidden ${colIdx === 1 ? "glow-border" : ""}`}
            open={colIdx === 1}
          >
            <summary className="cursor-pointer p-5 flex items-center justify-between font-semibold">
              <span className={colIdx === 1 ? "text-gradient" : ""}>{h}</span>
              <span className="text-primary text-xl leading-none">+</span>
            </summary>
            <div className="px-5 pb-5 space-y-2.5">
              {compareRows.map((row) => (
                <div
                  key={row.feature}
                  className="flex items-center justify-between gap-3 text-sm border-b border-border/30 pb-2 last:border-0"
                >
                  <span className="text-muted-foreground">{row.feature}</span>
                  <span className="font-medium text-right">
                    {row.values[colIdx] === true ? (
                      <Check className="h-4 w-4 text-primary inline" />
                    ) : row.values[colIdx] === false ? (
                      <X className="h-4 w-4 text-muted-foreground/40 inline" />
                    ) : (
                      row.values[colIdx]
                    )}
                  </span>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
