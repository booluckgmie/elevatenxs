import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { FileCheck, Handshake, Globe2, Radar, ArrowRight, CheckCircle } from "lucide-react";
import expansionImage from "@/assets/middle-east-expansion.jpg";

const operators = [
  "PETRONAS Carigali Iraq",
  "PETRONAS Carigali Brazil",
  "PETRONAS Carigali Suriname",
  "PETRONAS Carigali Turkmenistan",
  "PETRONAS Carigali Brunei",
  "PETRONAS Carigali Indonesia",
  "Saudi Aramco",
  "QatarEnergy",
  "PetroChina Iraq",
];

const licensingItems = [
  "services.licensing.item1",
  "services.licensing.item2",
  "services.licensing.item3",
  "services.licensing.item4",
  "services.licensing.item5",
];

const partnershipItems = [
  "services.partnership.item1",
  "services.partnership.item2",
  "services.partnership.item3",
  "services.partnership.item4",
  "services.partnership.item5",
];

const intelligenceItems = [
  "services.intelligence.item1",
  "services.intelligence.item2",
  "services.intelligence.item3",
  "services.intelligence.item4",
];

const Services = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* Hero */}
      <section className="py-16 sm:py-24 lg:py-32 bg-secondary">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-accent font-heading font-semibold mb-3 text-sm tracking-wider uppercase">
              {t("nav.services")}
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground mb-4">
              {t("services.title")}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              {t("services.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Licensing */}
      <section id="licensing" className="py-16 sm:py-24">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 sm:mb-6 group hover:scale-110 hover:bg-accent/20 transition-all duration-300">
              <FileCheck className="h-6 w-6 sm:h-7 sm:w-7 text-accent group-hover:scale-125 transition-transform duration-300" />
            </div>
            <p className="text-accent font-semibold text-sm mb-2">{t("services.licensing.tagline")}</p>
            <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-4">{t("services.licensing.title")}</h2>
            <p className="text-muted-foreground leading-relaxed mb-4 text-sm sm:text-base">{t("services.licensing.desc")}</p>
            <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">{t("services.licensing.detail")}</p>
            <Link to="/contact">
              <Button className="group relative bg-purple-teal-gradient text-white font-semibold hover:opacity-90 w-full sm:w-auto overflow-hidden">
                <span className="relative z-10 flex items-center">
                  {t("services.licensing.cta")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group bg-secondary rounded-2xl p-6 sm:p-10 hover:shadow-xl hover:shadow-accent/10 hover:border-accent/20 border border-transparent transition-all duration-300"
          >
            <h3 className="font-heading font-semibold text-foreground mb-5 sm:mb-6 group-hover:text-accent transition-colors duration-300">
              {t("services.licensing.included")}
            </h3>
            {licensingItems.map((key, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group/item flex items-center gap-3 mb-3 sm:mb-4 p-2 rounded-lg hover:bg-accent/5 transition-all duration-300"
              >
                <div className="h-5 w-5 rounded-full bg-accent/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-5 w-5 text-accent group-hover/item:scale-125 transition-transform duration-300" />
                </div>
                <span className="text-muted-foreground text-sm group-hover/item:text-foreground/80 transition-colors duration-300">
                  {t(key)}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partnership */}
      <section id="partnership" className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 group bg-card rounded-2xl p-6 sm:p-10 border border-border hover:shadow-xl hover:shadow-accent/10 hover:border-accent/20 transition-all duration-300"
          >
            <h3 className="font-heading font-semibold text-foreground mb-5 sm:mb-6 group-hover:text-accent transition-colors duration-300">
              {t("services.partnership.approach")}
            </h3>
            {partnershipItems.map((key, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group/item flex items-center gap-3 mb-3 sm:mb-4 p-2 rounded-lg hover:bg-accent/5 transition-all duration-300"
              >
                <div className="h-5 w-5 rounded-full bg-accent/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-5 w-5 text-accent group-hover/item:scale-125 transition-transform duration-300" />
                </div>
                <span className="text-muted-foreground text-sm group-hover/item:text-foreground/80 transition-colors duration-300">
                  {t(key)}
                </span>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 sm:mb-6 group hover:scale-110 hover:bg-accent/20 transition-all duration-300">
              <Handshake className="h-6 w-6 sm:h-7 sm:w-7 text-accent group-hover:scale-125 transition-transform duration-300" />
            </div>
            <p className="text-accent font-semibold text-sm mb-2">{t("services.partnership.tagline")}</p>
            <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-4">{t("services.partnership.title")}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">{t("services.partnership.desc")}</p>
            <Link to="/contact">
              <Button className="group relative bg-purple-teal-gradient text-white font-semibold hover:opacity-90 w-full sm:w-auto overflow-hidden">
                <span className="relative z-10 flex items-center">
                  {t("services.partnership.cta")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Expansion */}
      <section id="expansion" className="py-16 sm:py-24">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-10 lg:mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 sm:mb-6 group hover:scale-110 hover:bg-accent/20 transition-all duration-300">
                <Globe2 className="h-6 w-6 sm:h-7 sm:w-7 text-accent group-hover:scale-125 transition-transform duration-300" />
              </div>
              <p className="text-accent font-semibold text-sm mb-2">{t("services.expansion.tagline")}</p>
              <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-4">{t("services.expansion.title")}</h2>
              <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">{t("services.expansion.desc")}</p>
              <Link to="/contact">
                <Button className="group relative bg-purple-teal-gradient text-white font-semibold hover:opacity-90 w-full sm:w-auto overflow-hidden">
                  <span className="relative z-10 flex items-center">
                    {t("services.expansion.cta")}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <img 
                src={expansionImage} 
                alt="Middle East cityscape" 
                className="rounded-2xl shadow-lg w-full object-cover aspect-video group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group bg-secondary rounded-2xl p-6 sm:p-10 hover:shadow-xl hover:shadow-accent/10 hover:border-accent/20 border border-transparent transition-all duration-300"
          >
            <h3 className="font-heading font-semibold text-foreground mb-5 sm:mb-6 group-hover:text-accent transition-colors duration-300">
              {t("services.expansion.operators")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
              {operators.map((op, i) => (
                <motion.div
                  key={op}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group/item flex items-center gap-2 p-2 rounded-lg hover:bg-accent/5 transition-all duration-300"
                >
                  <div className="h-4 w-4 rounded-full bg-accent/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                    <CheckCircle className="h-4 w-4 text-accent group-hover/item:scale-125 transition-transform duration-300" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover/item:text-foreground/80 transition-colors duration-300">
                    {op}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intelligence */}
      <section id="intelligence" className="py-16 sm:py-24 bg-secondary">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 group bg-card rounded-2xl p-6 sm:p-10 border border-border hover:shadow-xl hover:shadow-accent/10 hover:border-accent/20 transition-all duration-300"
          >
            <h3 className="font-heading font-semibold text-foreground mb-5 sm:mb-6 group-hover:text-accent transition-colors duration-300">
              {t("services.intelligence.approach")}
            </h3>
            {intelligenceItems.map((key, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group/item flex items-center gap-3 mb-3 sm:mb-4 p-2 rounded-lg hover:bg-accent/5 transition-all duration-300"
              >
                <div className="h-5 w-5 rounded-full bg-accent/10 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                  <CheckCircle className="h-5 w-5 text-accent group-hover/item:scale-125 transition-transform duration-300" />
                </div>
                <span className="text-muted-foreground text-sm group-hover/item:text-foreground/80 transition-colors duration-300">
                  {t(key)}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 sm:mb-6 group hover:scale-110 hover:bg-accent/20 transition-all duration-300">
              <Radar className="h-6 w-6 sm:h-7 sm:w-7 text-accent group-hover:scale-125 transition-transform duration-300" />
            </div>
            <p className="text-accent font-semibold text-sm mb-2">{t("services.intelligence.tagline")}</p>
            <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-4">{t("services.intelligence.title")}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">{t("services.intelligence.desc")}</p>
            <Link to="/contact">
              <Button className="group relative bg-purple-teal-gradient text-white font-semibold hover:opacity-90 w-full sm:w-auto overflow-hidden">
                <span className="relative z-10 flex items-center">
                  {t("services.intelligence.cta")}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;