"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiSun, FiMoon, FiMail, FiGithub, FiMapPin } from "react-icons/fi";
import Link from "next/link";
import Footer from "./Footer";

interface HeroSectionProps {
  children?: React.ReactNode;
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h2
    variants={staggerItem}
    className="font-mono text-xs text-gray-600 dark:text-zinc-400 mb-6 font-medium uppercase tracking-widest border-l-2 border-primary/40 pl-3"
  >
    {children}
  </motion.h2>
);

const talks = [
  {
    event: "PyCon JP 2026 · Hiroshima · Aug 22, 2026",
    title: "Retry Is Not a Strategy: Classifying and Recovering from AI Agent Failures in Python",
    href: "/blog/retry-is-not-a-strategy",
  },
  {
    event: "PyCon SG 2026 · Singapore",
    title: "You Don't Need an LLM to Understand Your Data",
    href: "/blog/pycon-singapore-2026-reflections",
  },
];

const jobs = [
  {
    org: "Cambridge University Press",
    role: "ai software developer",
    dates: "oct 2025 - present",
    bullets: [
      "build and ship generative AI proof-of-concepts that solve real business problems — covering agentic workflows, prompt engineering, and cloud deployment within a cross-functional CoE.",
      "write clean, tested Python, conduct code reviews, and integrate no-code tools — keeping delivery fast without cutting corners on reliability or security.",
    ],
  },
  {
    org: "Accenture",
    role: "ai/ml computational science analyst",
    dates: "sept 2024 - sept 2025",
    bullets: [
      "built internal LLM-powered web apps that let developers and managers interact with AI tools without needing to write a single prompt themselves.",
      "proposed, documented, and deployed AI tools in collaboration with onshore teams — from idea to production with actual adoption.",
    ],
  },
  {
    org: "Freelance",
    role: "ml engineer & computer vision developer",
    dates: "sept 2022 - aug 2024",
    bullets: [
      "built a face recognition attendance system on OpenCV and facial embeddings — with liveness detection so a photo couldn't clock you in — backed by SQLite and a Streamlit dashboard.",
      "put license plate recognition on the edge for automated parking billing: YOLO quantized with TensorRT for ~2x faster inference, EasyOCR for reading the plate, and fees computed server-side.",
    ],
  },
  {
    org: "Early Roles",
    role: "ml & data science",
    dates: "dec 2021 - mar 2024",
    bullets: [
      "built a receipt scanner app in Python + React Native, revamped a car plate detection model improving efficiency by ~40%, and taught an AI workshop as the first AI intern at Cryptex.",
      "did early ML work at Dashlabs and AIA — including a heart disease prediction model from ECG data and a next-best-offer model that improved conversions by ~20%.",
    ],
  },
  {
    org: "Multiple Teaching Gigs",
    role: "data science instructor",
    dates: "aug 2022 - present",
    bullets: [
      "teach data science, ML, and Python to students and working professionals at CIIT, Eskwelabs, and ExcelHelpline — from fundamentals all the way through model deployment.",
      "maintained a 4.5/5 student satisfaction rating with hands-on curricula that look like real work, not just slides.",
    ],
  },
];

const HeroSection = ({ children }: HeroSectionProps) => {
  const [time, setTime] = useState("");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleString("en-US", {
        timeZone: "Asia/Manila",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    setIsDark(dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <>
      {/* Scanline effect */}
      <div className="scanline" />

      <div className="max-w-6xl mx-auto border-x terminal-border min-h-[100dvh]">
        {/* Header */}
        <motion.header
          className="flex items-stretch border-b terminal-border"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          {/* Mobile: one compact row of icon links */}
          <motion.nav variants={staggerItem} aria-label="Contact" className="flex md:hidden flex-1 items-center gap-5 px-4 py-3 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            <a href="mailto:cyrus2952@gmail.com" aria-label="Email cyrus2952@gmail.com" className="p-1 hover:text-primary transition-colors"><FiMail className="text-base" aria-hidden="true" /></a>
            <a href="https://github.com/mattekudacy" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="p-1 hover:text-primary transition-colors"><FiGithub className="text-base" aria-hidden="true" /></a>
            <span className="flex items-center gap-1.5"><FiMapPin aria-hidden="true" />Philippines</span>
          </motion.nav>
          {/* Desktop: labelled cells */}
          <div className="hidden md:grid flex-1 grid-cols-4">
            <motion.div variants={staggerItem} className="p-6 border-r terminal-border">
              <p className="font-mono text-xs text-gray-600 dark:text-zinc-400 mb-1"><span aria-hidden="true">//</span>portfolio</p>
              <a className="font-mono text-sm hover:text-primary transition-colors" href="https://mattekudacy.is-a.dev">mattekudacy.is-a.dev</a>
            </motion.div>
            <motion.div variants={staggerItem} className="p-6 border-r terminal-border">
              <p className="font-mono text-xs text-gray-600 dark:text-zinc-400 mb-1"><span aria-hidden="true">//</span>contact</p>
              <a className="font-mono text-sm hover:text-primary transition-colors" href="mailto:cyrus2952@gmail.com">cyrus2952@gmail.com</a>
            </motion.div>
            <motion.div variants={staggerItem} className="p-6 border-r terminal-border">
              <p className="font-mono text-xs text-gray-600 dark:text-zinc-400 mb-1"><span aria-hidden="true">//</span>github</p>
              <a className="font-mono text-sm hover:text-primary transition-colors break-all" href="https://github.com/mattekudacy" target="_blank" rel="noopener noreferrer">github.com/mattekudacy</a>
            </motion.div>
            <motion.div variants={staggerItem} className="p-6 border-r terminal-border">
              <p className="font-mono text-xs text-gray-600 dark:text-zinc-400 mb-1"><span aria-hidden="true">//</span>location</p>
              <p className="font-mono text-sm flex justify-between items-center gap-2">
                <span>Philippines</span>
                <span className="text-xs text-zinc-600 dark:text-zinc-400 uppercase">{time}</span>
              </p>
            </motion.div>
          </div>
          <motion.button
            variants={staggerItem}
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="flex items-center justify-center px-4 md:px-5 border-l terminal-border md:border-l-0 text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors"
          >
            {isDark ? <FiSun className="text-lg" aria-hidden="true" /> : <FiMoon className="text-lg" aria-hidden="true" />}
          </motion.button>
        </motion.header>

        {/* Main content */}
        <main className="px-6 pt-6 pb-16 md:px-12 md:pt-12">
          {/* Hero - Profile + Name */}
          <section className="flex flex-col md:flex-row items-center gap-6 md:gap-8 mb-12 md:mb-16 mt-4 md:mt-8">
            <motion.div
              className="relative group"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Ambient radial glow behind photo */}
              <div
                className="absolute inset-0 -z-10 rounded-full"
                style={{
                  background: "radial-gradient(circle at center, rgba(52,211,153,0.12) 0%, transparent 70%)",
                  transform: "scale(1.6)",
                  filter: "blur(16px)",
                }}
              />
              <div className="absolute -inset-1 bg-primary/20 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-500" />
              <Image
                alt="Cyrus Mante"
                width={160}
                height={160}
                priority
                className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-zinc-300 dark:border-zinc-800 saturate-[.85] [@media(hover:hover)]:hover:saturate-100 transition-all duration-500 object-cover relative"
                src="/images/me-cropped.jpg"
              />
            </motion.div>
            <motion.div
              className="flex flex-col items-center text-center md:items-start md:text-left"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <h1 className="font-mono text-3xl md:text-5xl font-light text-zinc-900 dark:text-white mb-2">
                &lt;Cyrus Mante&gt;
              </h1>
              <p className="font-mono text-zinc-600 dark:text-zinc-400 text-lg md:text-xl font-light">
                <span aria-hidden="true">//</span>ml engineer
              </p>
              <a
                href="https://docs.google.com/document/d/1DhbWY81LX608xCGZq3zYWxomhyi0VqsXO1zBR0d8UHQ/preview"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono inline-block mt-4 border border-zinc-300 dark:border-zinc-800 hover:border-primary px-4 py-2 text-xs text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors"
              >
                [view_resume]
              </a>
            </motion.div>
          </section>

          {/* Sections container */}
          <div className="space-y-16">
            {/* About */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              <SectionHeading><span aria-hidden="true">//</span>about</SectionHeading>
              <div className="space-y-4 text-zinc-700 dark:text-zinc-400 leading-relaxed max-w-2xl font-light">
                <motion.p variants={staggerItem}>
                  hi, i&apos;m Cyrus — cy for short. i build AI systems end-to-end:
                  from messy data and model experiments all the way to deployed
                  tools that people actually use. i&apos;ve shipped LLM-powered apps,
                  computer vision pipelines, and internal dev tools across consulting,
                  publishing, and education.
                </motion.p>
                <motion.p variants={staggerItem}>
                  outside of work, i speak at conferences, mentor students,
                  and try to make AI less intimidating for people just getting started.
                </motion.p>
              </div>
            </motion.section>


            {/* Talks */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={staggerContainer}
            >
              <SectionHeading><span aria-hidden="true">//</span>talks</SectionHeading>
              <ul className="grid md:grid-cols-2 gap-4">
                {talks.map((talk) => (
                  <motion.li key={talk.href} variants={staggerItem}>
                    <Link href={talk.href} className="group block h-full border border-zinc-300 dark:border-zinc-800 p-4 hover:border-primary transition-colors">
                      <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">{talk.event}</p>
                      <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-primary transition-colors">{talk.title}</p>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.section>

            {/* Work Experience */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={staggerContainer}
            >
              <SectionHeading><span aria-hidden="true">//</span>work experience</SectionHeading>
              <div className="space-y-10">
                {jobs.map((job) => (
                  <motion.article key={job.org} variants={staggerItem}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-6 gap-y-1 mb-3">
                      <h3>
                        <span className="font-medium text-zinc-900 dark:text-zinc-100">{job.org}</span>
                        <span className="font-mono text-sm text-zinc-600 dark:text-zinc-400 ml-2"><span aria-hidden="true">//</span>{job.role}</span>
                      </h3>
                      <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400 shrink-0">{job.dates}</span>
                    </div>
                    <ul className="space-y-2">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-4">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-2 shrink-0" />
                          <p className="text-zinc-700 dark:text-zinc-400 text-sm font-light leading-relaxed">{b}</p>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </div>
            </motion.section>

            {/* Technologies */}
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={staggerContainer}
            >
              <SectionHeading><span aria-hidden="true">//</span>technologies</SectionHeading>
              <motion.div variants={staggerItem} className="grid grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-6">
                <div>
                  <p className="font-mono font-medium text-xs text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-widest">AI/ML</p>
                  <p className="text-sm font-light">Python, TensorFlow, PyTorch, Scikit-learn</p>
                </div>
                <div>
                  <p className="font-mono font-medium text-xs text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-widest">Frontend</p>
                  <p className="text-sm font-light">React, Next.js, TypeScript, TailwindCSS</p>
                </div>
                <div>
                  <p className="font-mono font-medium text-xs text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-widest">Backend</p>
                  <p className="text-sm font-light">Node.js, Django, FastAPI, PostgreSQL</p>
                </div>
                <div>
                  <p className="font-mono font-medium text-xs text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-widest">Cloud</p>
                  <p className="text-sm font-light">AWS, Docker, GCP, Azure</p>
                </div>
                <div>
                  <p className="font-mono font-medium text-xs text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-widest">Coding Assistants</p>
                  <p className="text-sm font-light">Claude Code, Codex, Ollama</p>
                </div>
                <div>
                  <p className="font-mono font-medium text-xs text-zinc-600 dark:text-zinc-400 mb-2 uppercase tracking-widest">AI Agent Stack</p>
                  <p className="text-sm font-light">LangChain, LangGraph, Langfuse</p>
                </div>
              </motion.div>
            </motion.section>

            {/* Child sections (Projects, Blog, Contact) */}
            {children}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HeroSection;
