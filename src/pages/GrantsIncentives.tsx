import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { useContactForm } from "@/components/ContactFormProvider";

const grants = [
  {
    num: "1",
    title: "Community Development Grant – Medium Level",
    desc: "Supports commercial build-out and development within qualifying corridors.",
    link: "https://www.chicago.gov/city/en/sites/community-development-grant/home/medium_grants.html",
  },
  {
    num: "2",
    title: "Neighborhood Opportunity Fund (NOF)",
    desc: "Designed to stimulate commercial investment in priority neighborhood corridors.",
    link: "https://www.chicago.gov/city/en/sites/neighborhood-opportunity-fund/home.html",
  },
];

const GrantsIncentives = () => {
  const { openContactForm } = useContactForm();

  return (
  <main className="pt-20">
    <section className="py-20 bg-section-dark text-primary-foreground">
      <div className="container mx-auto px-4">
        <SectionHeading
          label="City of Chicago Business Programs"
          title="Grants & Incentives"
          subtitle="This grant-eligible site qualifies for major City of Chicago incentive programs supporting commercial development."
          light
        />
      </div>
    </section>

    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <p className="font-body text-muted-foreground text-center mb-12 leading-relaxed">
          This site aligns with two major City of Chicago grant programs
          applicable to qualifying commercial developments. Both programs
          evaluate project feasibility based on estimated construction costs and
          developer capacity. Grant amounts typically range from{" "}
          <strong className="text-foreground">$50K–$250K</strong> depending on
          project scope, timeline, and community impact. Grants range from
          $250,000 to $5M. CDG Medium caps @ $5M.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {grants.map((g, i) => (
            <motion.div
              key={g.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="border border-border rounded-lg p-8 bg-card hover:shadow-md transition-shadow"
            >
              <span className="font-display text-4xl font-bold text-primary/20">
                {g.num}
              </span>
              <h3 className="font-display text-xl font-bold text-card-foreground mt-2">
                {g.title}
              </h3>
              <p className="font-body text-muted-foreground text-sm mt-3 leading-relaxed">
                {g.desc}
              </p>
              <a
                href={g.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm text-primary hover:underline mt-4"
              >
                Official Link <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="font-body text-xs text-muted-foreground text-center mt-10">
          Grant approval subject to applicant eligibility and City review.
        </p>

        <div className="text-center mt-12">
          <p className="font-body text-muted-foreground mb-4">
            Early-stage cost estimation and developer partnership documentation
            strengthen grant applications.
          </p>
          <Button
            size="lg"
            onClick={openContactForm}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-body uppercase tracking-wider px-8"
          >
            Request Grant Discussion
          </Button>
        </div>
      </div>
    </section>
  </main>
  );
};

export default GrantsIncentives;
