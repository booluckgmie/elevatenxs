import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Mail, Phone, Send, CheckCircle, User, Building, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "", website: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: t("contact.requiredFields"), variant: "destructive" });
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSubmitted(true);
      toast({ title: t("contact.sent") });
    } catch {
      toast({ title: t("contact.error"), variant: "destructive" });
    } finally {
      setSending(false);
    }
  };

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
              {t("nav.contact")}
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground mb-4">
              {t("contact.headline")}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">{t("contact.body")}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 15 }}
                >
                  <CheckCircle className="h-16 w-16 text-accent mb-6" />
                </motion.div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{t("contact.sent")}</h3>
                <p className="text-muted-foreground">We'll get back to you soon!</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot: hidden from people, filled in by bots */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                {/* Name Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="group"
                >
                  <label className="text-sm font-medium text-foreground mb-2 block flex items-center gap-2">
                    <User className="h-4 w-4 text-accent" />
                    {t("contact.name")} *
                  </label>
                  <div className="relative">
                    <Input 
                      value={form.name} 
                      onChange={(e) => setForm({ ...form, name: e.target.value })} 
                      maxLength={100} 
                      required 
                      className="pl-10 group-hover:border-accent/50 transition-colors duration-300"
                    />
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                </motion.div>

                {/* Email Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="group"
                >
                  <label className="text-sm font-medium text-foreground mb-2 block flex items-center gap-2">
                    <Mail className="h-4 w-4 text-accent" />
                    {t("contact.email")} *
                  </label>
                  <div className="relative">
                    <Input 
                      type="email" 
                      value={form.email} 
                      onChange={(e) => setForm({ ...form, email: e.target.value })} 
                      maxLength={255} 
                      required 
                      className="pl-10 group-hover:border-accent/50 transition-colors duration-300"
                    />
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                </motion.div>

                {/* Company Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="group"
                >
                  <label className="text-sm font-medium text-foreground mb-2 block flex items-center gap-2">
                    <Building className="h-4 w-4 text-accent" />
                    {t("contact.company")}
                  </label>
                  <div className="relative">
                    <Input 
                      value={form.company} 
                      onChange={(e) => setForm({ ...form, company: e.target.value })} 
                      maxLength={100} 
                      className="pl-10 group-hover:border-accent/50 transition-colors duration-300"
                    />
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                </motion.div>

                {/* Message Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="group"
                >
                  <label className="text-sm font-medium text-foreground mb-2 block flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-accent" />
                    {t("contact.message")} *
                  </label>
                  <div className="relative">
                    <Textarea 
                      value={form.message} 
                      onChange={(e) => setForm({ ...form, message: e.target.value })} 
                      rows={5} 
                      maxLength={1000} 
                      required 
                      className="pl-10 group-hover:border-accent/50 transition-colors duration-300"
                    />
                    <MessageSquare className="absolute left-3 top-4 h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={sending}
                    className="group relative w-full bg-purple-teal-gradient text-white font-heading font-semibold hover:opacity-90 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center">
                      <Send className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                      {t("contact.send")}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Button>
                </motion.div>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group bg-secondary rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:shadow-accent/10 hover:border-accent/20 border border-transparent transition-all duration-300"
            >
              <h3 className="font-heading font-semibold text-foreground mb-6 group-hover:text-accent transition-colors duration-300">
                {t("contact.directTitle")}
              </h3>
              <div className="space-y-6">
                {/* Farizzul */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="group/person p-4 rounded-xl hover:bg-accent/5 transition-all duration-300"
                >
                  <p className="font-semibold text-foreground mb-2 group-hover/person:text-accent transition-colors duration-300">Farizzul</p>
                  <a 
                    href="tel:+60138444812" 
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-1 group/link"
                  >
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center group-hover/link:scale-110 group-hover/link:bg-accent/20 transition-all duration-300">
                      <Phone className="h-4 w-4 text-accent group-hover/link:scale-125 transition-transform duration-300" />
                    </div>
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300">013-844 4812</span>
                  </a>
                  <a 
                    href="mailto:farizzulsarifin@elevatenxs.com" 
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors group/link"
                  >
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center group-hover/link:scale-110 group-hover/link:bg-accent/20 transition-all duration-300">
                      <Mail className="h-4 w-4 text-accent group-hover/link:scale-125 transition-transform duration-300" />
                    </div>
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300">farizzulsarifin@elevatenxs.com</span>
                  </a>
                </motion.div>

                {/* Khairulanwar */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="group/person p-4 rounded-xl hover:bg-accent/5 transition-all duration-300"
                >
                  <p className="font-semibold text-foreground mb-2 group-hover/person:text-accent transition-colors duration-300">Khairulanwar</p>
                  <a 
                    href="tel:+60135135617" 
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-1 group/link"
                  >
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center group-hover/link:scale-110 group-hover/link:bg-accent/20 transition-all duration-300">
                      <Phone className="h-4 w-4 text-accent group-hover/link:scale-125 transition-transform duration-300" />
                    </div>
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300">013-513 5617</span>
                  </a>
                  <a 
                    href="mailto:khairulanwar@elevatenxs.com" 
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors group/link"
                  >
                    <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center group-hover/link:scale-110 group-hover/link:bg-accent/20 transition-all duration-300">
                      <Mail className="h-4 w-4 text-accent group-hover/link:scale-125 transition-transform duration-300" />
                    </div>
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300">khairulanwar@elevatenxs.com</span>
                  </a>
                </motion.div>
              </div>

              {/* Bottom Accent Bar */}
              <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent transition-all duration-500 mt-6" />
            </motion.div>

            {/* Additional Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group bg-card rounded-2xl p-6 sm:p-8 border border-border hover:shadow-xl hover:shadow-accent/10 hover:border-accent/20 transition-all duration-300"
            >
              <h3 className="font-heading font-semibold text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
                Quick Response
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                We typically respond within 24 hours during business days.
              </p>
              <div className="flex items-center gap-2 text-sm text-accent">
                <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span className="group-hover:translate-x-1 transition-transform duration-300">Available Monday - Friday, 9AM - 6PM</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Contact;