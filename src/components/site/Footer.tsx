import { Linkedin, Twitter, Github, Mail } from "lucide-react";

import logo from "@/assets/tech_connect-removebg-preview copy.png";
export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <img
                src={logo}
                alt="Auto Pilot Tech"
                className="h-10 w-auto object-contain"
              />
              <span className="text-base font-semibold tracking-tight">Auto Pilot Tech</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Technology staffing, workforce solutions, and operational consulting for businesses focused on scalable growth and reliable execution.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { href: "#about", label: "About" },
                { href: "#services", label: "Services" },
                { href: "#why", label: "Why Us" },
                { href: "#contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Staffing Focus
            </h4>

            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>Technology Staffing</li>
              <li>Contract Hiring</li>
              <li>Permanent Recruitment</li>
              <li>Vendor Coordination</li>
              <li>Talent Pipeline Support</li>
              <li>Operational Hiring Assistance</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Business Information
            </h4>

            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <p>
                Auto Pilot Tech And Innovation Consultancy Private Limited
              </p>

              <p>
                Established in 2021
              </p>

              <a
                href="https://maps.google.com/?q=Swojas+House+Prabhat+Road+Pune"
                target="_blank"
                rel="noreferrer"
                className="block transition-colors hover:text-foreground"
              >
                401, 4th Floor, Swojas House,
                <br />
                Prabhat Road, Pune,
                <br />
                Maharashtra 411004
              </a>

              <a
                href="mailto:info@autopilottech.in"
                className="block transition-colors hover:text-foreground"
              >
                info@autopilottech.in
              </a>

              <a
                href="tel:+91918949438748"
                className="block transition-colors hover:text-foreground"
              >
                +91 918949438748
              </a>

              <p>
                CIN: U72900RJ2021PTC075590
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="uppercase tracking-wider">
            © {new Date().getFullYear()} Auto Pilot Tech and Innovation Consultancy Private Limited
          </p>
          <p>
            Established in 2021 • All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
