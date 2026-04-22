import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import medicalImg from "@/assets/concept-medical.jpg";
import wellnessImg from "@/assets/concept-wellness.jpg";
import kitchenImg from "@/assets/concept-kitchen.jpg";

const concepts = [
  {
    num: "01",
    title: "Medical Professional Suites",
    desc: "Designed for independent practitioners or multi-provider groups seeking a high-visibility corner presence without zoning uncertainty. Multiple permitted building designs are available. Build-to-suit customization available through R&D Builders.",
    img: medicalImg,
  },
  {
    num: "02",
    title: "Wellness or Salon Suites",
    desc: "Flexible interior layouts that support multi-tenant suites with strong street frontage and signage visibility.",
    img: wellnessImg,
  },
  {
    num: "03",
    title: "Shared Kitchen + Rooftop",
    desc: "Urban hospitality-forward concept leveraging corner exposure and neighborhood traffic patterns.",
    img: kitchenImg,
  },
];

const permitted = [
  "Medical & Dental Offices",
  "Therapy & Behavioral Health",
  "Specialty Clinics",
  "Professional Offices",
  "Med Spa & Wellness",
  "Retail Concepts",
  "Primary Care Practices",
  "Shared Kitchen / Food Concepts",
];

const structures = [
  { title: "Ground Lease", desc: "Flexible land access structure" },
  { title: "Build-to-Suit Construction", desc: "Custom development execution" },
  { title: "Developer Collaboration", desc: "Via R&D Builders" },
];

const DevelopmentOptions = () => (
  <main className="pt-20">
    {/* Header */}
    <section className="py-20 bg-section-dark text-primary-foreground">
      <div className="container mx-auto px-4">
        <SectionHeading
          label="Pre-Entitled Site · C1-3 Commercial Zoning"
          title="Development Options"
          subtitle="No special use required. Multiple permitted building designs available with build-to-suit customization through R&D."
          light
        />
      </div>
    </section>

    {/* Development Flexibility + Structures */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading label="Development Flexibility" title="Development Flexibility" />
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {structures.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-8 border border-border rounded-lg bg-card"
            >
              <h4 className="font-display text-lg font-semibold text-card-foreground">{s.title}</h4>
              <p className="font-body text-muted-foreground text-sm mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <p className="font-body text-center text-muted-foreground max-w-2xl mx-auto">
          Multiple permitted building designs are available. Build-to-suit customization available through R&D.
        </p>
        <div className="text-center mt-6">
          <p className="font-body text-foreground font-semibold mb-2">You bring the concept.</p>
          <p className="font-body text-muted-foreground">
            We provide the land, zoning certainty, and construction execution capability.
          </p>
        </div>
        <div className="text-center mt-8">
          <Link to="/plans">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body uppercase tracking-wider px-8">
              Request Concept Review
            </Button>
          </Link>
        </div>
      </div>
    </section>

    {/* Permitted Uses */}
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <SectionHeading label="C1-3 Zoning" title="Permitted Uses Include" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {permitted.map((use, i) => (
            <motion.div
              key={use}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border"
            >
              <span className="font-body text-xs text-primary font-bold">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-body text-sm text-card-foreground">{use}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Concept Options */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading label="Concept Options" title="Concept Options" />
        <div className="grid md:grid-cols-3 gap-8">
          {concepts.map((c, i) => (
            <motion.div
              key={c.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm hover:shadow-lg transition-all"
            >
              <div className="overflow-hidden h-52">
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <span className="font-body text-xs text-primary font-semibold">{c.num}</span>
                <h3 className="font-display text-xl font-bold text-card-foreground mt-1">{c.title}</h3>
                <p className="font-body text-muted-foreground text-sm mt-3 leading-relaxed">{c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link to="/plans">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body uppercase tracking-wider px-8">
              Request Concept Review
            </Button>
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default DevelopmentOptions;
