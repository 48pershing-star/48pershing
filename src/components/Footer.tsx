import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useContactForm } from "@/components/ContactFormProvider";

const Footer = () => {
  const { openContactForm } = useContactForm();

  return (
    <footer className="bg-secondary text-secondary-foreground/60 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-primary-foreground font-display text-lg mb-3">48 E. Pershing Road</h4>
            <p className="font-body text-sm leading-relaxed">
              A prime signalized corner site with by-right C1-3 commercial zoning in one of Chicago's most historic corridors.
            </p>
          </div>
          <div>
            <h4 className="text-primary-foreground font-display text-lg mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2 font-body text-sm">
              <Link to="/" className="hover:text-primary transition-colors">Overview</Link>
              <Link to="/development" className="hover:text-primary transition-colors">Development Options</Link>
              <Link to="/grants" className="hover:text-primary transition-colors">Grants & Incentives</Link>
              <Link to="/plans" className="hover:text-primary transition-colors">Floor Plans</Link>
            </div>
          </div>
          <div>
            <h4 className="text-primary-foreground font-display text-lg mb-3">Developer Partner</h4>
            <p className="font-body text-sm leading-relaxed mb-4">
              R&D Builders<br />
              {/* Build-to-suit construction execution */}
            </p>
            <Button size="sm" onClick={openContactForm} className="font-body text-xs uppercase tracking-wider">
              Learn More
            </Button>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/10 pt-6 text-center font-body text-xs">
          <p>© {new Date().getFullYear()} R&D Builders. All rights reserved.</p>
          <p className="mt-1">All plans are conceptual. Final design subject to architectural, engineering, and municipal review.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
