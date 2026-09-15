import { MARQUEE_ITEMS } from "@/data/portfolio";
import { motion } from "motion/react";

export const TechMarquee = () => {
  // Duplicate list to achieve a continuous, seamless infinite horizontal scroll
  const duplicatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative border-y border-slate-800/80 bg-[#070A10] py-6 overflow-hidden select-none">
      {/* Left/right fade gradients */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#070A10] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#070A10] to-transparent z-10" />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 35,
        }}
        className="flex w-max items-center gap-4 sm:gap-6"
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="group flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-4 sm:px-5 py-2 text-xs font-mono tracking-widest uppercase text-slate-400 transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/5 hover:text-emerald-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600 transition-colors duration-300 group-hover:bg-emerald-400" />
            <span>{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

