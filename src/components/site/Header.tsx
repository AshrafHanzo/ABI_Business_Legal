import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Scale } from "lucide-react";

const nav = [
  { href: "/#home", label: "Home" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#services", label: "Services" },
  { href: "/#plans", label: "Plans" },
  { href: "/#who-its-for", label: "Who It Is For" },
  { href: "/#faqs", label: "FAQs" },
  { href: "/#contact", label: "Contact Us" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
            <span className="font-display text-base font-semibold text-[var(--navy-deep)]">My Legal Team</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--gold)] font-semibold">Powered by ABI Law Firm</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-foreground/75 hover:text-[var(--navy-deep)] transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href="/#contact"
          className="hidden lg:inline-flex items-center justify-center rounded-full bg-[var(--navy-deep)] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[var(--navy)] transition-colors shadow-soft"
        >
          Book a Free Consultation
        </a>

        <button
          aria-label="Toggle menu"
          className="lg:hidden grid place-items-center h-10 w-10 rounded-md border border-border"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-x py-4 flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-foreground/80 border-b border-border/60 last:border-0"
              >
                {n.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-[var(--navy-deep)] text-white px-5 py-3 text-sm font-semibold"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
