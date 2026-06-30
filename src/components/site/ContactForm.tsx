import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, MessageCircle, Phone, Send, Loader2 } from "lucide-react";
import { sendContactEmail } from "../../lib/send-email";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  business: z.string().trim().min(2, "Please enter your business name").max(120),
  mobile: z.string().trim().regex(/^[+0-9\s\-()]{7,20}$/, "Enter a valid mobile number"),
  email: z.string().trim().email("Enter a valid email").max(160),
  type: z.string().trim().min(2, "Please select your business type").max(80),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

const businessTypes = [
  "Startup", "IT Company", "Agency", "Manufacturer", "Trader",
  "Clinic", "E-commerce", "Training Institute", "SME", "Family Business", "Other",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      business: (form.elements.namedItem("business") as HTMLInputElement).value,
      mobile: (form.elements.namedItem("mobile") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      type: (form.elements.namedItem("type") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const fieldErrs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        fieldErrs[issue.path[0] as string] = issue.message;
      }
      setErrors(fieldErrs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await sendContactEmail({ data: parsed.data });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setErrors({ form: "Failed to send consultation request. Please try again or WhatsApp us directly." });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center shadow-elegant border border-border">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--gold-soft)] text-[var(--navy-deep)]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-6 text-2xl">Thank you — request received.</h3>
        <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
          A member of ABI Business Legal will reach out shortly to schedule your consultation.
          For anything urgent, message us on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <a href="https://wa.me/918939518163" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-2.5 text-sm font-semibold">
            <MessageCircle className="h-4 w-4" /> WhatsApp Us
          </a>
          <a href="tel:+918939518163"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white text-[var(--navy-deep)] px-5 py-2.5 text-sm font-semibold">
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
      </div>
    );
  }

  const field = (id: string, label: string, input: React.ReactNode) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">{label}</label>
      {input}
      {errors[id] && <span className="text-xs text-destructive">{errors[id]}</span>}
    </div>
  );

  const inputCls = "h-11 rounded-lg border border-border bg-white px-3.5 text-sm outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30 transition";

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 md:p-8 shadow-elegant border border-border grid gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        {field("name", "Full Name", <input id="name" name="name" maxLength={80} className={inputCls} placeholder="Your name" />)}
        {field("business", "Business Name", <input id="business" name="business" maxLength={120} className={inputCls} placeholder="Company / firm" />)}
        {field("mobile", "Mobile Number", <input id="mobile" name="mobile" inputMode="tel" maxLength={20} className={inputCls} placeholder="+91" />)}
        {field("email", "Email", <input id="email" name="email" type="email" maxLength={160} className={inputCls} placeholder="you@business.com" />)}
      </div>
      {field("type", "Business Type",
        <select id="type" name="type" defaultValue="" className={inputCls}>
          <option value="" disabled>Select your business type</option>
          {businessTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      )}
      {field("message", "Message (optional)",
        <textarea id="message" name="message" rows={4} maxLength={1000}
          className="rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/30 transition resize-none"
          placeholder="Tell us briefly what you need legal support with." />
      )}
      {errors.form && (
        <p className="text-sm font-semibold text-destructive text-center bg-destructive/10 border border-destructive/20 rounded-xl p-3">
          {errors.form}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--navy-deep)] text-white px-6 py-3.5 text-sm font-semibold hover:bg-[var(--navy)] transition-colors disabled:opacity-70 cursor-pointer"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Request a Consultation
      </button>
      <p className="text-[11px] text-muted-foreground text-center">
        By submitting, you agree to be contacted by ABI Business Legal regarding your enquiry.
      </p>
    </form>
  );
}
