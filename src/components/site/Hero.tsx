import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-32"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1280}
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-hero-gradient animate-gradient-shift" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl"
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Specialized Technology
            Staffing & Workforce Solutions
          </span>

          <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">Specialized Technology</span>
            <br />
            <span className="text-foreground/90">Staffing & Workforce Solutions</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Helping companies scale faster through curated technology talent,
            staffing partnerships, and operational hiring support. We work
            beyond traditional job portals by leveraging vendor ecosystems,
            strategic sourcing networks, and tailored candidate filtering
            processes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="glass rounded-full px-4 py-2">
              Established 2021
            </span>

            <span className="glass rounded-full px-4 py-2">
              Technology Staffing
            </span>

            <span className="glass rounded-full px-4 py-2">
              Vendor Network Driven
            </span>

            <span className="glass rounded-full px-4 py-2">
              Talent Acquisition Support
            </span>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow"
            >
              Get In Touch
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-3 text-sm font-medium transition-all hover:border-primary/50"
            >
              <MessageSquare size={16} />
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
