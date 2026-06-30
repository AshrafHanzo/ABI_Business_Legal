import {
  Crown, FileText, Users2, Gavel, Wallet, ShieldCheck,
  Rocket, Lightbulb, Building2, FolderArchive,
  TrendingUp, Lock, Briefcase, ClipboardCheck,
} from "lucide-react";

export const services = [
  {
    id: "business-legal-subscription", number: "01", flagship: true,
    title: "Business Legal Subscription", subtitle: "Your outsourced legal department — ongoing legal support on a monthly retainer.",
    icon: Crown,
    items: ["Monthly Legal Retainer", "General Legal Advice", "Contract Review", "Legal Risk Assessment", "Legal Opinions", "Ongoing Business Support", "Priority Legal Assistance"],
  },
  {
    id: "contract-drafting", number: "02",
    title: "Contract Drafting & Review", subtitle: "Comprehensive drafting, review and redlining of all commercial agreements.",
    icon: FileText,
    items: ["Commercial Contracts", "Vendor Agreements", "Supplier Agreements", "Service Agreements", "Consultancy Agreements", "Master Service Agreements (MSA)", "Non-Disclosure Agreements (NDA)", "Memorandum of Understanding (MoU)", "Partnership Agreements", "Joint Venture Agreements", "Shareholder Agreements", "Franchise Agreements", "Distribution Agreements", "Licensing Agreements", "Software & SaaS Agreements", "Website Terms & Conditions", "Privacy Policies", "Contract Review & Redlining"],
  },
  {
    id: "employment-hr", number: "03",
    title: "Employment & HR Legal Services", subtitle: "End-to-end legal support for hiring, managing and separating employees.",
    icon: Users2,
    items: ["Employment Agreements", "Appointment Letters", "Offer Letters", "Employee Handbooks", "HR Policies", "Confidentiality Agreements", "Non-Compete Agreements", "Employee Separation & Termination", "Disciplinary Proceedings", "Labour Law Advisory", "POSH Policy & Compliance Support"],
  },
  {
    id: "commercial-disputes", number: "04",
    title: "Commercial Dispute Resolution", subtitle: "Strategic resolution of business disputes through litigation, arbitration and mediation.",
    icon: Gavel,
    items: ["Contract Disputes", "Commercial Litigation", "Recovery Suits", "Partnership Disputes", "Shareholder Disputes", "Business Injunctions", "Arbitration", "Mediation", "Settlement Negotiation"],
  },
  {
    id: "debt-recovery", number: "05",
    title: "Debt Recovery & Legal Notices", subtitle: "Structured recovery of outstanding payments through legal channels.",
    icon: Wallet,
    items: ["Legal Notices", "Demand Notices", "Recovery Notices", "Cheque Bounce Matters", "Commercial Debt Recovery", "Negotiation & Settlement", "Pre-Litigation Advisory"],
  },
  {
    id: "business-advisory", number: "06",
    title: "Business Advisory & Compliance", subtitle: "Proactive legal advisory, compliance support and corporate governance.",
    icon: ShieldCheck,
    items: ["Business Legal Advisory", "Legal Due Diligence", "Regulatory Compliance Advisory", "Corporate Governance", "Legal Risk Management", "Internal Legal Audits", "Business Documentation", "Board Resolutions", "Partnership Documentation"],
  },
  {
    id: "startup-legal", number: "07",
    title: "Startup Legal Services", subtitle: "Legal foundations for startups — from incorporation to fundraising.",
    icon: Rocket,
    items: ["Startup Legal Advisory", "Founder Agreements", "Shareholder Agreements", "ESOP Documentation", "Investment Documentation", "Employment Documentation", "Vendor Contracts", "Privacy Policies", "Terms of Service", "Legal Support for Fundraising"],
  },
  {
    id: "intellectual-property", number: "08",
    title: "Intellectual Property Services", subtitle: "Protect your brand, innovations and creative work with IP registration and enforcement.",
    icon: Lightbulb,
    items: ["Trademark Registration", "Trademark Opposition & Objections", "Copyright Registration", "IP Assignment Agreements", "Licensing Agreements", "Brand Protection"],
  },
  {
    id: "commercial-property", number: "09",
    title: "Commercial Property Legal Services", subtitle: "Legal support for leasing, purchasing and managing commercial property.",
    icon: Building2,
    items: ["Commercial Lease Agreements", "Leave & License Agreements", "Property Due Diligence", "Title Verification", "Sale Agreements", "Property Documentation", "Lease Negotiation"],
  },
  {
    id: "business-documentation", number: "10",
    title: "Business Documentation", subtitle: "Drafting and review of essential business and corporate documents.",
    icon: FolderArchive,
    items: ["Partnership Deeds", "LLP Agreements", "Board Resolutions", "Affidavits", "Declarations", "Power of Attorney", "Business Documentation Review"],
  },
  {
    id: "startup-growth", number: "11",
    title: "Startup & Growth Support", subtitle: "Legal backing for fundraising, investor relations and scaling your business.",
    icon: TrendingUp,
    items: ["Fundraising Documentation", "Investor Agreements", "ESOP Documentation", "Due Diligence Support", "Mergers & Acquisitions (M&A) Support"],
  },
  {
    id: "data-privacy", number: "12",
    title: "Data Privacy & Cyber Law", subtitle: "Navigate data protection regulations and safeguard your digital operations.",
    icon: Lock,
    items: ["Privacy Policies", "Terms of Service & Website Policies", "Data Protection Compliance", "Data Processing Agreements (DPAs)", "Cybersecurity Legal Advisory"],
  },
  {
    id: "corporate-advisory", number: "13",
    title: "Corporate & Business Advisory", subtitle: "Strategic legal counsel for incorporation, structuring and corporate governance.",
    icon: Briefcase,
    items: ["Business Incorporation & Structuring", "Corporate Governance", "Shareholder & Partnership Agreements", "Board Resolutions & Corporate Documentation"],
  },
  {
    id: "compliance-regulatory", number: "14",
    title: "Compliance & Regulatory", subtitle: "Stay compliant with proactive audits, policy drafting and risk management.",
    icon: ClipboardCheck,
    items: ["Regulatory Compliance Audits", "Corporate Compliance Management", "Industry-Specific Compliance", "Policy Drafting & Implementation", "Risk Assessments"],
  },
];

export const industries = [
  "Startups", "IT & Software Companies", "Digital Agencies", "Manufacturers",
  "Traders & Distributors", "Healthcare & Clinics", "E-commerce", "Training Institutes",
  "SMEs", "Family Businesses", "Real Estate", "Hospitality",
];

export const useCases = [
  { title: "Starting a Business", text: "Legal foundations, documentation and compliance from day one." },
  { title: "Hiring Employees", text: "Employment agreements, HR policies and labour law compliance." },
  { title: "Signing Contracts", text: "Drafting, reviewing and negotiating commercial agreements." },
  { title: "Recovering Payments", text: "Legal notices, demand letters and structured debt recovery." },
  { title: "Managing Disputes", text: "Litigation, arbitration, mediation and settlement support." },
  { title: "Protecting Your Business", text: "IP registration, compliance audits and risk management." },
  { title: "Growing Your Business", text: "Investment documentation, partnerships and expansion support." },
];

export const faqs = [
  { q: "What is a Business Legal Subscription?", a: "It's your outsourced legal department — a monthly retainer that gives your business ongoing access to legal advice, contract review, compliance support and priority legal assistance." },
  { q: "What type of legal work is included?", a: "Day-to-day commercial legal support: contracts, employment matters, compliance, legal notices, business advisory, IP protection and business documentation." },
  { q: "Are court cases included?", a: "Court cases, litigation, arbitration and specialised legal work are available as separate engagements with transparent terms." },
  { q: "How quickly will I receive a response?", a: "We respond within agreed business hours. Subscription clients receive priority response and a dedicated legal point of contact." },
  { q: "Is this service available outside Chennai?", a: "Yes. We are based in Chennai and serve businesses across India. Most legal support is delivered remotely — over WhatsApp, email, video calls and our secure document vault." },
  { q: "How do I get started?", a: "Simply get in touch via call, WhatsApp or the contact form. We'll understand your business, assess your legal needs and propose the right support structure." },
];
