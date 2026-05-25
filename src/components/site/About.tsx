import { motion } from "framer-motion";
import { Section } from "./Section";

const points = [
  "We focus on technology staffing and operational hiring support tailored to modern businesses.",
  "Our sourcing process extends beyond traditional job portals through strategic vendor partnerships and curated talent networks.",
  "Every candidate pipeline is filtered according to technical, operational, and cultural requirements specific to each client.",
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={<>A consulting partner built for <span className="text-gradient">operational reliability</span>.</>}
      description="Auto Pilot Tech And Innovation Consultancy Private Limited is a technology staffing and consulting company established in 2021. We support organizations with curated hiring solutions, workforce partnerships, and operational consulting designed for long-term business scalability."    >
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
