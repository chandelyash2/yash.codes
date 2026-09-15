import { SOCIALS } from "@/data/portfolio";
import { ArrowDown, ShieldCheck, Terminal, Zap } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";

const LINES = ["YASH", "CHANDEL"];

export const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse spotlight interactive glow
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const sx = useSpring(mx, { stiffness: 90, damping: 25 });
  const sy = useSpring(my, { stiffness: 90, damping: 25 });
  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${sx}px ${sy}px, rgba(16, 185, 129, 0.12), transparent 70%)`;

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="relative min-h-[100svh] overflow-hidden bg-[#0B0F17] text-slate-50 flex flex-col justify-between"
    >
      {/* Background grid texture with subtle parallax */}
      <motion.div
        aria-hidden
        style={{ y: yBg }}
        className="absolute inset-0 bg-grid-pattern opacity-60"
      />

      {/* Mouse interactive ambient spotlight */}
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-10"
      />

      {/* Ambient static blur glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[45rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[130px]"
      />

      {/* Main hero content container */}
      <motion.div
        style={{ opacity: fade }}
        className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-20 pt-36 pb-12 flex-1 flex flex-col justify-between"
      >
        <div>
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{SOCIALS.availability}</span>
          </motion.div>

          {/* Huge Apple-style typography */}
          <h1 className="font-heading font-black tracking-tighter leading-[0.92] text-[clamp(3.5rem,11.5vw,9.5rem)] text-slate-100">
            {LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 0.25 + i * 0.15,
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block"
                >
                  {line}
                  {i === 1 && <span className="text-emerald-400">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-slate-400 font-light"
          >
            Senior Full-Stack Engineer crafting scalable SaaS, healthcare, and AI-powered
            platforms — from realtime architectures handling 10,000+ concurrent users to
            compliance-grade cloud systems.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="/#work"
              className="rounded-full bg-emerald-500 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-950 transition-all duration-200 hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/25 active:scale-98"
            >
              View Selected Work
            </a>
            <a
              href={SOCIALS.resumeUrl}
              download="Yash_Chandel_Senior_Full_Stack_Resume_ATS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-700 bg-slate-900/40 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.25em] font-bold text-slate-300 transition-all duration-200 hover:border-emerald-500/50 hover:text-emerald-300 backdrop-blur-sm active:scale-98"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Bottom bar with interactive Terminal Card & Scroll Explorer */}
        <div className="mt-16 flex items-end justify-between gap-8 pt-6 border-t border-slate-800/40">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-slate-500"
          >
            <ArrowDown className="h-4 w-4 animate-bounce text-emerald-400" />
            <span>Scroll to explore</span>
          </motion.div>

          {/* macOS style interactive Terminal Card */}
          <motion.div
            style={{ y: yCard }}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block relative rounded-2xl border border-slate-800 bg-[#0E1420]/80 p-5 shadow-2xl backdrop-blur-xl font-mono text-xs leading-6 w-84"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-500">
                <Terminal className="h-3 w-3 text-emerald-400" />
                <span>bash</span>
              </div>
            </div>

            <div className="space-y-1 text-[11px]">
              <p className="text-slate-500">$ whoami</p>
              <p className="text-emerald-300 font-semibold">senior-fullstack-engineer</p>

              <p className="text-slate-500 pt-1">$ uptime --production</p>
              <p className="text-sky-300 font-semibold flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                99.9% · 10k+ concurrent users
              </p>

              <p className="text-slate-500 pt-1">$ stack --core</p>
              <p className="text-amber-300 font-semibold flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                react · next.js · node · graphql · aws
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

