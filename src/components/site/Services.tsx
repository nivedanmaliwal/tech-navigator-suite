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
    title: "Technology Consulting",
    desc: "Advisory on architecture, tooling, and technology roadmaps tailored to your operational realities.",
  },
  {
    icon: Workflow,
    title: "Business Process Solutions",
    desc: "Streamline workflows, eliminate friction, and build processes that scale with the business.",
  },
  {
    icon: LifeBuoy,
    title: "IT Support Services",
    desc: "Dependable, responsive IT support — keeping systems, teams, and operations running.",
  },
  {
    icon: Settings2,
    title: "Operational Consulting",
    desc: "Operational reviews and structured improvements that strengthen day-to-day performance.",
  },
  {
    icon: Compass,
    title: "Strategic Technology Solutions",
    desc: "Long-term technology strategy that aligns systems, vendors, and teams with business goals.",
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
