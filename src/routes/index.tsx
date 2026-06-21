import { createFileRoute } from "@tanstack/react-router";
import {
  FileSignature, Clock4, Users2, AlertTriangle, CalendarClock, ShieldAlert,
  MessageSquare, FileText, ScanSearch, Wallet, ClipboardCheck, FolderLock,
  Wallet2, Zap, ShieldCheck, ClipboardList, FolderArchive, UserCheck,
  Rocket, Laptop2, Megaphone, Factory, Store, Stethoscope, ShoppingCart,
  GraduationCap, Building2, Home as HomeIcon,
  CheckCircle2, Sparkles, Phone, MessageCircle, ArrowRight,
} from "lucide-react";
import heroImg from "@/assets/hero-legal-team.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyCta } from "@/components/site/StickyCta";
import { ContactForm } from "@/components/site/ContactForm";
import { FaqItem } from "@/components/site/FaqItem";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "My Legal Team | Outsourced Legal Department for Businesses in India" },
      { name: "description", content: "Subscription legal support for businesses in Chennai and across India. Contracts, compliance, legal advice and business protection." },
      { property: "og:title", content: "My Legal Team | Outsourced Legal Department for Businesses in India" },
      { property: "og:description", content: "Subscription legal support for businesses in Chennai and across India. Contracts, compliance, legal advice and business protection." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const problems = [
  { icon: FileSignature, title: "Signing agreements without legal review", text: "Hidden risks and unfair clauses get locked in before anyone notices." },
  { icon: Clock4, title: "Customers delaying payments", text: "No structured follow-up, no legal pressure, no recovery plan." },
  { icon: Users2, title: "Employee disputes, data misuse or sudden exits", text: "No policies in place to protect your business or your IP." },
  { icon: AlertTriangle, title: "Legal notices creating panic", text: "Reactive responses cost time, money and credibility." },
  { icon: CalendarClock, title: "Missing licences, renewals and compliance deadlines", text: "Penalties stack up while you focus on running the business." },
  { icon: ShieldAlert, title: "Calling a lawyer only after the damage is done", text: "Crisis-mode legal help is always the most expensive kind." },
];

const benefits = [
  { icon: Wallet2, title: "Predictable monthly legal cost", text: "No surprise bills. Plan your legal spend like any other operating expense." },
  { icon: Zap, title: "Quick access to legal guidance", text: "WhatsApp, email and calls — get answers when decisions can't wait." },
  { icon: ShieldCheck, title: "Prevent problems before they cost you", text: "Review, advise and document — before disputes start." },
  { icon: FileText, title: "Review important agreements before signing", text: "Catch payment, exit and liability risks early." },
  { icon: ClipboardList, title: "Keep documents and deadlines organised", text: "Renewals, contracts and obligations tracked in one place." },
  { icon: UserCheck, title: "A legal team without hiring full-time staff", text: "Senior legal support, on subscription. No payroll, no overheads." },
];

const services = [
  { icon: MessageSquare, title: "Legal Advice & Quick Support", text: "WhatsApp, email and scheduled calls for everyday business legal questions." },
  { icon: FileText, title: "Contracts & Legal Documents", text: "Drafting and review of client agreements, vendor contracts, NDAs, employee letters, partnership agreements, payment terms and policies." },
  { icon: ScanSearch, title: "Contract Review Before You Sign", text: "Understand risks, payment terms, penalties, exit clauses and obligations before you sign." },
  { icon: Wallet, title: "Payment & Dispute Support", text: "Payment reminder drafts, legal notices, recovery guidance and initial dispute support." },
  { icon: ClipboardCheck, title: "Compliance & Renewal Tracking", text: "Legal checklist, document tracking and reminders for important renewals." },
  { icon: FolderLock, title: "Legal Document Vault", text: "A secure place to organise agreements, notices, licences and legal records." },
];

const plans = [
  {
    name: "Legal Starter",
    price: "₹9,999",
    audience: "For small businesses and startups",
    features: [
      "2 legal consultations per month",
      "2 document drafts or reviews",
      "WhatsApp and email support",
      "Basic compliance reminders",
    ],
  },
  {
    name: "Legal Growth",
    price: "₹20,000",
    audience: "For growing SMEs",
    featured: true,
    features: [
      "4 consultations per month",
      "5 document drafts or reviews",
      "Priority support",
      "Contract tracker",
      "Monthly legal review",
    ],
  },
  {
    name: "Legal Partner",
    price: "₹45,000",
    audience: "For established businesses",
    features: [
      "Dedicated legal point of contact",
      "Up to 10 documents or reviews",
      "Weekly legal support",
      "Quarterly legal health review",
      "Priority response",
    ],
  },
];

const audiences = [
  { icon: Rocket, label: "Startups" },
  { icon: Laptop2, label: "IT Companies" },
  { icon: Megaphone, label: "Agencies" },
  { icon: Factory, label: "Manufacturers" },
  { icon: Store, label: "Traders" },
  { icon: Stethoscope, label: "Clinics" },
  { icon: ShoppingCart, label: "E-commerce" },
  { icon: GraduationCap, label: "Training Institutes" },
  { icon: Building2, label: "SMEs" },
  { icon: HomeIcon, label: "Family Businesses" },
];

const faqs = [
  { q: "Is this a full-time legal team?", a: "No. My Legal Team works as your outsourced legal department on a monthly subscription. You get reliable, ongoing access to legal support without the cost or overhead of hiring a full-time in-house lawyer." },
  { q: "What type of legal work is included?", a: "Day-to-day business legal support: legal advice, drafting and review of contracts and policies, payment and dispute support, compliance and renewal tracking, and organising your legal documents — all within the scope of your plan." },
  { q: "Are court cases included in the monthly plan?", a: "No. Court cases, litigation, registrations, trademark filings, government representation and complex specialised legal work are available as add-on services on transparent terms." },
  { q: "How quickly will I receive a response?", a: "Standard plans receive responses within agreed business hours. Growth and Partner plans get priority response, and Legal Partner clients receive a dedicated legal point of contact." },
  { q: "Can I upgrade my plan later?", a: "Yes. You can upgrade your plan at any time as your business grows or your legal needs increase. We will help you choose the right plan during your free consultation." },
  { q: "Is this service available outside Chennai?", a: "Yes. We are based in Chennai and serve businesses across India. Most legal support is delivered remotely — over WhatsApp, email, video calls and our secure document vault." },
];

function HomePage() {
  return (
    <div id="home" className="min-h-screen bg-background">
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--gold-soft)]/40 via-background to-background" />
        <div aria-hidden className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-[var(--gold)]/20 blur-3xl" />
        <div aria-hidden className="absolute top-40 -left-32 -z-10 h-[24rem] w-[24rem] rounded-full bg-[var(--navy)]/10 blur-3xl" />

        <div className="container-x pt-12 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <span className="eyebrow">Subscription Legal Support · India</span>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[var(--navy-deep)]">
              Have Your Own <span className="relative inline-block">
                <span className="relative z-10">Legal Team</span>
                <span aria-hidden className="absolute inset-x-0 bottom-1 h-3 bg-[var(--gold)]/45 -z-0 rounded-sm" />
              </span> for Your Business.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Get ongoing legal support for contracts, compliance, payments, employees and business decisions — without hiring a full-time legal team.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy-deep)] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[var(--navy)] transition-colors shadow-elegant">
                Book a Free Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#plans" className="inline-flex items-center gap-2 rounded-full bg-white border border-border text-[var(--navy-deep)] px-6 py-3.5 text-sm font-semibold hover:border-[var(--gold)] transition-colors">
                View Plans
              </a>
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.18em] text-muted-foreground font-medium">
              <span className="text-[var(--navy-deep)] font-semibold">Powered by ABI Law Firm</span> · Chennai · Serving Businesses Across India
            </p>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-border">
              <img
                src={heroImg}
                alt="Business team reviewing a contract with their legal advisor"
                width={1600}
                height={1100}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--navy-deep)]/30 via-transparent to-transparent" />
            </div>

            <div className="hidden md:block absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-elegant border border-border p-4 w-64">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--gold-soft)] text-[var(--navy-deep)]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Monthly plans from</p>
                  <p className="font-display text-lg text-[var(--navy-deep)]">₹9,999</p>
                </div>
              </div>
            </div>

            <div className="hidden md:flex absolute -top-5 -right-4 items-center gap-2 bg-[var(--navy-deep)] text-white rounded-full px-4 py-2 shadow-elegant">
              <Sparkles className="h-4 w-4 text-[var(--gold)]" />
              <span className="text-xs font-semibold tracking-wide">Powered by ABI Law Firm</span>
            </div>
          </div>
        </div>

        {/* Client logos placeholder */}
        <div className="container-x pb-10">
          <p className="text-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Trusted by growing businesses · client logos coming soon</p>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 opacity-60">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="h-12 rounded-lg border border-dashed border-border grid place-items-center text-xs text-muted-foreground">Client Logo</div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="section-pad bg-[var(--muted)]/40">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">The reality</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Legal problems usually start before you notice them.</h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {problems.map((p) => (
              <div key={p.title} className="group rounded-2xl bg-white border border-border p-6 hover:border-[var(--gold)] hover:shadow-soft transition-all">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--gold-soft)] text-[var(--navy-deep)] group-hover:bg-[var(--navy-deep)] group-hover:text-[var(--gold)] transition-colors">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[var(--navy-deep)] text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="font-display text-2xl md:text-3xl max-w-2xl text-white">
              A legal problem can cost more than a monthly legal plan.
            </p>
            <a href="#plans" className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--gold)] text-[var(--navy-deep)] px-6 py-3 text-sm font-semibold hover:brightness-105 transition">
              See plans <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section-pad">
        <div className="container-x grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 self-start">
            <span className="eyebrow">Why My Legal Team</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Why every growing business needs a legal team.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Your business already has accounts support and tax support. Now give your business ongoing legal support — built around how you actually operate.
            </p>
            <a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--navy-deep)] text-white px-6 py-3 text-sm font-semibold hover:bg-[var(--navy)] transition">
              Talk to Our Legal Team <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl border border-border p-6 bg-white hover:shadow-soft transition">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--navy-deep)] text-[var(--gold)]">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad bg-[var(--muted)]/40">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Services</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">What your legal team does for you.</h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl bg-white border border-border p-7 overflow-hidden hover:-translate-y-1 hover:shadow-elegant transition-all duration-300">
                <span className="absolute top-5 right-6 font-display text-5xl text-[var(--gold-soft)]">0{i + 1}</span>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--gold-soft)] text-[var(--navy-deep)]">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section-pad">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Simple legal support in 3 steps.</h2>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6 relative">
            <div aria-hidden className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px border-t border-dashed border-[var(--gold)]/60" />
            {[
              { n: "01", t: "Choose Your Plan", d: "Select a monthly legal support plan suitable for your business size and needs." },
              { n: "02", t: "Onboard Your Business", d: "Share your business details, current documents and legal requirements with our team." },
              { n: "03", t: "Get Ongoing Legal Support", d: "Raise requests, review documents and get guidance whenever your business needs it." },
            ].map((s) => (
              <div key={s.n} className="relative rounded-2xl bg-white border border-border p-7 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--navy-deep)] text-[var(--gold)] font-display text-xl font-semibold shadow-elegant">
                  {s.n}
                </div>
                <h3 className="mt-6 text-xl">{s.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="section-pad bg-[var(--muted)]/40">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Plans</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Choose your legal support plan.</h2>
            <p className="mt-4 text-muted-foreground">Transparent monthly pricing. Upgrade anytime as your business grows.</p>
          </div>

          <div className="mt-12 grid lg:grid-cols-3 gap-6">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-2xl p-8 border transition-all ${
                  p.featured
                    ? "bg-[var(--navy-deep)] text-white border-[var(--gold)] shadow-elegant lg:-translate-y-3"
                    : "bg-white border-border hover:border-[var(--gold)] hover:shadow-soft"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--gold)] text-[var(--navy-deep)] text-[10px] uppercase tracking-[0.18em] font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className={`text-2xl ${p.featured ? "text-white" : ""}`}>{p.name}</h3>
                <p className={`mt-2 text-sm ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>{p.audience}</p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className={`font-display text-4xl ${p.featured ? "text-white" : "text-[var(--navy-deep)]"}`}>{p.price}</span>
                  <span className={`text-sm ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>/ month</span>
                </div>

                <div className={`my-7 h-px ${p.featured ? "bg-white/15" : "bg-border"}`} />

                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className={`h-5 w-5 shrink-0 ${p.featured ? "text-[var(--gold)]" : "text-[var(--navy)]"}`} />
                      <span className={p.featured ? "text-white/90" : "text-foreground/80"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                    p.featured
                      ? "bg-[var(--gold)] text-[var(--navy-deep)] hover:brightness-105"
                      : "bg-[var(--navy-deep)] text-white hover:bg-[var(--navy)]"
                  }`}
                >
                  Get Started <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-white border border-border p-6 md:p-7 text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-[var(--navy-deep)]">Note: </span>
            Court cases, litigation, registrations, trademark filing, government representation and complex legal work are available as add-on services.
          </div>

          <div className="mt-8 text-center">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy-deep)] text-white px-7 py-3.5 text-sm font-semibold hover:bg-[var(--navy)] transition shadow-elegant">
              Talk to Our Legal Team <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <section id="who-its-for" className="section-pad">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Who it is for</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Built for businesses that want to grow safely.</h2>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {audiences.map((a) => (
              <div key={a.label} className="group rounded-2xl border border-border bg-white p-6 text-center hover:border-[var(--gold)] hover:shadow-soft transition-all">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-[var(--gold-soft)] text-[var(--navy-deep)] group-hover:bg-[var(--navy-deep)] group-hover:text-[var(--gold)] transition-colors">
                  <a.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-semibold text-[var(--navy-deep)]">{a.label}</p>
              </div>
            ))}
          </div>

          {/* Testimonials placeholder */}
          <div className="mt-16 rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold">Testimonials & case studies</p>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Real client stories from businesses across India will appear here as we publish them.
            </p>
          </div>
        </div>
      </section>

      {/* TRUST / PROMISE */}
      <section className="relative overflow-hidden bg-[var(--navy-deep)] text-white">
        <div aria-hidden className="absolute inset-0 opacity-25" style={{
          background: "radial-gradient(60% 50% at 80% 20%, var(--gold) 0%, transparent 60%)",
        }} />
        <div aria-hidden className="absolute inset-0 opacity-15" style={{
          background: "radial-gradient(50% 50% at 10% 90%, var(--gold) 0%, transparent 60%)",
        }} />
        <div className="container-x relative section-pad text-center">
          <span className="eyebrow text-[var(--gold)]" style={{ color: "var(--gold)" }}>The promise</span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl text-white max-w-3xl mx-auto">
            Do not wait for a legal problem to hire a lawyer.
          </h2>
          <p className="mt-5 text-white/75 max-w-xl mx-auto">
            Have your own legal team ready before the problem starts.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] text-[var(--navy-deep)] px-7 py-4 text-sm font-semibold hover:brightness-105 transition shadow-elegant"
          >
            Book Your Free Business Legal Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="section-pad">
        <div className="container-x grid lg:grid-cols-[1fr_2fr] gap-12">
          <div>
            <span className="eyebrow">FAQs</span>
            <h2 className="mt-4 text-3xl sm:text-4xl">Questions, answered.</h2>
            <p className="mt-4 text-muted-foreground">
              Still unsure? Reach out and we'll guide you on what fits your business.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-border p-2 md:p-6">
            {faqs.map((f) => <FaqItem key={f.q} {...f} />)}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad bg-[var(--muted)]/40">
        <div className="container-x grid lg:grid-cols-[1fr_1.1fr] gap-12">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Talk to your legal team.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
              Tell us about your business. We'll set up a free consultation to understand your legal needs and recommend the right plan.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://wa.me/910000000000" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 text-sm font-semibold hover:brightness-95 transition">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a href="tel:+910000000000"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-border text-[var(--navy-deep)] px-5 py-3 text-sm font-semibold hover:border-[var(--gold)] transition">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>

            <div className="mt-10 rounded-2xl bg-[var(--navy-deep)] text-white p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)] font-semibold">Powered by ABI Law Firm</p>
              <p className="mt-2 font-display text-xl">Chennai · Serving Businesses Across India</p>
              <p className="mt-2 text-sm text-white/70">Most legal support delivered remotely via secure channels.</p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <Footer />
      <StickyCta />
      {/* Bottom spacer so mobile sticky CTA doesn't overlap footer */}
      <div className="md:hidden h-20" aria-hidden />
    </div>
  );
}
