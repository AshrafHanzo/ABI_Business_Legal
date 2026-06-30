import { createFileRoute, useParams, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ShieldCheck, HelpCircle, Phone, MessageCircle, Scale, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyCta } from "@/components/site/StickyCta";
import { ContactForm } from "@/components/site/ContactForm";
import { serviceDetails } from "@/data/serviceDetails";

export const Route = createFileRoute("/services/$id")({
  head: (params: any) => {
    const service = serviceDetails[params.params.id];
    return {
      meta: [
        { title: `${service ? service.title : "Service Details"} | ABI Business Legal` },
        { name: "description", content: service ? service.description : "Commercial legal services by ABI Business Legal." },
      ],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { id } = useParams({ from: "/services/$id" });
  const service = serviceDetails[id];

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 container-x flex flex-col items-center justify-center py-20 text-center">
          <Scale className="h-16 w-16 text-muted-foreground mb-4" />
          <h1 className="text-3xl font-display text-[var(--navy-deep)]">Service Not Found</h1>
          <p className="mt-2 text-muted-foreground">The service page you are looking for does not exist.</p>
          <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--navy-deep)] text-white px-6 py-3 text-sm font-semibold hover:bg-[var(--navy)] transition">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero / Header Section */}
      <section className="relative overflow-hidden bg-[var(--navy-deep)] text-white py-16 md:py-24">
        <div aria-hidden className="absolute inset-0 opacity-25" style={{ background: "radial-gradient(60% 50% at 80% 20%, var(--gold) 0%, transparent 60%)" }} />
        <div className="container-x relative">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--gold)] hover:text-white transition-colors mb-6 font-medium">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <div className="max-w-3xl">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[var(--gold)] font-bold mb-3">{service.tagline}</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display text-white leading-tight">{service.title}</h1>
            <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl">{service.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] text-[var(--navy-deep)] px-6 py-3.5 text-sm font-semibold hover:brightness-105 transition shadow-elegant">
                Book a Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <a href="https://wa.me/918939518163" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white border border-white/20 px-6 py-3.5 text-sm font-semibold hover:bg-white/20 transition">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Grid */}
      <section className="section-pad">
        <div className="container-x grid lg:grid-cols-[1.8fr_1fr] gap-12 lg:gap-16">
          {/* Left Column: Sub-Services & Why It Matters */}
          <div>
            <div className="prose max-w-none">
              <h2 className="text-2xl sm:text-3xl font-display text-[var(--navy-deep)] mb-4">Why This Matters For Your Business</h2>
              <p className="text-muted-foreground leading-relaxed text-base mb-10">{service.whyItMatters}</p>

              <h2 className="text-2xl sm:text-3xl font-display text-[var(--navy-deep)] mb-6">What We Offer</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {service.items.map((item, index) => (
                  <div key={index} className="rounded-2xl border border-border p-6 bg-white hover:border-[var(--gold)] hover:shadow-soft transition-all duration-300">
                    <div className="flex gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] text-[var(--navy-deep)] mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-[var(--navy)]" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--navy-deep)]">{item.name}</h3>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Process & Contact/Advisory */}
          <div className="space-y-8">
            {/* Our Process Card */}
            <div className="rounded-3xl border border-border p-8 bg-[var(--muted)]/30">
              <h3 className="text-xl font-display text-[var(--navy-deep)] mb-6">Our Process</h3>
              <div className="relative border-l border-[var(--gold)]/40 pl-6 ml-3 space-y-8">
                {service.process.map((step, index) => (
                  <div key={index} className="relative">
                    {/* Circle Node */}
                    <div className="absolute -left-[35px] top-1.5 grid h-6 w-6 place-items-center rounded-full bg-[var(--navy-deep)] text-white text-[10px] font-bold border-2 border-white">
                      {index + 1}
                    </div>
                    <p className="text-sm font-semibold text-[var(--navy-deep)]">Step {index + 1}</p>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Consultation Callout */}
            <div className="rounded-3xl bg-[var(--navy-deep)] text-white p-8 relative overflow-hidden">
              <div aria-hidden className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[var(--gold)]/10 blur-xl" />
              <h3 className="text-xl font-display text-white mb-4">Direct Communication</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Have specific queries regarding this service? Speak to our commercial legal specialists directly.
              </p>
              <div className="space-y-3">
                <a href="tel:+918939518163" className="flex items-center gap-3 text-sm font-semibold text-[var(--gold)] hover:text-white transition-colors">
                  <Phone className="h-4 w-4" /> Call +91 89395 18163
                </a>
                <a href="mailto:abirami.abilawfirm@gmail.com" className="flex items-center gap-3 text-sm font-semibold text-[var(--gold)] hover:text-white transition-colors">
                  <HelpCircle className="h-4 w-4" /> abirami.abilawfirm@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section at bottom */}
      <section id="contact" className="section-pad bg-[var(--muted)]/40 border-t border-border">
        <div className="container-x grid lg:grid-cols-[1fr_1.1fr] gap-12">
          <div>
            <span className="eyebrow">Consultation</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">Book a consultation for {service.title}.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
              Fill out the form to request a consultation. Our team will review your business requirements and contact you shortly.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://wa.me/918939518163" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 text-sm font-semibold hover:brightness-95 transition">
                <MessageCircle className="h-4 w-4" /> WhatsApp Us
              </a>
              <a href="tel:+918939518163"
                className="inline-flex items-center gap-2 rounded-full bg-white border border-border text-[var(--navy-deep)] px-5 py-3 text-sm font-semibold hover:border-[var(--gold)] transition">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <Footer />
      <StickyCta />
    </div>
  );
}
