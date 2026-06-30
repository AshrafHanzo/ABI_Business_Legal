import { useEffect, useState } from "react";
import { Phone, ArrowUp } from "lucide-react";

const WHATSAPP = "https://wa.me/918939518163?text=Hi%20ABI%20Business%20Legal%2C%20I%27d%20like%20to%20book%20a%20consultation";
const PHONE = "tel:+918939518163";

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

export function StickyCta() {
  const [scrollVisible, setScrollVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setScrollVisible(true);
      } else {
        setScrollVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <>
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed z-40 grid h-12 w-12 place-items-center rounded-full bg-white text-[var(--navy-deep)] border border-border shadow-elegant hover:bg-[var(--gold-soft)] hover:border-[var(--gold)] hover:scale-105 transition-all duration-300 cursor-pointer ${
          scrollVisible 
            ? "bottom-36 right-4 md:bottom-24 md:right-6 opacity-100 scale-100" 
            : "bottom-36 right-4 md:bottom-24 md:right-6 opacity-0 scale-75 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Floating WhatsApp (all viewports) */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elegant hover:scale-105 transition-transform"
      >
        <WhatsAppIcon className="h-7 w-7" />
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
          Book Consultation
        </a>
      </div>
    </>
  );
}
