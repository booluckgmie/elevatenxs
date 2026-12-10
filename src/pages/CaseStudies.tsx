import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { TrendingUp, Shield, Globe2, Radar } from "lucide-react";

const caseStudies = [
  { icon: Shield, num: 1 },
  { icon: TrendingUp, num: 2 },
  { icon: Globe2, num: 3 },
  { icon: Radar, num: 4 },
];

const CaseStudies = () => {
  const { t } = useLanguage();

  return (
    <>
      <section className="py-16 sm:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-accent font-heading font-semibold mb-3 text-sm tracking-wider uppercase">
              {t("nav.caseStudies")}
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground mb-4">
              {t("cases.headline")}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">{t("cases.body")}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group rounded-2xl border border-border bg-card p-5 sm:p-8 lg:p-12 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/20 relative"
            >
              {/* Gradient Background on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Header Section */}
              <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 relative z-10">
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <cs.icon className="h-5 w-5 sm:h-6 sm:w-6 text-accent group-hover:scale-125 transition-transform duration-300" />
                </div>
                <span className="text-sm font-semibold text-accent font-heading group-hover:text-accent/80 transition-colors duration-300">
                  {t("cases.caseStudy")} {cs.num}
                </span>
              </div>

              {/* Three Columns Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
                <div className="group/challenge">
                  <h3 className="font-heading font-semibold text-foreground mb-3 text-sm uppercase tracking-wider group-hover/challenge:text-accent transition-colors duration-300">
                    {t("cases.challenge")}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed group-hover/challenge:text-foreground/80 transition-colors duration-300">
                    {t(`cases.${cs.num}.challenge`)}
                  </p>
                  {/* Bottom accent bar for challenge section */}
                  <div className="h-0.5 w-0 bg-gradient-to-r from-transparent via-accent/30 to-transparent group-hover/challenge:w-full transition-all duration-500 mt-3" />
                </div>
                
                <div className="group/solution">
                  <h3 className="font-heading font-semibold text-foreground mb-3 text-sm uppercase tracking-wider group-hover/solution:text-accent transition-colors duration-300">
                    {t("cases.solution")}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed group-hover/solution:text-foreground/80 transition-colors duration-300">
                    {t(`cases.${cs.num}.solution`)}
                  </p>
                  {/* Bottom accent bar for solution section */}
                  <div className="h-0.5 w-0 bg-gradient-to-r from-transparent via-accent/30 to-transparent group-hover/solution:w-full transition-all duration-500 mt-3" />
                </div>
                
                <div className="group/results">
                  <h3 className="font-heading font-semibold text-foreground mb-3 text-sm uppercase tracking-wider group-hover/results:text-accent transition-colors duration-300">
                    {t("cases.results")}
                  </h3>
                  <p className="text-accent text-sm leading-relaxed font-medium group-hover/results:scale-105 transition-transform duration-300">
                    {t(`cases.${cs.num}.result`)}
                  </p>
                  {/* Bottom accent bar for results section */}
                  <div className="h-0.5 w-0 bg-gradient-to-r from-transparent via-accent/30 to-transparent group-hover/results:w-full transition-all duration-500 mt-3" />
                </div>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-accent/0 group-hover:border-accent/30 transition-all duration-300 rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-accent/0 group-hover:border-accent/30 transition-all duration-300 rounded-bl-2xl" />
              
              {/* FIXED: Bottom Accent Bar for entire card - changed to scale instead of translate */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default CaseStudies;