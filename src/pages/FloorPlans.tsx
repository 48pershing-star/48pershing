import { motion } from "framer-motion";
import { Lock, Shield, FileText, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { useContactForm } from "@/components/ContactFormProvider";

const plans = [
  { title: "Professional Office Suites", status: "Floor Plan Available" },
  { title: "Wellness Suites", status: "Floor Plan Available" },
  { title: "Shared Kitchen Concept", status: "Floor Plan Available" },
];

const FloorPlans = () => {
  const { openContactForm } = useContactForm();

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <main className="pt-20" onContextMenu={handleContextMenu}>
      <section className="py-20 bg-section-dark text-primary-foreground">
        <div className="container mx-auto px-4">
          <SectionHeading
            label="Architectural Concepts · View Only"
            title="Conceptual Floor Plans"
            subtitle="Detailed architectural drawings are available upon executed NDA. All plans are watermarked and distribution-restricted."
            light
          />
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Plan tiles */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {plans.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-border rounded-lg overflow-hidden bg-card cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="h-48 bg-muted flex flex-col items-center justify-center gap-3">
                  <Lock className="text-muted-foreground" size={32} />
                  <span className="font-body text-xs text-muted-foreground uppercase tracking-wider">NDA Required</span>
                </div>
                <div className="p-5 text-center">
                  <h4 className="font-display text-base font-semibold text-card-foreground">{p.title}</h4>
                  <p className="font-body text-xs text-muted-foreground mt-1">{p.status}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="font-body text-sm text-muted-foreground text-center mb-4">
            Click tiles to view floor plans (watermarked, view-only)
          </p>

          <p className="font-body text-xs text-muted-foreground/70 text-center italic mb-16">
            Medical suite layouts can be provided upon request for qualified healthcare tenants.
          </p>

          {/* Security & Document info */}
          <div className="bg-muted rounded-lg p-8 space-y-6">
            <div className="flex items-start gap-4">
              <FileText className="text-primary mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-display text-lg font-semibold text-foreground">Document Format</h4>
                <p className="font-body text-sm text-muted-foreground mt-2">
                  All displayed floor plans should be flattened JPG/PNG files with watermark: <em>"Conceptual – Not for Distribution"</em>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Shield className="text-primary mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-display text-lg font-semibold text-foreground">Security</h4>
                <p className="font-body text-sm text-muted-foreground mt-2">
                  Disable right-click download functionality via website script.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-6 flex items-start gap-4">
              <AlertTriangle className="text-primary mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="font-display text-lg font-semibold text-foreground">Legal Disclaimer</h4>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mt-2">
                  All plans are conceptual. Final design subject to architectural, engineering, and municipal review. Distribution restricted.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              onClick={openContactForm}
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-body uppercase tracking-wider px-8"
            >
              Request NDA for Detailed Plans
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FloorPlans;
