import { SOCIALS } from "@/data/portfolio";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Manifesto", href: "/#manifesto" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ["work", "manifesto", "experience", "skills", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
      if (window.scrollY < 100) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 sm:p-6 pointer-events-none">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-6 rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${scrolled
            ? "bg-[#0E1420]/80 border border-slate-700/50 shadow-2xl backdrop-blur-xl"
            : "bg-[#0E1420]/50 border border-white/5 backdrop-blur-md"
            }`}
        >
          {/* Brand Logo */}
          <a
            href="/#top"
            className="group flex items-center gap-2 font-mono text-xs tracking-wider uppercase font-bold text-slate-100 transition-colors"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-emerald-950 transition-all duration-300">
              Y
            </span>
            <span className="hidden sm:inline font-heading tracking-tight font-semibold text-sm">
              Yash Chandel
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("/#", "");
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-200 ${isActive
                    ? "text-emerald-300 font-semibold"
                    : "text-slate-400 hover:text-slate-100 hover:bg-white/5"
                    }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-emerald-500/10 border border-emerald-500/20 -z-10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2">
            <a
              href="/#contact"
              onClick={(e) => {
                const el = document.getElementById("contact");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                  const input = el.querySelector("input");
                  if (input) (input as HTMLElement).focus();
                }
              }}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider font-bold text-emerald-950 transition-all hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/60 text-slate-300 hover:text-white"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-slate-800 bg-[#0E1420]/95 p-6 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-3 font-mono text-sm uppercase tracking-wider text-slate-300 hover:bg-white/5 hover:text-emerald-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col gap-2">
                <a
                  href="/#contact"
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    const el = document.getElementById("contact");
                    if (el) {
                      e.preventDefault();
                      el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="flex items-center justify-center gap-2 rounded-full bg-emerald-500 py-3 font-mono text-xs uppercase tracking-widest font-bold text-emerald-950"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SOCIALS.resumeUrl}
                  download="Yash_Chandel_Senior_Full_Stack_Resume_ATS.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full border border-slate-700 py-3 font-mono text-xs uppercase tracking-widest font-semibold text-slate-300 hover:border-emerald-500 hover:text-emerald-300 transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

