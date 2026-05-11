/* eslint-disable prettier/prettier */
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  CheckCircle2,
  Loader2,
  AlertCircle,
  MessageCircle,
  Inbox,
  Copy,
  Check,
} from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Rian Tech" },
      {
        name: "description",
        content:
          "Get in touch with Rian Tech. Tell us about your project and we'll respond within 24 hours.",
      },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(120).optional(),
  projectType: z.string(),
  budget: z.string().min(1, "Please pick a budget range"),
  message: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(2000),
});

type FormData = z.infer<typeof schema>;
type Status = "idle" | "submitting" | "success" | "error";

const projectTypes = ["Website", "Web Application", "Mobile App", "Custom Software", "Other"];
const budgets = ["< ₹50k", "₹50k – ₹2L", "₹2L – ₹10L", "₹10L+"];

const FORM_ENDPOINT = "https://formsubmit.co/ajax/harshvardhan1767@gmail.com";
const WHATSAPP_NUMBER = "917722035900"; // update with your real WhatsApp number (no + or spaces)
const REDIRECT_SECONDS = 6;

const empty: FormData = {
  name: "",
  email: "",
  company: "",
  projectType: "Website",
  budget: "",
  message: "",
};

function buildWhatsAppUrl(f: FormData) {
  const lines = [
    "Hi Rian Tech 👋, I'd like to discuss a project.",
    "",
    f.name && `*Name:* ${f.name}`,
    f.email && `*Email:* ${f.email}`,
    f.company && `*Company:* ${f.company}`,
    `*Project type:* ${f.projectType}`,
    f.budget && `*Budget:* ${f.budget}`,
    f.message && `*Details:* ${f.message}`,
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
}

function ContactPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [form, setForm] = useState<FormData>(empty);
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState(REDIRECT_SECONDS);

  const validateField = (k: keyof FormData, v: string) => {
    const partial = { ...form, [k]: v };
    const result = schema.safeParse(partial);
    if (result.success) {
      setErrors((e) => ({ ...e, [k]: undefined }));
      return;
    }
    const issue = result.error.issues.find((i) => i.path[0] === k);
    setErrors((e) => ({ ...e, [k]: issue?.message }));
  };

  const update = <K extends keyof FormData>(k: K, v: FormData[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (touched[k]) validateField(k, v as string);
  };

  const onBlur = (k: keyof FormData) => {
    setTouched((t) => ({ ...t, [k]: true }));
    validateField(k, (form[k] as string) || "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof FormData, string>> = {};
      result.error.issues.forEach((i) => {
        const k = i.path[0] as keyof FormData;
        fieldErrors[k] = i.message;
      });
      setErrors(fieldErrors);
      setTouched({
        name: true,
        email: true,
        company: true,
        projectType: true,
        budget: true,
        message: true,
      });
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New Rian Tech enquiry from ${result.data.name}`,
          _template: "table",
          _captcha: "false",
          ...result.data,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || (json && json.success === "false")) throw new Error("Network error");
      setStatus("success");
      toast.success("Enquiry sent!", {
        description: "We'll reply within 24 hours. Check your inbox for our confirmation.",
        action: {
          label: "Copy summary",
          onClick: () => copySummary(result.data),
        },
        duration: 8000,
      });
    } catch {
      setStatus("error");
      toast.error("Couldn't send your message", {
        description: "Please try WhatsApp or email instead.",
      });
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const buildSummary = (f: FormData) =>
    [
      "Rian Tech — Enquiry Summary",
      "─────────────────────────────",
      `Name:         ${f.name}`,
      `Email:        ${f.email}`,
      f.company ? `Company:      ${f.company}` : null,
      `Project type: ${f.projectType}`,
      `Budget:       ${f.budget}`,
      "",
      "Details:",
      f.message,
      "",
      `Submitted:    ${new Date().toLocaleString()}`,
    ]
      .filter(Boolean)
      .join("\n");

  const copySummary = async (f: FormData = form) => {
    const text = buildSummary(f);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Summary copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Couldn't copy — please select and copy manually.");
    }
  };

  // Success → countdown then redirect home
  useEffect(() => {
    if (status !== "success") return;
    setCountdown(REDIRECT_SECONDS);
    const t = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(t);
          navigate({ to: "/" });
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [status, navigate]);

  const waUrl = buildWhatsAppUrl(form);

  return (
    <div className="px-6">
      <section className="mx-auto max-w-6xl text-center pt-10 pb-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Let's <span className="text-gradient">build</span> together
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-5 text-muted-foreground max-w-xl mx-auto"
        >
          Tell us about your project — we'll get back within 24 hours with a custom proposal.
        </motion.p>
      </section>

      <section className="mx-auto max-w-6xl grid lg:grid-cols-5 gap-6 pb-16">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-4"
        >
          {[
            { icon: Mail, title: "Email", value: "harshvardhan1767@gmail.com" },
            { icon: Phone, title: "Phone", value: "+91 7722035900" },
            { icon: MapPin, title: "Location", value: "Remote · Worldwide" },
            { icon: MessageSquare, title: "Response time", value: "Within 24 hours" },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ x: 4 }}
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition-colors"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-primary flex items-center justify-center shadow-neon">
                <c.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">{c.title}</div>
                <div className="font-semibold truncate">{c.value}</div>
              </div>
            </motion.div>
          ))}

          {/* WhatsApp quick chat */}
          <motion.a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative block rounded-2xl p-5 overflow-hidden border border-[oklch(0.78_0.16_150/0.4)] bg-[oklch(0.5_0.18_150/0.15)] hover:bg-[oklch(0.5_0.18_150/0.25)] transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-xl bg-[oklch(0.65_0.22_150)] flex items-center justify-center shadow-[0_0_24px_oklch(0.65_0.22_150/0.5)]">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">Prefer instant chat?</div>
                <div className="font-semibold">Message us on WhatsApp →</div>
              </div>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              Opens with your enquiry details prefilled.
            </div>
          </motion.a>

          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold mb-2">Working hours</h3>
            <div className="text-sm text-muted-foreground space-y-1">
              <div className="flex justify-between">
                <span>Mon — Fri</span>
                <span>9:00 — 19:00 IST</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 — 14:00 IST</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>Emergency only</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form / Success */}
        <div className="lg:col-span-3 relative">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="glass glow-border rounded-3xl p-8 md:p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14 }}
                  className="mx-auto h-16 w-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-neon"
                >
                  <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
                </motion.div>
                <h2 className="mt-5 text-2xl font-bold">Message received 🎉</h2>
                <p className="mt-2 text-muted-foreground text-sm max-w-md mx-auto">
                  Thanks — your enquiry has been delivered. We'll reply within 24 hours.
                </p>

                <div className="mt-6 mx-auto max-w-md text-left rounded-2xl border border-primary/30 bg-primary/5 p-5">
                  <div className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
                      <Inbox className="h-4 w-4 text-primary" />
                    </div>
                    <div className="text-sm">
                      <div className="font-semibold">First time submitting? Check your inbox.</div>
                      <p className="mt-1 text-muted-foreground">
                        FormSubmit may send a one-time{" "}
                        <span className="text-foreground font-medium">activation email</span> to
                        confirm delivery. Click the link inside so future enquiries land instantly.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Enquiry summary with copy */}
                <div className="mt-4 mx-auto max-w-md text-left rounded-2xl glass p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold">Enquiry summary</div>
                    <button
                      onClick={() => copySummary()}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-gradient-primary text-primary-foreground shadow-neon hover:scale-105 transition-transform"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-3 text-[11px] leading-relaxed text-muted-foreground whitespace-pre-wrap font-mono max-h-48 overflow-auto">
                    {buildSummary(form)}
                  </pre>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[oklch(0.65_0.22_150/0.5)] bg-[oklch(0.5_0.18_150/0.15)] hover:bg-[oklch(0.5_0.18_150/0.25)] text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setForm(empty);
                      setErrors({});
                      setTouched({});
                    }}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-xl glass hover:border-primary/50 text-sm font-medium"
                  >
                    Send another
                  </button>
                </div>

                <p className="mt-6 text-xs text-muted-foreground">
                  Redirecting to home in{" "}
                  <span className="text-primary font-semibold">{countdown}s</span>…
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="glass glow-border rounded-3xl p-8 space-y-5 relative"
              >
                {status === "submitting" && (
                  <div className="absolute inset-0 z-10 rounded-3xl bg-background/40 backdrop-blur-sm flex items-center justify-center">
                    <div className="flex items-center gap-2 text-sm">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" /> Sending your
                      message…
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field
                    label="Your name"
                    value={form.name}
                    onChange={(v) => update("name", v)}
                    onBlur={() => onBlur("name")}
                    placeholder="Jane Doe"
                    error={errors.name}
                  />
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => update("email", v)}
                    onBlur={() => onBlur("email")}
                    placeholder="jane@company.com"
                    error={errors.email}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field
                    label="Company"
                    value={form.company || ""}
                    onChange={(v) => update("company", v)}
                    onBlur={() => onBlur("company")}
                    placeholder="Acme Inc."
                    error={errors.company}
                    optional
                  />
                  <div>
                    <label className="text-sm font-medium">Project type</label>
                    <select
                      value={form.projectType}
                      onChange={(e) => update("projectType", e.target.value)}
                      className="mt-1.5 w-full px-4 py-3 rounded-xl bg-input border border-border focus:border-primary focus:outline-none transition-colors"
                    >
                      {projectTypes.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Budget range</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {budgets.map((b) => {
                      const isOn = form.budget === b;
                      return (
                        <button
                          type="button"
                          key={b}
                          onClick={() => {
                            update("budget", b);
                            setTouched((t) => ({ ...t, budget: true }));
                          }}
                          className={`px-4 py-2 rounded-full text-sm transition-all ${isOn ? "bg-gradient-primary text-primary-foreground shadow-neon scale-105" : "glass hover:border-primary/60 hover:text-primary"}`}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                  {errors.budget && <ErrorText msg={errors.budget} />}
                </div>

                <div>
                  <label className="text-sm font-medium flex items-center justify-between">
                    <span>Tell us about your project</span>
                    <span className="text-xs text-muted-foreground">
                      {form.message.length}/2000
                    </span>
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    onBlur={() => onBlur("message")}
                    placeholder="Goals, timelines, key features…"
                    className={`mt-1.5 w-full px-4 py-3 rounded-xl bg-input border focus:outline-none transition-colors resize-none ${errors.message ? "border-destructive" : "border-border focus:border-primary"}`}
                  />
                  {errors.message && <ErrorText msg={errors.message} />}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-primary text-primary-foreground font-medium shadow-neon hover:scale-[1.02] transition-transform disabled:opacity-70 disabled:hover:scale-100"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[oklch(0.65_0.22_150/0.5)] bg-[oklch(0.5_0.18_150/0.15)] hover:bg-[oklch(0.5_0.18_150/0.25)] text-sm font-medium transition-colors"
                    title="Open WhatsApp with your enquiry prefilled"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>

                <AnimatePresence>
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-wrap items-center gap-2 text-sm text-destructive"
                    >
                      <AlertCircle className="h-4 w-4" /> Something went wrong.
                      <a
                        href={`mailto:harshvardhan1767@gmail.com?subject=Rian Tech enquiry&body=${encodeURIComponent(form.message)}`}
                        className="underline text-primary"
                      >
                        Email us directly
                      </a>
                      <span className="text-muted-foreground">or</span>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-primary"
                      >
                        try WhatsApp
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Floating WhatsApp button */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-[oklch(0.65_0.22_150)] flex items-center justify-center shadow-[0_0_30px_oklch(0.65_0.22_150/0.6)] hover:shadow-[0_0_40px_oklch(0.65_0.22_150/0.8)] transition-shadow"
      >
        <MessageCircle className="h-6 w-6 text-white" />
        <span className="absolute inset-0 rounded-full animate-ping bg-[oklch(0.65_0.22_150/0.4)]" />
      </motion.a>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  onBlur,
  type = "text",
  placeholder,
  error,
  optional,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  type?: string;
  placeholder?: string;
  error?: string;
  optional?: boolean;
}) {
  return (
    <div>
      <label className="text-sm font-medium">
        {label} {optional && <span className="text-muted-foreground text-xs">(optional)</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`mt-1.5 w-full px-4 py-3 rounded-xl bg-input border focus:outline-none transition-colors ${error ? "border-destructive" : "border-border focus:border-primary"}`}
      />
      {error && <ErrorText msg={error} />}
    </div>
  );
}

function ErrorText({ msg }: { msg: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-1.5 text-xs text-destructive flex items-center gap-1"
    >
      <AlertCircle className="h-3 w-3" /> {msg}
    </motion.p>
  );
}
