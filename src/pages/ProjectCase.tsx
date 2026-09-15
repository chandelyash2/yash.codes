import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { CASE_STUDIES, PROJECTS } from "@/data/portfolio";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Calendar,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export default function ProjectCase() {
  const { id } = useParams<{ id: string }>();

  // Scroll to top upon page load / route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const currentProject = PROJECTS.find((p) => p.id === id);
  const caseStudy = id ? CASE_STUDIES[id] : null;

  if (!currentProject || !caseStudy) {
    return (
      <div className="bg-[#0B0F17] min-h-screen text-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-heading font-black text-4xl mb-4">Case Study Not Found</h1>
        <p className="text-slate-400 mb-8 max-w-md font-mono text-sm">
          The project case study you're looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="rounded-full bg-emerald-500 px-6 py-3 font-mono text-xs uppercase tracking-widest font-bold text-emerald-950 hover:bg-emerald-400 transition-colors"
        >
          Return to Portfolio
        </Link>
      </div>
    );
  }

  // Calculate Next & Previous projects
  const currentIndex = PROJECTS.findIndex((p) => p.id === id);
  const prevProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  return (
    <div className="bg-[#0B0F17] min-h-screen text-slate-100 flex flex-col selection:bg-emerald-500/20 selection:text-emerald-300">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 sm:px-12 pt-36 pb-24">
        {/* Back navigation button */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-2 font-mono text-xs uppercase tracking-widest text-slate-400 hover:border-slate-700 hover:text-emerald-400 transition-all backdrop-blur-md"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to selected work</span>
          </Link>
        </motion.div>

        {/* Header Header Info */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="mt-8"
        >
          {/* Domain & Index */}
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-emerald-400">
            <span>Project {currentProject.index}</span>
            <span>·</span>
            <span>{currentProject.domain}</span>
          </div>

          <h1 className="mt-4 font-heading font-black tracking-tight text-3xl sm:text-5xl lg:text-6xl text-slate-100 leading-[1.1]">
            {currentProject.title}
          </h1>

          {/* Role & Company Badges */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-slate-900 border border-slate-800 px-4 py-1.5 text-xs font-mono text-slate-300">
              <Building className="h-3.5 w-3.5 text-emerald-400" />
              <span>{caseStudy.company}</span>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-slate-900 border border-slate-800 px-4 py-1.5 text-xs font-mono text-slate-300">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>{caseStudy.role}</span>
            </div>

            {caseStudy.period && (
              <div className="flex items-center gap-2 rounded-full bg-slate-900 border border-slate-800 px-4 py-1.5 text-xs font-mono text-slate-300">
                <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                <span>{caseStudy.period}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Section 1: Overview */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl border border-slate-800 bg-[#0E1420]/80 p-8 sm:p-12 shadow-2xl backdrop-blur-xl"
        >
          <h2 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400 flex items-center gap-2">
            <Layers className="h-4 w-4" />
            <span>Problem & Overview</span>
          </h2>

          <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-slate-300 font-normal">
            {caseStudy.overview.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </motion.section>

        {/* Section 2: Architecture & System Breakdown */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12"
        >
          <h2 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400 flex items-center gap-2 mb-6">
            <Cpu className="h-4 w-4" />
            <span>System Architecture</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {caseStudy.architecture.map((arch, i) => (
              <div
                key={arch.label}
                className="rounded-3xl border border-slate-800 bg-[#0E1420]/60 p-6 sm:p-8 backdrop-blur-md group hover:border-slate-700 transition-colors"
              >
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                  0{i + 1} // {arch.label}
                </span>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  {arch.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Section 3: Key Highlights & Measurable Outcomes */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-slate-800 bg-[#0E1420]/80 p-8 shadow-xl backdrop-blur-md"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400 flex items-center gap-2 mb-6">
              <CheckCircle2 className="h-4 w-4" />
              <span>Key Highlights</span>
            </h3>

            <ul className="space-y-3.5">
              {caseStudy.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Outcomes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-slate-800 bg-[#0E1420]/80 p-8 shadow-xl backdrop-blur-md"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400 flex items-center gap-2 mb-6">
              <TrendingUp className="h-4 w-4" />
              <span>Measurable Outcomes</span>
            </h3>

            <ul className="space-y-3.5">
              {caseStudy.outcomes.map((o, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Section 4: Tech Stack Used */}
        {caseStudy.technologies && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 rounded-3xl border border-slate-800 bg-[#0E1420]/60 p-8"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-4">
              Technologies & Frameworks
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {caseStudy.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-slate-900 border border-slate-800 px-4 py-1.5 text-xs font-mono text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Next & Previous Project Switcher */}
        <div className="mt-16 pt-12 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            to={`/work/${prevProject.id}`}
            className="group rounded-2xl border border-slate-800 bg-[#0E1420]/60 p-6 flex flex-col justify-between hover:border-slate-700 hover:bg-[#121927] transition-all"
          >
            <div className="flex items-center gap-2 text-slate-500 font-mono text-xs uppercase tracking-wider group-hover:text-emerald-400 transition-colors">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous Project</span>
            </div>
            <p className="mt-2 font-heading font-bold text-lg text-slate-200 group-hover:text-slate-100">
              {prevProject.title}
            </p>
          </Link>

          <Link
            to={`/work/${nextProject.id}`}
            className="group rounded-2xl border border-slate-800 bg-[#0E1420]/60 p-6 flex flex-col justify-between text-right hover:border-slate-700 hover:bg-[#121927] transition-all"
          >
            <div className="flex items-center justify-end gap-2 text-slate-500 font-mono text-xs uppercase tracking-wider group-hover:text-emerald-400 transition-colors">
              <span>Next Project</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
            <p className="mt-2 font-heading font-bold text-lg text-slate-200 group-hover:text-slate-100">
              {nextProject.title}
            </p>
          </Link>
        </div>
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}

