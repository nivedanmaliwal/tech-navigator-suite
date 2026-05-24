import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Section } from "./Section";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
    (e.target as HTMLFormElement).reset();
  };

  const contacts = [
    { icon: Mail, label: "General", value: "info@autopilottech.in", href: "mailto:info@autopilottech.in" },
    { icon: Mail, label: "Accounts", value: "accounts@autopilottech.in", href: "mailto:accounts@autopilottech.in" },
    { icon: Phone, label: "Phone", value: "+91 00000 00000", href: "tel:+910000000000" },
    { icon: MapPin, label: "Office", value: "India", href: "#" },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<>Let's discuss your <span className="text-gradient">operational priorities</span>.</>}
      description="Tell us about your business and the support you need. We'll respond promptly with the right next step."
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 space-y-4"
        >
          {contacts.map((c) => (
            <a
              key={c.value}
              href={c.href}
              className="glass group flex items-center gap-4 rounded-xl p-5 transition-all hover:border-primary/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary">
                <c.icon size={16} className="text-primary" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </div>
                <div className="mt-0.5 text-sm font-medium text-foreground/90 group-hover:text-foreground">
                  {c.value}
                </div>
              </div>
            </a>
          ))}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="glass space-y-5 rounded-2xl p-8 lg:col-span-3"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full Name" name="name" placeholder="Jane Doe" required />
            <Field label="Email" name="email" type="email" placeholder="jane@company.com" required />
          </div>
          <Field label="Company" name="company" placeholder="Company Pvt. Ltd." />
          <div>
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="How can we support your business?"
              className="mt-2 w-full resize-none rounded-lg border border-border bg-background/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
            />
          </div>
          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
          >
            {submitted ? "Message sent" : "Send Message"}
            <Send size={14} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        {...props}
        className="mt-2 w-full rounded-lg border border-border bg-background/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  );
}
