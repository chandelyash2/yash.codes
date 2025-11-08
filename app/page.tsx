"use client";
import React, { useState, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const heroRef = useRef<HTMLDivElement | null>(null);
  const projectsRef = useRef<HTMLDivElement | null>(null);
  const experienceRef = useRef<HTMLDivElement | null>(null);
  const skillsRef = useRef<HTMLDivElement | null>(null);
  const contactRef = useRef<HTMLDivElement | null>(null);

  // Smooth scroll that accounts for sticky header height
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector("header");
    const headerH = header ? (header as HTMLElement).offsetHeight : 0;
    const y = el.getBoundingClientRect().top + window.scrollY - (headerH + 12);
    setActive(id); // immediately reflect active state on click
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  useLayoutEffect(() => {
    const sections = [
      { id: "home", ref: heroRef },
      { id: "projects", ref: projectsRef },
      { id: "experience", ref: experienceRef },
      { id: "skills", ref: skillsRef },
      { id: "contact", ref: contactRef },
    ];

    const ctx = gsap.context(() => {
      // Initial hero reveal
      if (heroRef.current) {
        gsap.from(heroRef.current, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
        });
      }

      // Create reveal + active tracking per section
      sections.forEach(({ id, ref }) => {
        if (!ref.current) return;

        // Enter animation
        gsap.from(ref.current, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        // Active section tracking (use a center band to avoid jitter)
        ScrollTrigger.create({
          trigger: ref.current,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) setActive(id);
          },
        });
      });

      // Recalculate on content/font load
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      title: "Taka.io",
      tagline: "Next.js • Node.js • BigQuery • Algolia",
      description:
        "Built a smart soccer analytics platform using Next.js and Node.js with BigQuery and Algolia integration to deliver fast, AI-driven match insights and player performance data.",
      link: "https://taka.io",
    },
    {
      title: "ConnectPay.com",
      tagline: "React • Node.js • GraphQL • Payment APIs",
      description:
        "Developed a secure fintech platform offering seamless cross-border transactions, integrated compliance workflows, and a robust GraphQL backend for real-time data access.",
      link: "https://connectpay.com",
    },
    {
      title: "NimbiWolfpack.com",
      tagline: "Next.js • React • Node.js • MongoDB",
      description:
        "Designed and implemented a dynamic web portal for a global digital agency — managing client portfolios, project timelines, and secure client dashboards with CMS integration.",
      link: "https://nimbiwolfpack.com",
    },
    {
      title: "SortMyScene.com",
      tagline: "React • Next.js • Firebase • Tailwind CSS",
      description:
        "Created a lifestyle discovery platform that curates trending entertainment, events, and venues using social-driven content aggregation and responsive modern UI.",
      link: "https://sortmyscene.com",
    },
  ];

  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "GraphQL",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "Tailwind CSS",
    "Puppeteer",
    "Docker",
    "AWS",
  ];

  const nav = [
    ["Projects", "projects"],
    ["Experience", "experience"],
    ["Skills", "skills"],
    ["Contact", "contact"],
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black text-slate-100 scroll-smooth">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-slate-900/50 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 flex h-16 items-center justify-between">
          <a href="#home" onClick={(e)=>{e.preventDefault(); scrollToSection("home");}} className="font-semibold text-lg">Yash Chandel</a>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-6 text-sm">
            {nav.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(id); }}
                aria-current={active === id ? "page" : undefined}
                className={`${active === id ? "text-indigo-400 font-medium" : "text-white/70 hover:text-white"} transition`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 border border-white/15 rounded-lg bg-white/5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {/* Mobile nav */}
        {open && (
          <div className="md:hidden border-t border-white/10 bg-slate-900/70 backdrop-blur px-4 py-3">
            <div className="flex flex-col gap-2 text-sm">
              {nav.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e)=>{e.preventDefault(); scrollToSection(id); setOpen(false);}}
                  className={`rounded-lg px-3 py-2 ${active === id ? "bg-white/10 text-indigo-300" : "hover:bg-white/5 text-white/80"}`}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" ref={heroRef} className="py-24 text-center">
        <h2 className="text-5xl font-bold mb-4">Full‑Stack Developer</h2>
        <p className="text-white/70 max-w-2xl mx-auto">
          I craft fast, scalable apps with React, Next.js, Node.js, and GraphQL.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <button onClick={() => scrollToSection("projects")} className="bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-3 rounded-xl">View Projects</button>
          <button onClick={() => scrollToSection("contact")} className="border border-white/20 px-5 py-3 rounded-xl hover:bg-white/10">Contact Me</button>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" ref={projectsRef} className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-10 text-center">Featured Projects</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="group rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition">
                <h3 className="text-lg font-semibold mb-1">{p.title}</h3>
                <p className="text-indigo-300 text-sm mb-2">{p.tagline}</p>
                <p className="text-white/70 text-sm">{p.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" ref={experienceRef} className="py-20 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-8">Experience</h2>
          <ul className="space-y-8">
            <li>
              <h3 className="font-semibold text-lg">Senior Software Engineer — The 3am Project</h3>
              <p className="text-white/60 text-sm">Aug 2023 – Oct 2025</p>
              <p className="text-white/80 text-sm mt-2">
                Led full-stack development of a high-performance iGaming platform for online betting and casino gaming. Architected scalable backend systems using Node.js, GraphQL, and MongoDB Transactions with real-time sync via WebSockets. Enhanced API response time by 30% and optimized event handling for 10K+ concurrent users.
              </p>
            </li>
            <li>
              <h3 className="font-semibold text-lg">Software Developer (MERN Stack) — Codedrill Infotech</h3>
              <p className="text-white/60 text-sm">Mar 2021 – May 2023</p>
              <p className="text-white/80 text-sm mt-2">
                Built and deployed scalable SaaS and enterprise applications using MERN technologies. Designed microservice architectures, improved CI/CD pipelines, and reduced bugs by 20% through TypeScript and strict linting. Delivered multiple large-scale projects including Bahrain’s Education QA System and LHS Betting Platform.
              </p>
            </li>
            <li>
              <h3 className="font-semibold text-lg">Projects & Consulting — Freelance</h3>
              <p className="text-white/60 text-sm">2020 – Present</p>
              <p className="text-white/80 text-sm mt-2">
                Collaborated with startups and agencies on end-to-end solutions: from frontend UX design to backend APIs and deployment. Delivered AI-driven analytics (Taka.io), fintech integrations (ConnectPay.com), and real-time dashboards across AWS, GCP, and Azure.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" ref={skillsRef} className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-semibold mb-6 text-center">Skills</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 text-center">
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" ref={contactRef} className="py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-semibold mb-6">Let's Collaborate</h2>
          <p className="text-white/70 mb-6">Reach out for projects, collaborations, or freelance opportunities.</p>
          <a href="mailto:chandel.yash2@gmail.com" className="inline-block bg-indigo-500 hover:bg-indigo-400 text-white px-6 py-3 rounded-xl transition">Say Hello</a>
        </div>
      </section>

      <footer className="border-t border-white/10 text-center py-6 text-white/60 text-sm">
        © {new Date().getFullYear()} Yash Chandel. All rights reserved.
      </footer>
    </div>
  );
}
