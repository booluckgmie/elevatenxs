import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import logo from "@/assets/elevatenexuslogo.png";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 bg-primary text-primary-foreground">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <img src={logo} alt="Elevate Nexus Solutions" className="h-10 w-auto" />
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              {t("footer.brandDesc")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-3">{t("footer.quickLinks")}</h4>
            <nav className="flex flex-col gap-1.5">
              {[
                { label: t("nav.home"), path: "/" },
                { label: t("nav.about"), path: "/about" },
                { label: t("nav.services"), path: "/services" },
                { label: t("nav.caseStudies"), path: "/case-studies" },
                { label: t("nav.contact"), path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm mb-3">{t("footer.contact")}</h4>
            <div className="space-y-3">
              <div className="space-y-1">
                <p className="font-medium text-primary-foreground text-sm">Farizzul</p>
                <div className="flex flex-col gap-1">
                  <a 
                    href="tel:+60138444812" 
                    className="flex items-center gap-1.5 text-xs text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    <Phone className="h-3 w-3" /> 013-844 4812
                  </a>
                  <a 
                    href="mailto:farizzulsarifin@elevatenxs.com" 
                    className="flex items-center gap-1.5 text-xs text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    <Mail className="h-3 w-3" /> farizzulsarifin@elevatenxs.com
                  </a>
                </div>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-primary-foreground text-sm">Khairulanwar</p>
                <div className="flex flex-col gap-1">
                  <a 
                    href="tel:+60135135617" 
                    className="flex items-center gap-1.5 text-xs text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    <Phone className="h-3 w-3" /> 013-513 5617
                  </a>
                  <a 
                    href="mailto:khairulanwar@elevatenxs.com" 
                    className="flex items-center gap-1.5 text-xs text-primary-foreground/70 hover:text-accent transition-colors"
                  >
                    <Mail className="h-3 w-3" /> khairulanwar@elevatenxs.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/10 mt-6 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Elevate Nexus Solutions. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;