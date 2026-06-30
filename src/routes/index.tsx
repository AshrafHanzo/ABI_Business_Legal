import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight, Phone, MessageCircle, Sparkles, ShieldCheck,
  Rocket, Laptop2, Megaphone, Factory, Store, Stethoscope,
  ShoppingCart, GraduationCap, Building2, Home as HomeIcon,
  Hotel, Heart,
  BookOpen, FileQuestion, Newspaper,
} from "lucide-react";
import heroImg from "@/assets/hero-legal-team.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyCta } from "@/components/site/StickyCta";
import { ContactForm } from "@/components/site/ContactForm";
import { FaqItem } from "@/components/site/FaqItem";
import { ServiceSection } from "@/components/site/ServiceSection";
import { services, useCases, faqs } from "@/data/siteData";

export const Route = createFileRoute("/")(
  {
    head: () => ({
      meta: [
        { title: "ABI Business Legal | Commercial Legal Services for Businesses in India" },
        { name: "description", content: "Full-spectrum commercial legal services for businesses in Chennai and across India. Contracts, compliance, disputes, IP, employment law and business advisory." },
        { property: "og:title", content: "ABI Business Legal | Commercial Legal Services for Businesses in India" },
        { property: "og:description", content: "Full-spectrum commercial legal services for businesses in Chennai and across India." },
        { property: "og:url", content: "/" },
      ],
      links: [{ rel: "canonical", href: "/" }],
    }),
    component: HomePage,
  },
);

const audienceIcons = [
  { icon: Rocket, label: "Startups" },
  { icon: Laptop2, label: "IT & Software" },
  { icon: Megaphone, label: "Digital Agencies" },
  { icon: Factory, label: "Manufacturers" },
  { icon: Store, label: "Traders" },
  { icon: Stethoscope, label: "Healthcare" },
  { icon: ShoppingCart, label: "E-commerce" },
  { icon: GraduationCap, label: "Training" },
  { icon: Building2, label: "SMEs" },
  { icon: HomeIcon, label: "Family Business" },
  { icon: Hotel, label: "Hospitality" },
  { icon: Heart, label: "Real Estate" },
];

function HomePage() {
  return (
    <div id="home" className="min-h-screen bg-background">
      <Header />

      {/* ───── HERO ───── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--gold-soft)]/40 via-background to-background" />
        <div aria-hidden className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-[var(--gold)]/20 blur-3xl" />
        <div aria-hidden className="absolute top-40 -left-32 -z-10 h-[24rem] w-[24rem] rounded-full bg-[var(--navy)]/10 blur-3xl" />

        <div className="container-x pt-12 pb-20 md:pt-20 md:pb-28 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="max-w-2xl">
            <span className="eyebrow">Commercial Legal Services · India</span>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[var(--navy-deep)]">
              Empowering Business Through{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Protection, Compliance</span>
                <span aria-hidden className="absolute inset-x-0 bottom-1 h-3 bg-[var(--gold)]/45 -z-0 rounded-sm" />
              </span>{" "}
              and Strategy.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Full-spectrum commercial legal services — contracts, compliance, disputes, employment, IP and business advisory — for growing businesses across India.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy-deep)] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[var(--navy)] transition-colors shadow-elegant">
                Book a Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#services" className="inline-flex items-center gap-2 rounded-full bg-white border border-border text-[var(--navy-deep)] px-6 py-3.5 text-sm font-semibold hover:border-[var(--gold)] transition-colors">
                Explore Services
              </a>
            </div>

            <p className="mt-8 text-xs uppercase tracking-[0.18em] text-muted-foreground font-medium">
              <span className="text-[var(--navy-deep)] font-semibold">ABI Business Legal</span> · Chennai · Serving Businesses Across India
            </p>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant border border-border">
              <img src={heroImg} alt="Business team reviewing a contract with their legal advisor" width={1600} height={1100} className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--navy-deep)]/30 via-transparent to-transparent" />
            </div>
            <div className="hidden md:block absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-elegant border border-border p-4 w-64">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--gold-soft)] text-[var(--navy-deep)]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Trusted Legal Partner</p>
                  <p className="font-display text-lg text-[var(--navy-deep)]">For Your Business</p>
                </div>
              </div>
            </div>
            <div className="hidden md:flex absolute -top-5 -right-4 items-center gap-2 bg-[var(--navy-deep)] text-white rounded-full px-4 py-2 shadow-elegant">
              <Sparkles className="h-4 w-4 text-[var(--gold)]" />
              <span className="text-xs font-semibold tracking-wide">ABI Business Legal</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───── ABOUT ABI ───── */}
      <section id="about" className="section-pad bg-[var(--muted)]/40">
        <div className="container-x grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
          <div>
            <span className="eyebrow">About ABI Business Legal</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Commercial legal services built for business.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              ABI Business Legal is a Chennai-based commercial law practice serving businesses across India. We provide structured, ongoing legal support so that business owners can focus on growth while we handle the legal side.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From contracts and compliance to disputes and IP protection, our team delivers practical, business-focused legal solutions — not just legal opinions.
            </p>
            <a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--navy-deep)] text-white px-6 py-3 text-sm font-semibold hover:bg-[var(--navy)] transition">
              Talk to Our Team <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {useCases.map((u) => (
              <div key={u.title} className="rounded-2xl border border-border p-6 bg-white hover:shadow-soft hover:border-[var(--gold)] transition-all">
                <h3 className="text-lg">{u.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{u.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── COMMERCIAL LEGAL SERVICES ───── */}
      <section id="services" className="section-pad">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Commercial Legal Services</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">14 practice areas. One legal team.</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Comprehensive legal services covering every aspect of running and growing a business.
            </p>
          </div>

          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            {services.map((s) => (
              <ServiceSection key={s.id} {...s} />
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[var(--navy-deep)] text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="font-display text-2xl md:text-3xl max-w-2xl text-white">
              Need legal support tailored to your business?
            </p>
            <a href="#contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--gold)] text-[var(--navy-deep)] px-6 py-3 text-sm font-semibold hover:brightness-105 transition">
              Get in Touch <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section id="how-it-works" className="section-pad bg-[var(--muted)]/40">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">How it works</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Getting started is simple.</h2>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-6 relative">
            <div aria-hidden className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px border-t border-dashed border-[var(--gold)]/60" />
            {[
              { n: "01", t: "Get in Touch", d: "Contact our team via call, WhatsApp, or the contact form to discuss your business needs." },
              { n: "02", t: "Understand Your Needs", d: "We assess your legal requirements, business size and industry to propose the right support." },
              { n: "03", t: "Receive Ongoing Support", d: "Get structured, reliable legal support — contracts, advice, compliance and more." },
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

      {/* ───── INDUSTRIES ───── */}
      <section id="industries" className="section-pad">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Industries we serve</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Legal support for every industry.</h2>
            <p className="mt-4 text-muted-foreground">We serve businesses across sectors — from startups to established enterprises.</p>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {audienceIcons.map((a) => (
              <div key={a.label} className="group rounded-2xl border border-border bg-white p-6 text-center hover:border-[var(--gold)] hover:shadow-soft transition-all">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-[var(--gold-soft)] text-[var(--navy-deep)] group-hover:bg-[var(--navy-deep)] group-hover:text-[var(--gold)] transition-colors">
                  <a.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-sm font-semibold text-[var(--navy-deep)]">{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── TRUST / PROMISE ───── */}
      <section className="relative overflow-hidden bg-[var(--navy-deep)] text-white">
        <div aria-hidden className="absolute inset-0 opacity-25" style={{ background: "radial-gradient(60% 50% at 80% 20%, var(--gold) 0%, transparent 60%)" }} />
        <div aria-hidden className="absolute inset-0 opacity-15" style={{ background: "radial-gradient(50% 50% at 10% 90%, var(--gold) 0%, transparent 60%)" }} />
        <div className="container-x relative section-pad text-center">
          <span className="eyebrow text-[var(--gold)]" style={{ color: "var(--gold)" }}>The promise</span>
          <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl text-white max-w-3xl mx-auto">
            Don't wait for a legal problem to find a lawyer.
          </h2>
          <p className="mt-5 text-white/75 max-w-xl mx-auto">
            Have a legal team that knows your business — before the problem starts.
          </p>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] text-[var(--navy-deep)] px-7 py-4 text-sm font-semibold hover:brightness-105 transition shadow-elegant">
            Book Your Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* ───── RESOURCES ───── */}
      <section id="resources" className="section-pad bg-[var(--muted)]/40">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Resources</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Legal knowledge for business owners.</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { icon: Newspaper, id: "articles", title: "Articles", text: "Insights and updates on commercial law, business compliance and legal best practices." },
              { icon: BookOpen, id: "legal-guides", title: "Legal Guides", text: "Step-by-step guides on contracts, employment law, IP protection and business documentation." },
              { icon: FileQuestion, id: "faqs-link", title: "FAQs", text: "Answers to the most common questions about commercial legal services.", href: "#faqs" },
            ].map((r) => (
              <a key={r.id} href={r.href || "#"} className="group rounded-2xl bg-white border border-border p-7 hover:border-[var(--gold)] hover:shadow-elegant hover:-translate-y-1 transition-all duration-300">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--gold-soft)] text-[var(--navy-deep)] group-hover:bg-[var(--navy-deep)] group-hover:text-[var(--gold)] transition-colors">
                  <r.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl">{r.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--navy)] group-hover:text-[var(--navy-deep)] transition-colors">
                  Explore <ArrowRight className="h-4 w-4" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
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

      {/* ───── CONTACT ───── */}
      <section id="contact" className="section-pad bg-[var(--muted)]/40">
        <div className="container-x grid lg:grid-cols-[1fr_1.1fr] gap-12">
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Talk to our legal team.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
              Tell us about your business. We'll assess your legal needs and propose the right support structure.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://wa.me/918939518163" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 text-sm font-semibold hover:brightness-95 transition">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
              <a href="tel:+918939518163"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-border text-[var(--navy-deep)] px-5 py-3 text-sm font-semibold hover:border-[var(--gold)] transition">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>

            <div className="mt-10 rounded-2xl bg-[var(--navy-deep)] text-white p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--gold)] font-semibold">ABI Business Legal</p>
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
