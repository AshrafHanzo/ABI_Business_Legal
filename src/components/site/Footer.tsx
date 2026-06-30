import { Scale, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 16 16"
    fill="currentColor"
    className={props.className}
    {...props}
  >
    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-[var(--navy-deep)] text-white/80">
      {/* ── CTA Banner ── */}
      <div className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(70% 60% at 30% 80%, var(--gold) 0%, transparent 60%)" }} />
        <div className="container-x relative py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-white/10">
          <div>
            <p className="font-display text-2xl md:text-3xl text-white">Ready to protect your business?</p>
            <p className="mt-2 text-sm text-white/60">Get in touch with our team for a consultation today.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] text-[var(--navy-deep)] px-6 py-3 text-sm font-semibold hover:brightness-105 transition shadow-elegant">
              Book a Consultation <ArrowRight className="h-4 w-4" />
            </a>
            <a href="https://wa.me/918939518163" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white px-6 py-3 text-sm font-semibold hover:bg-white/20 transition backdrop-blur">
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="container-x py-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        {/* Brand */}
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/5 text-[var(--gold)] border border-white/10">
              <Scale className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold text-white">ABI Business Legal</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--gold)] font-semibold">Commercial Legal Services</span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/55 max-w-xs">
            Your outsourced legal department — delivering full-spectrum commercial legal services for businesses across India.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href="https://wa.me/918939518163" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-[#25D366] hover:border-[#25D366]/40 transition">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            </a>
            <a href="tel:+918939518163" aria-label="Call" className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-[var(--gold)] hover:border-[var(--gold)]/40 transition">
              <Phone className="h-4 w-4" />
            </a>
            <a href="mailto:abirami.abilawfirm@gmail.com" aria-label="Email" className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-[var(--gold)] hover:border-[var(--gold)]/40 transition">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Services Column 1 */}
        <div className="lg:col-span-2">
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase">Services</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="/services/business-legal-subscription" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Business Legal Subscription</a></li>
            <li><a href="/services/contract-drafting" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Contract Drafting & Review</a></li>
            <li><a href="/services/employment-hr" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Employment & HR Legal</a></li>
            <li><a href="/services/commercial-disputes" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Commercial Disputes</a></li>
            <li><a href="/services/debt-recovery" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Debt Recovery</a></li>
            <li><a href="/services/business-advisory" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Business Advisory</a></li>
            <li><a href="/services/startup-legal" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Startup Legal Services</a></li>
          </ul>
        </div>

        {/* Services Column 2 */}
        <div className="lg:col-span-2">
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase lg:opacity-0 select-none">More</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="/services/intellectual-property" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Intellectual Property</a></li>
            <li><a href="/services/commercial-property" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Commercial Property</a></li>
            <li><a href="/services/business-documentation" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Business Documentation</a></li>
            <li><a href="/services/startup-growth" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Startup & Growth Support</a></li>
            <li><a href="/services/data-privacy" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Data Privacy & Cyber Law</a></li>
            <li><a href="/services/corporate-advisory" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Corporate & Business Advisory</a></li>
            <li><a href="/services/compliance-regulatory" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition">Compliance & Regulatory</a></li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="/#home" className="hover:text-[var(--gold)] transition">Home</a></li>
            <li><a href="/#about" className="hover:text-[var(--gold)] transition">About ABI</a></li>
            <li><a href="/#services" className="hover:text-[var(--gold)] transition">Commercial Legal Services</a></li>
            <li><a href="/#industries" className="hover:text-[var(--gold)] transition">Industries We Serve</a></li>
            <li><a href="/#how-it-works" className="hover:text-[var(--gold)] transition">How It Works</a></li>
            <li><a href="/#faqs" className="hover:text-[var(--gold)] transition">FAQs</a></li>
            <li><a href="/#contact" className="hover:text-[var(--gold)] transition">Contact Us</a></li>
          </ul>

          <h4 className="mt-8 text-white text-sm font-semibold tracking-wide uppercase">Resources</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="/#articles" className="hover:text-[var(--gold)] transition">Articles</a></li>
            <li><a href="/#legal-guides" className="hover:text-[var(--gold)] transition">Legal Guides</a></li>
            <li><a href="/#faqs" className="hover:text-[var(--gold)] transition">FAQs</a></li>
          </ul>
        </div>

        {/* Contact & Legal */}
        <div className="lg:col-span-3">
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase">Contact</h4>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[var(--gold)]" />
              <a href="tel:+918939518163" className="hover:text-[var(--gold)] transition">+91 89395 18163</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[var(--gold)]" />
              <a href="mailto:abirami.abilawfirm@gmail.com" className="hover:text-[var(--gold)] transition">abirami.abilawfirm@gmail.com</a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[var(--gold)]" />
              <span>Chennai, Tamil Nadu<br />Serving businesses across India</span>
            </li>
          </ul>

          <h4 className="mt-8 text-white text-sm font-semibold tracking-wide uppercase">Legal</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-[var(--gold)] transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[var(--gold)] transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-[var(--gold)] transition">Disclaimer</a></li>
          </ul>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-white/45">
          <p>© {new Date().getFullYear()} ABI Business Legal. All rights reserved.</p>
          <p>Commercial Legal Services · Chennai · India</p>
        </div>
      </div>
    </footer>
  );
}
