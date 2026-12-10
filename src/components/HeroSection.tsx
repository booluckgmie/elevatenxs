import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-oil-gas.jpg";
import { useRef } from "react";

const FloatingParticle = ({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-purple/20 blur-sm"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{
      y: [0, -30, 0],
      opacity: [0.2, 0.6, 0.2],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 4 + Math.random() * 3,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const particles = [
  { delay: 0, x: "10%", y: "20%", size: 6 },
  { delay: 0.5, x: "80%", y: "30%", size: 8 },
  { delay: 1, x: "25%", y: "70%", size: 5 },
  { delay: 1.5, x: "65%", y: "15%", size: 10 },
  { delay: 2, x: "90%", y: "60%", size: 7 },
  { delay: 0.8, x: "45%", y: "80%", size: 4 },
  { delay: 1.2, x: "15%", y: "50%", size: 9 },
  { delay: 0.3, x: "70%", y: "75%", size: 6 },
  { delay: 1.8, x: "50%", y: "25%", size: 5 },
  { delay: 2.2, x: "35%", y: "45%", size: 8 },
];

const HeroSection = () => {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.75, 0.95]);

  const headlineWords = t("hero.headline").split(" ");

  return (
    <section ref={ref} className="relative min-h-[75vh] sm:min-h-[80vh] flex items-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <motion.img
          src={heroImage}
          alt="Offshore oil platform at sunset"
          className="w-full h-[120%] object-cover"
          loading="eager"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
        />
      </motion.div>

      {/* Animated Gradient Overlay */}
      <motion.div
        className="absolute inset-0 bg-navy-gradient"
        style={{ opacity: overlayOpacity }}
      />

      {/* Purple/Teal Cinematic Glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="absolute top-0 left-0 w-[50%] h-[60%] bg-purple/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[50%] bg-teal/10 blur-[100px] rounded-full" />
      </motion.div>

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Subtle scan line effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)",
      }} />

      {/* Content */}
      <div className="container relative mx-auto px-5 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Accent line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 64, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-purple-teal-gradient rounded-full mb-8"
          />

          {/* Headline — word-by-word reveal */}
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-white mb-6">
            {headlineWords.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.3em]"
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + i * 0.08,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-base sm:text-lg lg:text-xl text-white/70 mb-10 max-w-2xl leading-relaxed"
          >
            {t("hero.subheadline")}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-purple-teal-gradient text-white font-heading font-semibold text-sm sm:text-base px-8 py-6 hover:opacity-90 transition-all shadow-[0_0_30px_-5px_hsl(var(--purple)/0.4)] hover:shadow-[0_0_40px_-5px_hsl(var(--purple)/0.6)] w-full sm:w-auto"
              >
                {t("hero.cta")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white bg-white/10 hover:bg-white/20 font-heading font-medium text-sm sm:text-base px-8 py-6 backdrop-blur-sm w-full sm:w-auto"
              >
                {t("services.title")}
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          <motion.div
            className="w-5 h-9 rounded-full border-2 border-white/30 flex justify-center pt-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 rounded-full bg-white/60"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
