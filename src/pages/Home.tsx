import { AboutManifesto } from "@/components/portfolio/AboutManifesto";
import { AchievementsStrip } from "@/components/portfolio/AchievementsStrip";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { ExperienceTimeline } from "@/components/portfolio/ExperienceTimeline";
import { Footer } from "@/components/portfolio/Footer";
import { GitHubStats } from "@/components/portfolio/GitHubStats";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { Navbar } from "@/components/portfolio/Navbar";
import { ProjectsShowcase } from "@/components/portfolio/ProjectsShowcase";
import { SkillsMatrix } from "@/components/portfolio/SkillsMatrix";
import { TechMarquee } from "@/components/portfolio/TechMarquee";
import { Toaster } from "@/components/ui/sonner";
import Lenis from "lenis";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Initialize Apple-grade smooth inertial scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[#0B0F17] min-h-screen text-slate-100 flex flex-col selection:bg-emerald-500/20 selection:text-emerald-300">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TechMarquee />
        <AboutManifesto />
        <ExperienceTimeline />
        <ProjectsShowcase />
        <SkillsMatrix />
        <GitHubStats />
        <AchievementsStrip />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

