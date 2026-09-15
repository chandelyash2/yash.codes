import { EXPERIENCE } from "@/data/portfolio";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion } from "motion/react";

export const ExperienceTimeline = () => {
  return (
    <section id="experience" className="bg-[#0E1420] text-slate-100 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-28 sm:py-36">
        {/* Section Pill Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400"
        >
          Career Path
        </motion.p>

        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-heading font-black tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-2xl text-slate-100 leading-tight"
        >
          Engineering roles & production impact.
        </motion.h2>

        {/* Timeline Items */}
        <div className="mt-20 relative border-l border-slate-800 ml-4 sm:ml-6 pl-8 sm:pl-12 space-y-16">
          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[41px] sm:-left-[57px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#0E1420] border-2 border-emerald-400/80 shadow-lg shadow-emerald-500/10">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>

              {/* Experience Card */}
              <div className="rounded-3xl border border-slate-800 bg-[#131926]/70 p-8 sm:p-10 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-slate-700 hover:bg-[#151D2E]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-slate-100 group-hover:text-emerald-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 text-sm font-medium text-slate-400">
                      <span className="text-slate-200 flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
                        {exp.company}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1.5 text-xs font-mono">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 border border-slate-700/60 px-4 py-1.5 text-xs font-mono text-emerald-300 w-fit">
                    <Calendar className="h-3 w-3" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Bullet points */}
                <ul className="mt-6 space-y-3">
                  {exp.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed font-normal"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-900 px-3 py-1 font-mono text-xs text-slate-400 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

