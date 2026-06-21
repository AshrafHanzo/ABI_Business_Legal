import { Scale, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--navy-deep)] text-white/80">
      <div className="container-x py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/5 text-[var(--gold)]">
              <Scale className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-semibold text-white">My Legal Team</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--gold)] font-semibold">Powered by ABI Law Firm</span>
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/65 max-w-xs">
            Your outsourced legal department — built for growing Indian businesses.
          </p>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="/#how-it-works" className="hover:text-[var(--gold)] transition">How It Works</a></li>
            <li><a href="/#services" className="hover:text-[var(--gold)] transition">Services</a></li>
            <li><a href="/#plans" className="hover:text-[var(--gold)] transition">Plans</a></li>
            <li><a href="/#who-its-for" className="hover:text-[var(--gold)] transition">Who It Is For</a></li>
            <li><a href="/#faqs" className="hover:text-[var(--gold)] transition">FAQs</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5"><Phone className="h-4 w-4 mt-0.5 text-[var(--gold)]" /><span>+91 00000 00000</span></li>
            <li className="flex items-start gap-2.5"><Mail className="h-4 w-4 mt-0.5 text-[var(--gold)]" /><span>hello@mylegalteam.in</span></li>
            <li className="flex items-start gap-2.5"><MapPin className="h-4 w-4 mt-0.5 text-[var(--gold)]" /><span>Chennai · Serving businesses across India</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold tracking-wide uppercase">Legal</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#" className="hover:text-[var(--gold)] transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[var(--gold)] transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-[var(--gold)] transition">Disclaimer</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row gap-2 md:items-center md:justify-between text-xs text-white/55">
          <p>© {new Date().getFullYear()} My Legal Team. All rights reserved.</p>
          <p>Powered by ABI Law Firm · Chennai</p>
        </div>
      </div>
    </footer>
  );
}
