import { SOCIALS } from "@/data/portfolio";
import { ArrowUp, Clock } from "lucide-react";
import { useEffect, useState } from "react";

export const Footer = () => {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Formatted in India/Asia local time
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);
      setTimeStr(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#070A10] text-slate-400 py-16 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Author & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center sm:text-left">
          <div className="flex items-center gap-2 text-slate-200 font-bold">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px]">
              Y
            </span>
            <span>{SOCIALS.name}</span>
          </div>
          <span className="hidden sm:inline text-slate-700">|</span>
          <p className="text-slate-500">
            © {new Date().getFullYear()} · All rights reserved.
          </p>
        </div>

        {/* Center: Live Time Clock */}
        <div className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1.5 text-slate-300">
          <Clock className="h-3.5 w-3.5 text-emerald-400" />
          <span>Local Time (IST):</span>
          <span className="font-bold text-slate-100">{timeStr || "12:00:00 PM"}</span>
        </div>

        {/* Right: Scroll to top */}
        <button
          onClick={scrollToTop}
          className="group flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/40 px-4 py-2 text-slate-400 hover:border-slate-700 hover:text-emerald-400 transition-all active:scale-95"
          aria-label="Scroll to top of page"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
};

