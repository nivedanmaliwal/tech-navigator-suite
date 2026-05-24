import { motion } from "framer-motion";
import { Section } from "./Section";

const points = [
  "Operational excellence as a discipline, not a buzzword.",
  "Pragmatic technology choices aligned with business outcomes.",
  "Long-term partnerships with measurable, dependable delivery.",
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>A consulting partner built forr <span className="text-gradient">operational reliability</span>.</>}
      description="Auto Pilot Tech supports organizations with consulting, operational services, and technology solutions designed to keep modern businesses running smoothly. We focus on practical outcomes — clear processes, dependable systems, and steady execution."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {points.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6"
          >
            <div className="text-sm font-mono text-primary">0{i + 1}</div>
            <p className="mt-3 text-foreground/90">{p}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
