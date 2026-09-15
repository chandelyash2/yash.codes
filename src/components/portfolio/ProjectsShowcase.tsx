import { PROJECTS } from "@/data/portfolio";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export const ProjectsShowcase = () => {
  return (
    <section id="work" className="bg-[#0B0F17] text-slate-100 relative">
      {/* Background subtle radial texture */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-28 sm:py-36">
        {/* Section Pill Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400"
        >
          Selected Work
        </motion.p>

        {/* Section Heading */}
        <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-black tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-2xl text-slate-100 leading-tight"
          >
            Platforms built for scale, compliance, and real people.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-mono text-xs text-slate-400 uppercase tracking-widest"
          >
            [ 05 Selected Case Studies ]
          </motion.p>
        </div>

        {/* Projects Bento Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-8">
          {PROJECTS.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`${p.span} group relative flex flex-col justify-between rounded-3xl border border-slate-800/80 bg-[#101725]/60 p-8 sm:p-10 transition-all duration-300 hover:border-emerald-500/40 hover:bg-[#131D2E]/80 hover:shadow-2xl hover:shadow-emerald-950/20 backdrop-blur-xl`}
            >
              <div>
                {/* Top header row: Index & Metric */}
                <div className="flex items-start justify-between gap-6">
                  <span className="font-mono text-xs uppercase tracking-widest font-bold text-emerald-400">
                    {p.index} //
                  </span>

                  <div className="text-right">
                    <p className="font-mono font-black tracking-tight text-2xl sm:text-3xl text-slate-100 group-hover:text-emerald-300 transition-colors">
                      {p.metric}
                    </p>
                    <p className="mt-0.5 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                      {p.metricLabel}
                    </p>
                  </div>
                </div>

                {/* Domain & Title */}
                <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  {p.domain}
                </p>

                <h3 className="mt-3 font-heading font-bold tracking-tight text-2xl sm:text-3xl text-slate-100 leading-snug group-hover:text-emerald-100 transition-colors">
                  {p.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-300/80 font-normal">
                  {p.description}
                </p>
              </div>

              {/* Bottom footer row: Tech tags & Link */}
              <div className="mt-10 pt-6 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-800/80 border border-slate-700/50 px-3 py-1 text-xs font-mono text-slate-300 transition-colors duration-300 group-hover:border-emerald-500/30 group-hover:text-emerald-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/work/${p.id}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] font-bold text-emerald-400 transition-all duration-300 group-hover:text-emerald-300 group-hover:translate-x-1"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

