import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Award, Users, Lightbulb } from "lucide-react";
import aboutImage from "@/assets/about-team.jpg";

const About = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Award, titleKey: "about.expertise", descKey: "about.expertiseDesc" },
    { icon: Lightbulb, titleKey: "about.tailored", descKey: "about.tailoredDesc" },
    { icon: Users, titleKey: "about.partnership", descKey: "about.partnershipDesc" },
  ];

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
              {t("nav.about")}
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground mb-4">
              {t("about.headline")}
            </h1>
            <p className="font-heading text-lg sm:text-xl text-muted-foreground">
              {t("about.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group"
          >
            <img
              src={aboutImage}
              alt="Elevate Nexus Solutions team meeting"
              className="rounded-2xl shadow-lg w-full object-cover aspect-[4/3] sm:aspect-square group-hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg mb-8 sm:mb-10">
              {t("about.body")}
            </p>

            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-6 sm:mb-8">
              {t("about.whyTitle")}
            </h2>

            <div className="space-y-5 sm:space-y-6">
              {values.map((v, i) => (
                <motion.div
                  key={v.titleKey}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex gap-4 p-4 rounded-xl hover:bg-accent/5 transition-all duration-300"
                >
                  <div className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-xl bg-accent/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-300">
                    <v.icon className="h-5 w-5 sm:h-6 sm:w-6 text-accent group-hover:scale-125 transition-transform duration-300" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
                      {t(v.titleKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                      {t(v.descKey)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;