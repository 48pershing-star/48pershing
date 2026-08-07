import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Building2, CheckCircle, MapPin, DollarSign, Shield, Users, Stethoscope, Scissors, UtensilsCrossed } from "lucide-react";
import { useContactForm } from "@/components/ContactFormProvider";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import heroImage from "@/assets/render-perspective.jpg";
import renderFront from "@/assets/render-front.jpg";
import renderLeft from "@/assets/render-left.jpg";
import renderRight from "@/assets/render-right.jpg";

const concepts = [
  {
    icon: Stethoscope,
    title: "Medical Professional Suites",
    desc: "Purpose-built for physicians, dentists, and therapy providers who want a premier corner location with by-right medical zoning.",
  },
  {
    icon: Scissors,
    title: "Salon Suites",
    desc: "Individual booth-rental studios with high street visibility, ideal for stylists, barbers, and beauty professionals seeking independence.",
  },
  {
    icon: UtensilsCrossed,
    title: "Shared Kitchen + Rooftop",
    desc: "Commercial kitchen and rooftop lounge concept, perfect for caterers, pop-ups, and event hosts in a high-traffic corridor.",
  },
];

const highlights = [
  { icon: Building2, title: "C1-3 Zoning", desc: "Build By Right — Immediate pathway" },
  { icon: Shield, title: "No Special Use Required", desc: "No zoning changes or entitlement risk" },
  { icon: MapPin, title: "31' Frontage × 80' Depth", desc: "Generous lot dimensions" },
  { icon: CheckCircle, title: "Signalized Hard Corner", desc: "High Visibility" },
  { icon: DollarSign, title: "City Incentive Programs", desc: "Grant eligible site" },
  { icon: Users, title: "Developer Partnership", desc: "Collaboration available via R&D Builders" },
];

const Index = () => {
  const { openContactForm } = useContactForm();

  return (
  <main>
    {/* Hero */}
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <motion.img
        src={heroImage}
        alt="48 E. Pershing Road aerial view"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.4, filter: "blur(10px)" }}
        animate={{ scale: 1.0, filter: "blur(0px)" }}
        transition={{ duration: 4, ease: "easeOut" }}
      />
      {/* Minimal overlay — image stays fully visible */}
      <div className="absolute inset-0 bg-black/15" />
      {/* Localized text backdrop — soft pill behind content only */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <div className="bg-black/40 backdrop-blur-[3px] rounded-2xl px-8 py-10 md:px-12 md:py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block mb-6"
        >
          <span className="font-body text-xs uppercase tracking-[0.25em] text-primary-foreground font-semibold bg-secondary/90 backdrop-blur-sm px-6 py-3 rounded">
            Build-To-Suit Opportunity · C1-3 Zoning · By-Right Development
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight"
        >
          48 E. Pershing Road
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="font-display text-xl md:text-2xl text-primary-foreground/90 mt-2"
        >
          A 31' x 80' site
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mt-4"
        >
          <span className="inline-block font-body text-base md:text-lg text-primary-foreground uppercase tracking-wider font-bold bg-primary/80 px-5 py-2 rounded">
            No Special Use Required
          </span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-body text-lg md:text-xl text-primary-foreground/80 mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          A prime signalized corner site with by-right commercial zoning, ready for your vision in one of Chicago's most historic and rapidly growing corridors.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link to="/development">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-sm uppercase tracking-wider px-8">
              Explore the Opportunity
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="border-2 border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground font-body text-sm uppercase tracking-wider px-8"
            onClick={openContactForm}>
            Learn More
          </Button>
        </motion.div>
        </div>
      </div>
    </section>

    {/* Perfect For – moved before Development Concepts */}
    <section className="py-16 bg-section-dark text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-4 max-w-5xl mx-auto mb-8">
          <span className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">Perfect For –</span>
          {["Medical", "Dental", "Therapy", "Retail", "Shared Kitchen", "Professional Office"].map((use) => (
            <span
              key={use}
              className="font-body text-base font-semibold border-2 border-primary/60 text-primary-foreground rounded-full px-6 py-2.5"
            >
              {use}
            </span>
          ))}
        </div>
        <p className="font-body text-center text-primary-foreground/70 text-base">
          Leverage our pre-entitled, grant-eligible, build-to-suit development opportunity.
        </p>
      </div>
    </section>

    {/* Explore Development Concepts – 3 Clickable Tiles */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading label="Explore" title="Development Concepts" />
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {concepts.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link to="/development" className="block group">
                <div className="border border-border rounded-lg p-8 bg-card hover:shadow-lg transition-all text-center h-full">
                  <c.icon className="text-primary mx-auto mb-4" size={36} />
                  <h3 className="font-display text-lg font-bold text-card-foreground">{c.title}</h3>
                  <p className="font-body text-muted-foreground text-sm mt-3 leading-relaxed">{c.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Why This Site Stands Out – 6 cards in 3x2 grid */}
    <section className="py-24 bg-muted">
      <div className="container mx-auto px-4">
        <SectionHeading
          label="The Opportunity"
          title="Why This Site Stands Out for Your Business?"
          subtitle="No zoning changes. No entitlement risk. Immediate development pathway."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-lg p-6 shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <item.icon className="text-primary mb-4" size={28} />
              <h3 className="font-display text-lg font-semibold text-card-foreground">{item.title}</h3>
              <p className="font-body text-muted-foreground mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Architectural Renders – hover to zoom */}
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          label="Architectural Concept"
          title="Building Renderings"
          subtitle="Pre-designed concept renderings for 48 E. Pershing Road"
        />
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Perspective – main render, capped height */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-lg overflow-hidden shadow-lg cursor-zoom-in group"
          >
            <div className="h-72 md:h-96 overflow-hidden">
              <img src={heroImage} alt="Perspective rendering" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <p className="font-body text-xs text-muted-foreground text-center py-3">Perspective View</p>
          </motion.div>
          {/* Front, Left, Right elevations */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { src: renderFront, label: "Front Elevation", delay: -20 },
              { src: renderLeft, label: "Left Elevation", delay: 0 },
              { src: renderRight, label: "Right Elevation", delay: 20 },
            ].map((img) => (
              <motion.div
                key={img.label}
                initial={{ opacity: 0, x: img.delay }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-lg overflow-hidden shadow-lg cursor-zoom-in group"
              >
                <div className="h-48 md:h-64 overflow-hidden">
                  <img src={img.src} alt={img.label} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <p className="font-body text-xs text-muted-foreground text-center py-3">{img.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-display text-3xl font-bold text-foreground mb-4">
          Ready to Explore?
        </h2>
        <p className="font-body text-muted-foreground mb-8 max-w-lg mx-auto">
          You bring the concept. We provide the land, zoning certainty, and construction execution capability.
        </p>
        <Link to="/development">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body uppercase tracking-wider px-8">
            View Development Options
          </Button>
        </Link>
      </div>
    </section>
  </main>
  );
};

export default Index;
