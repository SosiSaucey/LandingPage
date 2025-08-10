import React from "react";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Clock,
  ShieldCheck,
  Star,
  CheckCircle,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Users,
  Activity,
  Utensils,
} from "lucide-react";

export default function PTLandingPage() {
  const [status, setStatus] = React.useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
  };

  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true, amount: 0.2 },
  };

  const features = [
    { icon: <Dumbbell className="h-5 w-5" />, label: "Strength built right" },
    { icon: <Activity className="h-5 w-5" />, label: "Science‑based programming" },
    { icon: <Utensils className="h-5 w-5" />, label: "Nutrition that fits life" },
    { icon: <Clock className="h-5 w-5" />, label: "Flexible scheduling" },
  ];

  const plans = [
    {
      name: "Starter",
      price: "£149/mo",
      tagline: "Get moving, stay consistent",
      popular: false,
      perks: [
        "Weekly check‑ins",
        "3x custom workouts",
        "Habit & step targets",
        "Basic nutrition guide",
        "Chat support (48h)",
      ],
    },
    {
      name: "Transformation",
      price: "£349/mo",
      tagline: "1:1 coaching, fast results",
      popular: true,
      perks: [
        "1:1 PT session weekly",
        "Fully custom programme",
        "Macros & meal templates",
        "Form feedback videos",
        "Priority chat (same‑day)",
      ],
    },
    {
      name: "Elite",
      price: "£699/mo",
      tagline: "Unlimited support & VIP access",
      popular: false,
      perks: [
        "2x PT sessions weekly",
        "Lab‑level tracking",
        "On‑call coach",
        "Grocery list & recipes",
        "Monthly DEXA (opt‑in)",
      ],
    },
  ];

  // Lightweight runtime sanity checks (acts as simple test cases in dev)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    console.assert(Array.isArray(features) && features.length === 4, "Expected 4 features");
    console.assert(Array.isArray(plans) && plans.length === 3, "Expected 3 plans");

    // extra tests
    plans.forEach((p) => {
      console.assert(!!p.name && !!p.price, `Plan missing name/price: ${JSON.stringify(p)}`);
      console.assert(Array.isArray(p.perks) && p.perks.length >= 3, `Plan should have >=3 perks: ${p.name}`);
    });

    // Verify key page sections are present after mount
    requestAnimationFrame(() => {
      const ids = ["nav", "hero", "programmes", "pricing", "results", "contact", "faq", "footer"];
      ids.forEach((id) =>
        console.assert(!!document.querySelector(`[data-testid="${id}"]`), `Missing section [data-testid=${id}]`)
      );
      const sections = document.querySelectorAll("section");
      console.assert(sections.length >= 5, `Expected at least 5 <section> elements, found ${sections.length}`);
      const wired = document.querySelector('form[action*="formsubmit.co"]');
      console.assert(!!wired, "Lead form not wired to formsubmit.co");
      const requiredNames = ["name", "email", "phone", "goal", "message"];
      requiredNames.forEach((n) =>
        console.assert(!!document.querySelector(`[name="${n}"]`), `Missing form field name=${n}`)
      );
      // Additional lightweight tests
      const formEl = document.querySelector('[data-testid="lead-form"]');
      console.assert(!!formEl, "Lead form missing data-testid");
      console.assert((formEl?.getAttribute("method") || "").toUpperCase() === "POST", "Lead form should use POST");
      console.assert(document.body.textContent?.includes("sosilagilagi@gmail.com"), "Contact email missing");
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Nav */}
      <header
        data-testid="nav"
        className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60 border-b border-white/10"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <a href="#home" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400" />
            <span className="text-lg font-semibold tracking-tight">Your PT Brand</span>
          </a>
          <nav className="hidden gap-8 md:flex">
            <a href="#programmes" className="text-sm text-slate-300 hover:text-white">
              Programmes
            </a>
            <a href="#pricing" className="text-sm text-slate-300 hover:text-white">
              Pricing
            </a>
            <a href="#results" className="text-sm text-slate-300 hover:text-white">
              Results
            </a>
            <a href="#faq" className="text-sm text-slate-300 hover:text-white">
              FAQ
            </a>
          </nav>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-slate-900 transition hover:bg-emerald-400 hover:text-slate-900"
          >
            <span className="text-sm font-semibold">Free Consultation</span>
            <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" data-testid="hero" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-10%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute right-[-10%] bottom-[-10%] h-[520px] w-[520px] rounded-full bg-cyan-400/10 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              REPS Certified • London‑based
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Personal Training that <span className="text-emerald-400">fits your life</span> and delivers results.
            </h1>
            <p className="mt-4 max-w-xl text-slate-300">
              Busy schedule? Bad knees? Not sure where to start? I design simple, sustainable training and nutrition so you feel strong, lean and confident—without living in the gym.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                >
                  {f.icon}
                  {f.label}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-2xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:brightness-110"
              >
                Book Free Consult
              </a>
              <a
                href="#programmes"
                className="rounded-2xl border border-white/15 px-5 py-3 font-semibold text-white/90 hover:border-white/30"
              >
                Explore Programmes
              </a>
            </div>
            <div className="mt-6 flex items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current text-emerald-400" />
                ))}
                <span className="ml-2">100+ 5‑star reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> London, UK & Online
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} className="relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 shadow-2xl">
              {/* Image placeholder */}
              <svg viewBox="0 0 400 500" className="h-full w-full">
                <defs>
                  <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="400" height="500" fill="#0f172a" />
                <g opacity="0.2">
                  <circle cx="80" cy="100" r="60" fill="url(#grad)" />
                  <circle cx="320" cy="420" r="80" fill="url(#grad)" />
                </g>
                <g stroke="#94a3b8" strokeWidth="2" opacity="0.5">
                  <rect x="60" y="80" width="280" height="340" rx="24" fill="none" />
                  <path d="M100 360 L170 260 L210 300 L260 220 L320 320" fill="none" />
                </g>
                <text x="50%" y="50%" textAnchor="middle" fill="#e2e8f0" fontSize="22">
                  Your photo / hero image
                </text>
              </svg>
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 text-[10px] text-slate-200/90">
                {[
                  "Fat loss",
                  "Strength",
                  "Mobility",
                  "Hypertrophy",
                  "Athleticism",
                  "Boxing pads",
                ].map((t) => (
                  <div key={t} className="rounded-xl bg-white/5 px-2 py-1 text-center">
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" data-testid="programmes" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Programmes that meet you where you are
          </h2>
          <p className="mt-3 text-slate-300">
            Choose the coaching style that fits your goals and schedule. In‑person in London or remote worldwide.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "1:1 Personal Training",
              icon: <Users className="h-5 w-5" />,
              desc: "Hands‑on coaching with perfect form, progressive overload and real accountability.",
              bullets: ["Technique mastery", "Gym confidence", "Weekly progression"],
            },
            {
              title: "Hybrid Coaching",
              icon: <Clock className="h-5 w-5" />,
              desc: "Blend in‑person sessions with app‑based programming and check‑ins for maximum flexibility.",
              bullets: ["Custom plan", "Video feedback", "Chat support"],
            },
            {
              title: "Online Only",
              icon: <Dumbbell className="h-5 w-5" />,
              desc: "Fully remote coaching with detailed plans, nutrition guidance and accountability.",
              bullets: ["Home or gym", "Meal templates", "Habit systems"],
            },
          ].map((card) => (
            <motion.div
              key={card.title}
              {...fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6"
            >
              <div className="absolute right-0 top-0 h-28 w-28 -translate-y-1/2 translate-x-1/3 rounded-full bg-emerald-400/20 blur-2xl transition group-hover:blur-3xl" />
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                  {card.icon}
                </span>
                <h3 className="text-lg font-semibold">{card.title}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-300">{card.desc}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {card.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-slate-200">
                    <CheckCircle className="h-4 w-4 text-emerald-400" /> {b}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm hover:bg-white/5"
              >
                Book a taster session <ChevronRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" data-testid="pricing" className="border-y border-white/10 bg-white/5 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Simple pricing, real value</h2>
            <p className="mt-3 text-slate-300">
              No long contracts. Pause anytime. Sessions held in London gyms or your location.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {plans.map((p) => (
              <motion.div
                key={p.name}
                {...fadeUp}
                className={`relative rounded-3xl border ${'${'} 
                  p.popular ? "border-emerald-400/40 bg-emerald-400/5" : "border-white/10 bg-white/5"
                } p-6`}
              >
                {p.popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-emerald-400/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-300">{p.tagline}</p>
                <div className="mt-4 text-3xl font-semibold">{p.price}</div>
                <ul className="mt-4 space-y-2 text-sm">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2 text-slate-200">
                      <CheckCircle className="h-4 w-4 text-emerald-400" /> {perk}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-6 inline-flex w-full items-center justify-center rounded-2xl px-4 py-3 font-semibold ${'${'}
                    p.popular
                      ? "bg-emerald-400 text-slate-950 hover:brightness-110"
                      : "border border-white/15 text-white hover:border-white/30"
                  }`}
                >
                  Start with a Free Consult
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results / Testimonials */}
      <section id="results" data-testid="results" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Client results</h2>
          <p className="mt-3 text-slate-300">
            Real people, real lives changed. Strength, energy and confidence—without the faff.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Aisha K.",
              programme: "12‑week fat loss",
              quote:
                "Dropped 7.4kg, clothes fit again and my back pain is gone. The plan slotted around school runs and late meetings.",
              metrics: [
                { label: "Weight", value: "‑7.4kg" },
                { label: "Waist", value: "‑8cm" },
                { label: "Squat", value: "+20kg" },
              ],
            },
            {
              name: "Tom B.",
              programme: "Hybrid strength + boxing",
              quote:
                "From zero pull‑ups to five clean reps. Boxing pads made cardio fun and my shoulders finally feel bulletproof.",
              metrics: [
                { label: "Pull‑ups", value: "0 → 5" },
                { label: "Deadlift", value: "+40kg" },
                { label: "Resting HR", value: "‑9 bpm" },
              ],
            },
            {
              name: "Mei L.",
              programme: "Online only — recomposition",
              quote:
                "I travel weekly for work and still leaned out. Simple meals, quick hotel workouts, steady progress.",
              metrics: [
                { label: "Weight", value: "‑3.0kg" },
                { label: "Hips", value: "‑5cm" },
                { label: "Bench", value: "+12.5kg" },
              ],
            },
          ].map((t, idx) => (
            <motion.div key={t.name} {...fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-sm font-semibold">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.programme}</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 text-emerald-400">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-200">“{t.quote}”</p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                {t.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/10 bg-white/5 p-2 text-center">
                    <div className="text-slate-400">{m.label}</div>
                    <div className="font-semibold">{m.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        data-testid="contact"
        className="border-y border-white/10 bg-gradient-to-b from-white/5 to-transparent py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Book your free consult</h2>
            <p className="mt-3 max-w-lg text-slate-300">
              Tell me about your goals and schedule. We’ll build a simple plan you can stick to. Prefer WhatsApp? Call or message below.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> +44 0000 000000
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> sosilagilagi@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> London • Home, Gym or Outdoors
              </p>
            </div>
          </motion.div>

          <motion.form
            {...fadeUp}
            action="https://formsubmit.co/sosilagilagi@gmail.com"
            method="POST"
            data-testid="lead-form"
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            {/* formsubmit.co config */}
            <input type="hidden" name="_subject" value="New PT enquiry from website" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="text-sm text-slate-300">Name</label>
                <input
                  name="name"
                  required
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 outline-none ring-emerald-400/30 focus:ring"
                  placeholder="Jane Doe"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm text-slate-300">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 outline-none ring-emerald-400/30 focus:ring"
                  placeholder="jane@email.com"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm text-slate-300">Phone</label>
                <input
                  name="phone"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 outline-none ring-emerald-400/30 focus:ring"
                  placeholder="+44"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm text-slate-300">Goal</label>
                <select
                  name="goal"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 outline-none ring-emerald-400/30 focus:ring"
                >
                  <option>Fat loss</option>
                  <option>Strength</option>
                  <option>Muscle gain</option>
                  <option>Boxing & conditioning</option>
                  <option>Mobility & rehab</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm text-slate-300">Tell me more</label>
                <textarea
                  name="message"
                  rows={4}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 outline-none ring-emerald-400/30 focus:ring"
                  placeholder="What are you aiming for and what does your week look like?"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-4 py-3 font-semibold text-slate-950 transition hover:brightness-110"
            >
              {status === "sent" ? "Thanks! I’ll be in touch" : "Request Free Consult"}
              {status !== "sent" && <ChevronRight className="h-4 w-4" />}
            </button>
            <p className="mt-3 text-center text-xs text-slate-400">No spam. No hard sell. Just a helpful chat.</p>
          </motion.form>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" data-testid="faq" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Frequently asked questions</h2>
          <p className="mt-3 text-slate-300">If you’ve got another one, just ask—happy to help.</p>
        </motion.div>
        <div className="mx-auto mt-8 max-w-3xl divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/5">
          {[
            {
              q: "Do I need a gym membership?",
              a: "No. We can train at your building gym, outdoors, or I’ll recommend a convenient London gym with day‑passes.",
            },
            {
              q: "I’ve got knee/shoulder pain—can I still train?",
              a: "Absolutely. I’ll tailor movements and progressions to your body so we build strength without aggravation.",
            },
            {
              q: "How soon will I see results?",
              a: "Most clients feel better in 2–3 weeks, see clear changes in 6–8, and big wins in 12. Consistency is king.",
            },
            {
              q: "What’s your cancellation policy?",
              a: "24‑hour notice for sessions. Monthly plans can pause anytime with a quick message.",
            },
          ].map((item) => (
            <details key={item.q} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between text-left font-medium">
                {item.q}
                <ChevronRight className="h-4 w-4 transition group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm text-slate-300">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer data-testid="footer" className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400" />
            <span className="text-sm text-slate-300">© {new Date().getFullYear()} Your PT Brand</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <a href="#pricing" className="hover:text-white">
              Pricing
            </a>
            <a href="#results" className="hover:text-white">
              Results
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
