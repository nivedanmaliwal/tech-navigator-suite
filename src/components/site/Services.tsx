import { motion } from "framer-motion";
import {
  Cpu,
  Workflow,
  LifeBuoy,
  Settings2,
  Compass,
  ArrowUpRight,
} from "lucide-react";
import { Section } from "./Section";

const services = [
  {
    icon: Cpu,
    title: "Technology Staffing",
    desc: "Specialized hiring support for software engineers, IT professionals, and technology teams across modern business environments.",
  },
  {
    icon: Workflow,
    title: "Vendor-Based Talent Sourcing",
    desc: "Access to curated candidate pipelines through staffing vendors, sourcing partners, and operational hiring ecosystems.",
  },
  {
    icon: LifeBuoy,
    title: "Recruitment Process Support",
    desc: "End-to-end coordination across sourcing, screening, interview scheduling, and candidate management.",
  },
  {
    icon: Settings2,
    title: "Operational Consulting",
    desc: "Business process support and operational improvements aligned with workforce scaling and execution efficiency.",
  },
  {
    icon: Compass,
    title: "Strategic Workforce Solutions",
    desc: "Long-term staffing partnerships designed around project delivery, operational continuity, and business growth.",
  },
];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title={<>What we do for <span className="text-gradient">modern businesses</span>.</>}
      description="A focused suite of services across consulting, operations, and technology — built around how businesses actually run."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.a
            href="#contact"
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="group glass relative overflow-hidden rounded-2xl p-7 transition-all hover:border-primary/40 hover:shadow-glow"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary">
                <s.icon size={20} className="text-primary" />
              </div>
              <ArrowUpRight
                size={18}
                className="text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
              />
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {s.desc}
            </p>
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity opacity-0 group-hover:opacity-100" />
          </motion.a>
        ))}
      </div>
    </Section>
  );
}
