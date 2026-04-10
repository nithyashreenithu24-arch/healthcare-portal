import { useGetClinicInfo } from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import { ExternalLink, Heart, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const { data: clinic } = useGetClinicInfo();
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Heart className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground tracking-tight">
                Health<span className="text-primary">Portal</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {clinic?.tagline ?? "Your path to better health starts here."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", to: "/" },
                { label: "Health Tips", to: "/health-tips" },
                { label: "Our Doctors", to: "/doctors" },
                { label: "Appointments", to: "/appointments" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://www.who.int/health-topics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1"
                >
                  WHO Resources <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
              Services
            </h3>
            <ul className="space-y-2.5">
              {(
                clinic?.services ?? [
                  "General Practice",
                  "Cardiology",
                  "Neurology",
                  "Pediatrics",
                ]
              )
                .slice(0, 5)
                .map((service) => (
                  <li key={service}>
                    <span className="text-sm text-muted-foreground">
                      {service}
                    </span>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  {clinic?.address ?? "123 Wellness Drive, San Francisco, CA"}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={`tel:${clinic?.phone ?? "+15551234567"}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  {clinic?.phone ?? "+1 (555) 123-4567"}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={`mailto:${clinic?.email ?? "contact@healthportal.io"}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  {clinic?.email ?? "contact@healthportal.io"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground">
            Personalized care with compassionate professionals.
          </p>
        </div>
      </div>
    </footer>
  );
}
