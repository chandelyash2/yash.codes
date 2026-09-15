import { EDUCATION, LANGUAGES, STATS } from "@/data/portfolio";
import { Code2, Cpu, Globe, GraduationCap, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const CHAPTERS = [
  {
    n: "01",
    title: "Problem Solver",
    icon: Code2,
    body: "I take complex, ambiguous requirements and turn them into simple, maintainable systems that work reliably in production — from AI intake flows to compliance audit trails.",
  },
  {
    n: "02",
    title: "System Architect",
    icon: Cpu,
    body: "Microservices, event-driven backends, and cloud-native deployments across AWS, Azure, and GCP — designed for horizontal scale, low latency, and 99.9% uptime.",
  },
  {
    n: "03",
    title: "Product Thinker",
    icon: Sparkles,
    body: "I build with the end user in mind: swipe-based approval UX, realtime feedback loops, and interfaces that feel effortless while the engineering stays invisible.",
  },
];

export const AboutManifesto = () => {
  return (
    <section id="manifesto" className="bg-[#F8FAFC] text-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-28 sm:py-36">
        {/* Section Pill Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-teal-600"
        >
          The Manifesto
        </motion.p>

        {/* Big Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-heading font-black tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-4xl leading-[1.15]"
        >
          Five years of shipping mission-critical software — three principles that never change.
        </motion.h2>

        {/* 3 Principles Bento Columns */}
        <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
          {CHAPTERS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.n}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative border-t-2 border-slate-900 pt-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-sm font-bold text-teal-600">
                    {c.n}
                  </span>
                  <div className="p-2 rounded-xl bg-slate-100 text-slate-800 transition-colors group-hover:bg-teal-50 group-hover:text-teal-700">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="font-heading font-bold tracking-tight text-2xl text-slate-900">
                  {c.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-600 font-normal">
                  {c.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Metrics Bar from Resume Key Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24 rounded-3xl bg-slate-900 p-8 sm:p-12 text-white shadow-xl grid grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="border-l border-slate-800 pl-6">
              <p className="font-mono text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-emerald-400">
                {stat.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-slate-400 font-mono">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Education & Languages Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm flex items-start gap-4"
          >
            <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-700 flex-shrink-0">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-teal-600 font-bold">
                Education
              </p>
              <h4 className="mt-1 font-heading font-bold text-xl text-slate-900">
                {EDUCATION.degree}
              </h4>
              <p className="text-sm text-slate-600 font-medium mt-1">
                {EDUCATION.institution} · {EDUCATION.period}
              </p>
            </div>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm flex items-start gap-4"
          >
            <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-700 flex-shrink-0">
              <Globe className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="font-mono text-xs uppercase tracking-widest text-teal-600 font-bold">
                Languages
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 font-mono text-xs text-slate-800"
                  >
                    <span className="font-bold">{lang.name}:</span>
                    <span className="text-slate-500">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
