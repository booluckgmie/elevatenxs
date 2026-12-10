import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ArrowUpRight, FileCheck, Handshake, Globe2, Shield, TrendingUp, Info, Home, Phone, CornerDownLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

interface SearchResult {
  title: string;
  description: string;
  path: string;
  section?: string;
  icon: React.ElementType;
}

const useSearchIndex = () => {
  const { t } = useLanguage();

  return useMemo<SearchResult[]>(() => [
    { title: t("hero.headline"), description: t("hero.subheadline"), path: "/", section: t("nav.home"), icon: Home },
    { title: t("leading.title"), description: t("leading.body"), path: "/", section: t("nav.home"), icon: Home },
    { title: t("services.licensing.title"), description: t("services.licensing.desc"), path: "/services#licensing", section: t("nav.services"), icon: FileCheck },
    { title: t("services.partnership.title"), description: t("services.partnership.desc"), path: "/services#partnership", section: t("nav.services"), icon: Handshake },
    { title: t("services.expansion.title"), description: t("services.expansion.desc"), path: "/services#expansion", section: t("nav.services"), icon: Globe2 },
    { title: t("about.headline"), description: t("about.body"), path: "/about", section: t("nav.about"), icon: Info },
    { title: t("about.expertise"), description: t("about.expertiseDesc"), path: "/about", section: t("nav.about"), icon: Info },
    { title: t("about.tailored"), description: t("about.tailoredDesc"), path: "/about", section: t("nav.about"), icon: Info },
    { title: `${t("cases.caseStudy")} 1`, description: t("cases.1.challenge"), path: "/case-studies", section: t("nav.caseStudies"), icon: Shield },
    { title: `${t("cases.caseStudy")} 2`, description: t("cases.2.challenge"), path: "/case-studies", section: t("nav.caseStudies"), icon: TrendingUp },
    { title: `${t("cases.caseStudy")} 3`, description: t("cases.3.challenge"), path: "/case-studies", section: t("nav.caseStudies"), icon: Globe2 },
    { title: t("contact.headline"), description: t("contact.body"), path: "/contact", section: t("nav.contact"), icon: Phone },
  ], [t]);
};

const SearchModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { t } = useLanguage();
  const searchIndex = useSearchIndex();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.section?.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query, searchIndex]);

  const handleSelect = useCallback((path: string) => {
    const [route, hash] = path.split("#");
    navigate(route);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
    setQuery("");
    onClose();
  }, [navigate, onClose]);

  // Reset active index when results change
  useEffect(() => {
    setActiveIndex(0);
  }, [results]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setActiveIndex(0);
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % Math.max(results.length, 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % Math.max(results.length, 1));
      }
      if (e.key === "Enter" && results[activeIndex]) {
        handleSelect(results[activeIndex].path);
      }
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose, results, activeIndex, handleSelect]);

  const highlightMatch = (text: string, maxLen = 100) => {
    const truncated = text.length > maxLen ? text.slice(0, maxLen) + "…" : text;
    if (!query.trim()) return truncated;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    const parts = truncated.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="text-accent font-semibold underline decoration-accent/40 underline-offset-2">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const quickLinks = [
    { label: t("nav.services"), path: "/services", icon: FileCheck },
    { label: t("nav.about"), path: "/about", icon: Info },
    { label: t("nav.caseStudies"), path: "/case-studies", icon: Shield },
    { label: t("nav.contact"), path: "/contact", icon: Phone },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60] bg-foreground/20 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal - Positioned higher */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="fixed inset-0 z-[61] flex items-start justify-center pt-[4%] px-3" 
          >
            <div className="w-full max-w-xl">
              <div className="rounded-xl border border-border/60 bg-background shadow-2xl shadow-foreground/5 overflow-hidden">
                {/* Search input */}
                <div className="relative flex items-center">
                  <Search className="absolute left-4 h-[18px] w-[18px] text-muted-foreground" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t("search.placeholder")}
                    className="w-full bg-transparent pl-11 pr-12 py-4 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                  />
                  <button
                    onClick={onClose}
                    className="absolute right-3 rounded-md border border-border bg-muted/50 px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    ESC
                  </button>
                </div>

                <div className="h-px bg-border/60" />

                {/* Content area */}
                <div className="max-h-[55vh] overflow-y-auto">
                  {/* No query — show quick links */}
                  {!query.trim() && (
                    <div className="p-3">
                      <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                        {t("search.hint")}
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {quickLinks.map((link) => (
                          <button
                            key={link.path}
                            onClick={() => handleSelect(link.path)}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors group text-left"
                          >
                            <link.icon className="h-4 w-4 text-accent/70 group-hover:text-accent transition-colors shrink-0" />
                            <span className="truncate">{link.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No results */}
                  {query.trim() && results.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 px-4">
                      <div className="h-10 w-10 rounded-full bg-muted/60 flex items-center justify-center mb-3">
                        <Search className="h-4 w-4 text-muted-foreground/50" />
                      </div>
                      <p className="text-sm text-muted-foreground">{t("search.noResults")}</p>
                      <p className="text-xs text-muted-foreground/50 mt-1">Try different keywords</p>
                    </div>
                  )}

                  {/* Results list */}
                  {results.length > 0 && (
                    <div className="p-2">
                      {results.map((result, i) => (
                        <button
                          key={i}
                          onClick={() => handleSelect(result.path)}
                          onMouseEnter={() => setActiveIndex(i)}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left group ${
                            activeIndex === i
                              ? "bg-accent/10"
                              : "hover:bg-muted/40"
                          }`}
                        >
                          <div className={`h-8 w-8 shrink-0 rounded-lg flex items-center justify-center transition-colors ${
                            activeIndex === i ? "bg-accent/20" : "bg-muted/60"
                          }`}>
                            <result.icon className={`h-3.5 w-3.5 transition-colors ${
                              activeIndex === i ? "text-accent" : "text-muted-foreground"
                            }`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-foreground truncate">
                                {highlightMatch(result.title, 60)}
                              </p>
                              <span className="text-[10px] font-medium text-accent/80 bg-accent/10 px-1.5 py-0.5 rounded shrink-0">
                                {result.section}
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground/70 truncate mt-0.5">
                              {highlightMatch(result.description, 80)}
                            </p>
                          </div>
                          <ArrowUpRight className={`h-3.5 w-3.5 shrink-0 transition-all ${
                            activeIndex === i ? "text-accent opacity-100" : "text-muted-foreground opacity-0"
                          }`} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer */}
                {results.length > 0 && (
                  <>
                    <div className="h-px bg-border/60" />
                    <div className="flex items-center gap-4 px-4 py-2 text-[11px] text-muted-foreground/60">
                      <span className="flex items-center gap-1">
                        <kbd className="inline-flex items-center justify-center h-4 min-w-[16px] rounded border border-border/60 bg-muted/40 px-1 text-[10px]">↑</kbd>
                        <kbd className="inline-flex items-center justify-center h-4 min-w-[16px] rounded border border-border/60 bg-muted/40 px-1 text-[10px]">↓</kbd>
                        navigate
                      </span>
                      <span className="flex items-center gap-1">
                        <CornerDownLeft className="h-3 w-3" />
                        select
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;