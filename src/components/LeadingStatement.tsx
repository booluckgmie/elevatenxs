import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Target, Shield, Radar } from "lucide-react";

const LeadingStatement = () => {
  const { t } = useLanguage();

  const cards = [
    { icon: BarChart3, labelKey: "leading.dataDriven", descKey: "leading.dataDrivenDesc" },
    { icon: Target, labelKey: "leading.resultsFocused", descKey: "leading.resultsFocusedDesc" },
    { icon: Shield, labelKey: "leading.riskManaged", descKey: "leading.riskManagedDesc" },
    { icon: BarChart3, labelKey: "leading.valueOptimization", descKey: "leading.valueOptimizationDesc" },
    { icon: Radar, labelKey: "leading.intelligenceDriven", descKey: "leading.intelligenceDrivenDesc" },
  ];

  return (
    <section className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              {t("leading.title")}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-base sm:text-lg">
              {t("leading.body")}
            </p>
            <Link to="/contact">
              <Button 
                size="lg" 
                className="group relative bg-purple-teal-gradient text-white font-heading font-semibold hover:opacity-90 w-full sm:w-auto overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  {t("leading.cta")}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                {/* Button Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </Link>
          </motion.div>

          {/* Right Content - Cards Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {cards.map((item, i) => (
              <div
                key={i}
                className="group relative last:col-span-2 rounded-xl border border-border bg-card p-4 sm:p-6 overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/20 hover:border-accent/30"
              >
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon Container with Animation */}
                <div className="relative z-10 mb-2 sm:mb-3">
                  <div className="inline-block transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                    <item.icon className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
                  </div>
                </div>

                <h4 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base relative z-10 transition-colors duration-300 group-hover:text-accent">
                  {t(item.labelKey)}
                </h4>
                
                <p className="text-xs sm:text-sm text-muted-foreground relative z-10 transition-opacity duration-300 group-hover:opacity-100">
                  {t(item.descKey)}
                </p>

                {/* Bottom Accent Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                
                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-accent/0 group-hover:border-accent/30 transition-all duration-300 rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-accent/0 group-hover:border-accent/30 transition-all duration-300 rounded-bl-xl" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LeadingStatement;