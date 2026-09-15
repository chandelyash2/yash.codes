import { Award, Server, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";

const ACHIEVEMENTS = [
  {
    icon: ShieldCheck,
    title: "HIPAA Compliant Architecture",
    desc: "Engineered automated audit trails, RBAC, and anomalous PHI access detection.",
  },
  {
    icon: Zap,
    title: "High Concurrency Systems",
    desc: "Maintained sub-150ms latency across 10,000+ simultaneous real-money users.",
  },
  {
    icon: Server,
    title: "99.9% Production SLA",
    desc: "Zero catastrophic downtime across mission-critical SaaS and betting platforms.",
  },
  {
    icon: Award,
    title: "Modern Full-Stack Mastery",
    desc: "5+ years of delivering scalable end-to-end web apps from conception to production.",
  },
];

export const AchievementsStrip = () => {
  return (
    <section className="bg-[#070A10] text-slate-100 border-t border-slate-800/80 py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400"
        >
          Engineering Standards
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-4 font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-slate-100"
        >
          Built for reliability, speed, and precision.
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="rounded-3xl border border-slate-800 bg-[#0E1420]/60 p-6 flex flex-col justify-between group hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="h-10 w-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

