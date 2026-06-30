import { Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Scale, ChevronDown } from "lucide-react";

const serviceLinks = [
  { href: "/services/business-legal-subscription", label: "Business Legal Subscription" },
  { href: "/services/contract-drafting", label: "Contract Drafting & Review" },
  { href: "/services/employment-hr", label: "Employment & HR Legal Services" },
  { href: "/services/commercial-disputes", label: "Commercial Disputes" },
  { href: "/services/debt-recovery", label: "Debt Recovery" },
  { href: "/services/business-advisory", label: "Business Advisory" },
  { href: "/services/startup-legal", label: "Startup Legal Services" },
  { href: "/services/intellectual-property", label: "Intellectual Property" },
  { href: "/services/commercial-property", label: "Commercial Property" },
  { href: "/services/business-documentation", label: "Business Documentation" },
  { href: "/services/startup-growth", label: "Startup & Growth Support" },
  { href: "/services/data-privacy", label: "Data Privacy & Cyber Law" },
  { href: "/services/corporate-advisory", label: "Corporate & Business Advisory" },
  { href: "/services/compliance-regulatory", label: "Compliance & Regulatory" },
];

const resourceLinks = [
  { href: "/#articles", label: "Articles" },
  { href: "/#legal-guides", label: "Legal Guides" },
  { href: "/#faqs", label: "FAQs" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_1px_0_0_rgba(0,0,0,0.02)]"
          : "bg-background/0"
      }`}
    >
      <div className="container-x flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--navy-deep)] text-[var(--gold)] shadow-soft">
            <Scale className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold text-[var(--navy-deep)]">ABI Business Legal</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--gold)] font-semibold">Commercial Legal Services</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-6">
          <a href="/#home" className="text-sm font-medium text-foreground/75 hover:text-[var(--navy-deep)] transition-colors">Home</a>
          <a href="/#about" className="text-sm font-medium text-foreground/75 hover:text-[var(--navy-deep)] transition-colors">About ABI</a>

          {/* Services Dropdown */}
          <div ref={servicesRef} className="relative">
            <button
              onClick={() => { setServicesOpen((v) => !v); setResourcesOpen(false); }}
              className="text-sm font-medium text-foreground/75 hover:text-[var(--navy-deep)] transition-colors inline-flex items-center gap-1"
            >
              Services <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-white rounded-2xl shadow-elegant border border-border p-3 animate-in fade-in slide-in-from-top-2 duration-200">
                {serviceLinks.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2.5 text-sm text-foreground/80 hover:bg-[var(--gold-soft)] hover:text-[var(--navy-deep)] rounded-lg transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="/#industries" className="text-sm font-medium text-foreground/75 hover:text-[var(--navy-deep)] transition-colors">Industries</a>

          {/* Resources Dropdown */}
          <div ref={resourcesRef} className="relative">
            <button
              onClick={() => { setResourcesOpen((v) => !v); setServicesOpen(false); }}
              className="text-sm font-medium text-foreground/75 hover:text-[var(--navy-deep)] transition-colors inline-flex items-center gap-1"
            >
              Resources <ChevronDown className={`h-3.5 w-3.5 transition-transform ${resourcesOpen ? "rotate-180" : ""}`} />
            </button>
            {resourcesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 bg-white rounded-2xl shadow-elegant border border-border p-3 animate-in fade-in slide-in-from-top-2 duration-200">
                {resourceLinks.map((r) => (
                  <a
                    key={r.href}
                    href={r.href}
                    onClick={() => setResourcesOpen(false)}
                    className="block px-4 py-2.5 text-sm text-foreground/80 hover:bg-[var(--gold-soft)] hover:text-[var(--navy-deep)] rounded-lg transition-colors"
                  >
                    {r.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="/#contact" className="text-sm font-medium text-foreground/75 hover:text-[var(--navy-deep)] transition-colors">Contact</a>
        </nav>

        <a
          href="/#contact"
          className="hidden xl:inline-flex items-center justify-center rounded-full bg-[var(--navy-deep)] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[var(--navy)] transition-colors shadow-soft"
        >
          Book a Consultation
        </a>

        <button
          aria-label="Toggle menu"
          className="xl:hidden grid place-items-center h-10 w-10 rounded-md border border-border"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-border bg-background max-h-[80vh] overflow-y-auto">
          <div className="container-x py-4 flex flex-col gap-1">
            <a href="/#home" onClick={() => setOpen(false)} className="py-3 text-sm font-medium text-foreground/80 border-b border-border/60">Home</a>
            <a href="/#about" onClick={() => setOpen(false)} className="py-3 text-sm font-medium text-foreground/80 border-b border-border/60">About ABI</a>

            {/* Mobile Services */}
            <button
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="py-3 text-sm font-medium text-foreground/80 border-b border-border/60 flex items-center justify-between"
            >
              Commercial Legal Services
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 flex flex-col gap-0.5 pb-2">
                {serviceLinks.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="py-2 text-sm text-foreground/70 hover:text-[var(--navy-deep)]">
                    {s.label}
                  </a>
                ))}
              </div>
            )}

            <a href="/#industries" onClick={() => setOpen(false)} className="py-3 text-sm font-medium text-foreground/80 border-b border-border/60">Industries We Serve</a>

            {/* Mobile Resources */}
            <button
              onClick={() => setMobileResourcesOpen((v) => !v)}
              className="py-3 text-sm font-medium text-foreground/80 border-b border-border/60 flex items-center justify-between"
            >
              Resources
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileResourcesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileResourcesOpen && (
              <div className="pl-4 flex flex-col gap-0.5 pb-2">
                {resourceLinks.map((r) => (
                  <a key={r.href} href={r.href} onClick={() => setOpen(false)} className="py-2 text-sm text-foreground/70 hover:text-[var(--navy-deep)]">
                    {r.label}
                  </a>
                ))}
              </div>
            )}

            <a href="/#contact" onClick={() => setOpen(false)} className="py-3 text-sm font-medium text-foreground/80 border-b border-border/60">Contact</a>

            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-[var(--navy-deep)] text-white px-5 py-3 text-sm font-semibold"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
