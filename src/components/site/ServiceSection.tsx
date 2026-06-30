import { useState } from "react";
import { ChevronDown, ArrowUpRight, type LucideIcon } from "lucide-react";

interface ServiceSectionProps {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  items: string[];
  flagship?: boolean;
}

export function ServiceSection({ id, number, title, subtitle, icon: Icon, items, flagship }: ServiceSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleItems = expanded ? items : items.slice(0, 6);
  const hasMore = items.length > 6;

  return (
    <div
      id={id}
      className={`group rounded-2xl border p-7 md:p-8 transition-all duration-300 hover:shadow-elegant ${
        flagship
          ? "bg-[var(--navy-deep)] text-white border-[var(--gold)]/50 col-span-full"
          : "bg-white border-border hover:border-[var(--gold)]"
      }`}
    >
      <div className={`flex items-start gap-4 ${flagship ? "md:flex-row flex-col" : ""}`}>
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
          flagship ? "bg-[var(--gold)] text-[var(--navy-deep)]" : "bg-[var(--gold-soft)] text-[var(--navy-deep)]"
        }`}>
          <Icon className="h-6 w-6" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <span className={`font-display text-4xl ${flagship ? "text-[var(--gold)]/30" : "text-[var(--gold-soft)]"}`}>{number}</span>
            <div>
              <h3 className={`text-xl md:text-2xl ${flagship ? "text-white" : ""}`}>
                <a 
                  href={`/services/${id}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={`hover:text-[var(--gold)] transition-colors inline-flex items-center gap-1.5 hover:underline`}
                >
                  {title} <ArrowUpRight className="h-4.5 w-4.5 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                </a>
              </h3>
              {flagship && (
                <span className="inline-block mt-1 text-[10px] uppercase tracking-[0.18em] font-bold text-[var(--gold)] bg-[var(--gold)]/10 px-2.5 py-0.5 rounded-full">
                  Flagship Service
                </span>
              )}
            </div>
          </div>
          <p className={`mt-2 text-sm leading-relaxed ${flagship ? "text-white/70" : "text-muted-foreground"}`}>{subtitle}</p>

          <ul className={`mt-5 grid gap-2 ${flagship ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2"}`}>
            {visibleItems.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${flagship ? "bg-[var(--gold)]" : "bg-[var(--navy)]"}`} />
                <span className={flagship ? "text-white/85" : "text-foreground/75"}>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 items-center">
            {hasMore && (
              <button
                onClick={() => setExpanded((v) => !v)}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  flagship ? "text-[var(--gold)] hover:text-[var(--gold)]/80" : "text-[var(--navy)] hover:text-[var(--navy-deep)]"
                }`}
              >
                {expanded ? "Show less" : `View all ${items.length} services`}
                <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
            )}

            <a
              href={`/services/${id}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                flagship ? "text-white hover:text-[var(--gold)]" : "text-[var(--navy-deep)] hover:text-[var(--navy)]"
              }`}
            >
              Detailed Service Page <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
