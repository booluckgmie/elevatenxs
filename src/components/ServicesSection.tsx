import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { FileCheck, Handshake, Globe2, Radar, ArrowRight } from "lucide-react";

const services = [
  {
    icon: FileCheck,
    titleKey: "services.licensing.title",
    taglineKey: "services.licensing.tagline",
    descKey: "services.licensing.desc",
    ctaKey: "services.licensing.cta",
  },
  {
    icon: Handshake,
    titleKey: "services.partnership.title",
    taglineKey: "services.partnership.tagline",
    descKey: "services.partnership.desc",
    ctaKey: "services.partnership.cta",
  },
  {
    icon: Globe2,
    titleKey: "services.expansion.title",
    taglineKey: "services.expansion.tagline",
    descKey: "services.expansion.desc",
    ctaKey: "services.expansion.cta",
  },
  {
    icon: Radar,
    titleKey: "services.intelligence.title",
    taglineKey: "services.intelligence.tagline",
    descKey: "services.intelligence.descHome",
    ctaKey: "services.intelligence.homeCta",
  },
];

const ServicesSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            {t("services.title")}
          </h2>
          <div className="w-16 h-1 bg-purple-teal-gradient mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ 
                scale: 1.03,
                y: -5,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="group relative rounded-2xl border border-border bg-card p-5 sm:p-8 overflow-hidden transition-all duration-300"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon Container - Using original purple-teal gradient */}
              <div className="relative h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-purple-teal-gradient transition-all duration-300">
                <service.icon className="h-6 w-6 sm:h-7 sm:w-7 text-accent group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Tagline */}
              <p className="text-sm font-semibold text-accent mb-2 font-heading group-hover:text-accent/80 transition-colors duration-300">
                {t(service.taglineKey)}
              </p>

              {/* Title */}
              <h3 className="font-heading text-xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
                {t(service.titleKey)}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 group-hover:text-foreground/80 transition-colors duration-300">
                {t(service.descKey)}
              </p>

              {/* CTA Button */}
              <Link to="/services">
                <Button variant="ghost" className="group/btn relative px-3 py-1.5 h-auto text-accent hover:text-white hover:bg-accent font-semibold text-sm rounded-md overflow-hidden">
                  <span className="relative z-10 flex items-center">
                    {t(service.ctaKey)}
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </span>
                  {/* Button Hover Effect */}
                  <div className="absolute inset-0 bg-accent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                </Button>
              </Link>

              {/* Bottom Accent Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              
              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-accent/0 group-hover:border-accent/30 transition-all duration-300 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-accent/0 group-hover:border-accent/30 transition-all duration-300 rounded-bl-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;