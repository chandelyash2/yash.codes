import { SOCIALS } from "@/data/portfolio";
import confetti from "canvas-confetti";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export const ContactSection = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SOCIALS.email);
    setCopiedEmail(true);
    toast.success("Email copied to clipboard!", {
      description: SOCIALS.email,
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(SOCIALS.phone);
    setCopiedPhone(true);
    toast.success("Phone number copied to clipboard!", {
      description: SOCIALS.phone,
    });
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in all fields before sending.");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setName("");
      setEmail("");
      setMessage("");

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#10B981", "#34D399", "#6EE7B7", "#FFFFFF"],
      });

      toast.success("Message sent successfully!", {
        description: "Thank you for reaching out. I will get back to you shortly.",
      });
    }, 1000);
  };

  return (
    <section id="contact" className="bg-[#0B0F17] text-slate-100 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-28 sm:py-36">
        {/* Section Pill Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-emerald-400"
        >
          Let's Collaborate
        </motion.p>

        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-heading font-black tracking-tight text-3xl sm:text-4xl lg:text-5xl max-w-2xl text-slate-100 leading-tight"
        >
          Have a project or senior role in mind?
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Links & Email Copy */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="rounded-3xl border border-slate-800 bg-[#0E1420]/80 p-8 shadow-xl backdrop-blur-xl space-y-5">
              <h3 className="font-heading font-bold text-xl text-slate-100">
                Direct Contact
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                Looking for a Senior Full-Stack Engineer, consulting on HIPAA-compliant
                architecture, or building high-concurrency systems? Connect with me directly.
              </p>

              {/* Email Copier Box */}
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-900 border border-slate-800 p-3.5">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                  <span className="font-mono text-xs text-slate-200 truncate">
                    {SOCIALS.email}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-300 hover:bg-emerald-500 hover:text-emerald-950 transition-colors flex-shrink-0 font-bold"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Phone Copier Box */}
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-900 border border-slate-800 p-3.5">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Phone className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                  <span className="font-mono text-xs text-slate-200 truncate">
                    {SOCIALS.phone}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-300 hover:bg-emerald-500 hover:text-emerald-950 transition-colors flex-shrink-0 font-bold"
                >
                  {copiedPhone ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedPhone ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Social links grid */}
              <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={SOCIALS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-slate-900/60 border border-slate-800 p-3 text-xs font-mono text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-emerald-400" />
                    LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-slate-900/60 border border-slate-800 p-3 text-xs font-mono text-slate-300 hover:border-emerald-500/40 hover:text-emerald-300 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4 text-emerald-400" />
                    GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Availability Pill */}
            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-6 backdrop-blur-md flex items-center gap-4">
              <span className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                  Current Status
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {SOCIALS.availability} ({SOCIALS.location})
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-slate-800 bg-[#0E1420]/80 p-8 sm:p-10 shadow-2xl backdrop-blur-xl space-y-6"
            >
              <h3 className="font-heading font-bold text-xl text-slate-100 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span>Send a Direct Message</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="font-mono text-xs uppercase tracking-wider text-slate-400 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-xs uppercase tracking-wider text-slate-400 block">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-mono text-xs uppercase tracking-wider text-slate-400 block">
                  Project Details / Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your product, tech stack, or engineering requirements..."
                  className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 placeholder-slate-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-sans resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 font-mono text-xs uppercase tracking-[0.2em] font-bold text-emerald-950 transition-all duration-200 hover:bg-emerald-400 hover:shadow-xl hover:shadow-emerald-500/25 active:scale-98 disabled:opacity-50"
              >
                {submitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
