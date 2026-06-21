import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP = "https://wa.me/910000000000?text=Hi%20My%20Legal%20Team%2C%20I%27d%20like%20to%20book%20a%20free%20consultation";
const PHONE = "tel:+910000000000";

export function StickyCta() {
  return (
    <>
      {/* Floating WhatsApp (all viewports) */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-105 transition-transform"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Mobile sticky bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur border-t border-border p-3 flex gap-2 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.15)]">
        <a
          href={PHONE}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white border border-border text-[var(--navy-deep)] px-4 py-3 text-sm font-semibold"
        >
          <Phone className="h-4 w-4" /> Call
        </a>
        <a
          href="/#contact"
          className="flex-[2] inline-flex items-center justify-center rounded-full bg-[var(--navy-deep)] text-white px-4 py-3 text-sm font-semibold"
        >
          Book Free Consultation
        </a>
      </div>
    </>
  );
}
