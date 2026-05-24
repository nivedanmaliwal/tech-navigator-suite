import { motion } from "framer-motion";
import { ShieldCheck, MessagesSquare, Layers, Target } from "lucide-react";
import { Section } from "./Section";

const features = [
  {
    icon: ShieldCheck,
    title: "Professional Approach",
    desc: "Structured engagements, clear deliverables, and consistent quality across every project.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable Communication",
    desc: "Direct, timely updates and a single point of accountability throughout the engagement.",
  },
  {
    icon: Layers,
    title: "Scalable Solutions",
    desc: "Architectures and processes built to grow with your team, customers, and operations.",
  },
  {
    icon: Target,
    title: "Business-Focused Execution",
    desc: "Every recommendation is grounded in measurable business outcomes, not technology for its own sake.",
  },
];

export function WhyUs() {
  return (
    <Section
      id="why"
      eyebrow="Why Choose Us"
      title={<>Built around how serious businesses operate.</>}
      description="We work the way your operations team works — predictable, accountable, and quietly effective."
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group relative bg-card p-8 transition-colors hover:bg-secondary"
          >
            <f.icon size={22} className="text-primary" />
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{f.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {f.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
