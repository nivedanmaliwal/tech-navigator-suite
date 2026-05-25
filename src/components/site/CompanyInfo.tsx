import { Section } from "./Section";

export function CompanyInfo() {
  return (
    <Section
      id="company"
      eyebrow="Company Information"
      title={<>Registered & Operationally Structured</>}
      description="Auto Pilot Tech And Innovation Consultancy Private Limited is a registered Indian private limited company established in 2021."
    >
      <div className="glass rounded-2xl p-8 text-sm text-muted-foreground">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <strong className="text-foreground">Company Name:</strong><br />
            Auto Pilot Tech And Innovation Consultancy Private Limited
          </div>

          <div>
            <strong className="text-foreground">Established:</strong><br />
            2021
          </div>

          <div>
            <strong className="text-foreground">Business Type:</strong><br />
            Technology Staffing & Consulting
          </div>

          <div>
            <strong className="text-foreground">Operational Focus:</strong><br />
            Technology Recruitment & Workforce Solutions
          </div>
        </div>
      </div>
    </Section>
  );
}