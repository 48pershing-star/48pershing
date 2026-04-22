import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContactForm } from "@/components/ContactFormProvider";
import logo from "@/assets/rd-builders-logo.jpg";

const navItems = [
  { label: "Overview", path: "/" },
  { label: "Development Options", path: "/development" },
  { label: "Grants & Incentives", path: "/grants" },
  { label: "Floor Plans", path: "/plans" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { openContactForm } = useContactForm();
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="R&D Builders" className="h-10 w-auto" />
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-body text-sm tracking-wide uppercase transition-colors ${
                location.pathname === item.path
                  ? "text-primary font-semibold"
                  : "text-secondary-foreground hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Button size="sm" onClick={openContactForm} className="font-body text-xs uppercase tracking-wider">
            Talk to Our Team
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-secondary-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-secondary border-t border-secondary-foreground/10 pb-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`block px-6 py-3 font-body text-sm tracking-wide uppercase ${
                location.pathname === item.path
                  ? "text-primary font-semibold"
                  : "text-secondary-foreground/70"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={() => { setOpen(false); openContactForm(); }}
            className="block px-6 py-3 font-body text-sm tracking-wide uppercase text-primary font-semibold"
          >
            Talk to Our Team
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
