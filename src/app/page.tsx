"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("About");
  const [portfolioFilter, setPortfolioFilter] = useState("All");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") setIsDark(false);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove("light-theme");
    } else {
      document.documentElement.classList.add("light-theme");
    }
  }, [isDark]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const onEnter = () => {};
    const onLeave = () => {};
    const interactives = document.querySelectorAll("a, button, .glow-card, .skill-tag");
    interactives.forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    return () => {
      interactives.forEach(el => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [activeTab]);


  const tabs = ["About", "Resume", "Portfolio", "Blog", "Contact"];

  type Project = {
    title: string;
    category: string;
    role: string;
    year: string;
    badge: string;
    description: string;
    learned: string[];
    stack: string[];
    links: { label: string; href: string }[];
  };

  const projectCategories = ["All", "Machine Learning", "Competitions", "Software", "Hackathons"];

  const projects: Project[] = [
    {
      title: "Physics-Informed Wellbore Flow Prediction",
      category: "Machine Learning",
      role: "Personal research project · mentored by A. Qayibov (BEU)",
      year: "Apr 2026 · extended Oct 2026",
      badge: "R² 0.94",
      description:
        "PyTorch ConvLSTM that reconstructs downhole flow profiles from 1GB+ (~26M rows) of fiber-optic temperature telemetry. Reached R² 0.94 on the producing zone with spatial cross-validation, and enforces a physical zero-flow boundary below it. Presented for the Microsoft AI Innovators Programme certificate.",
      learned: [
        "A model that never saw the dead zone predicted ~700 BFPD there: extrapolation needs physics constraints, not more epochs.",
        "R² collapses when the test split has near-zero variance; I now check the split before trusting a metric.",
        "Finding and removing time-series leakage changed the results more than any architecture choice.",
      ],
      stack: ["Python", "PyTorch", "ConvLSTM", "Pandas", "NumPy", "GitHub Actions"],
      links: [
        { label: "GitHub", href: "https://github.com/aliyev-toghrul/DTS-Thermodynamic-ML-Modeling" },
        { label: "Slides", href: "https://github.com/aliyev-toghrul/DTS-Thermodynamic-ML-Modeling/blob/main/Project_Presentation.pdf" },
      ],
    },
    {
      title: "RSNA 2026 Knee Abnormality Detection",
      category: "Competitions",
      role: "Team of 3 · author of the team's final submission",
      year: "Sep – Oct 2026",
      badge: "0.899 private AUC",
      description:
        "Kaggle research competition: detect 12 abnormalities from knee MRI. Built the team's final DINOv3 rank-ensemble (0.899 private / 0.922 public macro ROC-AUC) and repaired and retrained a DINOv2 5-fold pipeline on 3,405 studies (public 0.639 → 0.713).",
      learned: [
        "Frozen foundation-model features (DINOv2/v3) plus a light head beat training from scratch on a small labelled set.",
        "Fixing the data (repaired studies, clean folds) gave a bigger jump than tuning the model.",
        "Public and private leaderboards disagree; out-of-fold CV is what I trust.",
      ],
      stack: ["PyTorch", "DINOv2", "DINOv3", "scikit-learn", "Kaggle"],
      links: [{ label: "Kaggle", href: "https://www.kaggle.com/toghrulaliyev" }],
    },
    {
      title: "Gemma 4 Developer Agent",
      category: "Competitions",
      role: "Team of 2 · Google × Kaggle Featured competition",
      year: "Nov – Dec 2026",
      badge: "Timeouts 23 → 17",
      description:
        "Autonomous bug-fixing coding agent on Gemma 4 (31B) under strict time, tool-call and token budgets. A/B-tested prompt and config changes on a 72-task local eval, cut timeouts from 23 to 17 and iterated 4 agent versions (v2–v5), choosing each change from traces of failed runs.",
      learned: [
        "Agent quality is mostly budgets and stopping rules: many correct fixes simply had not been written when time ran out.",
        "A local eval set is the only way to compare agent versions on a noisy leaderboard.",
        "Paired A/B runs on the same tasks separate real gains from luck.",
      ],
      stack: ["Python", "Gemma 4", "LLM agents", "Prompt evaluation"],
      links: [{ label: "Kaggle", href: "https://www.kaggle.com/toghrulaliyev" }],
    },
    {
      title: "ADY DataRace: Train Occupancy Forecasting",
      category: "Competitions",
      role: "Individual · datarace.ai",
      year: "Nov 2026",
      badge: "131 tests",
      description:
        "Forecast 4 months of segment-level train occupancy as if standing at the information cutoff. Built a hierarchical route-and-calendar baseline with leak-free temporal validation and cold-start scenarios; tested LightGBM and other challengers under pre-registered rules with date-clustered bootstrap CIs and kept the baseline when none beat it. 131 automated tests.",
      learned: [
        "Validation has to imitate the real forecast problem (cutoff, horizon, new routes) or the scores lie.",
        "Error diagnosis by segment found the real bug: a flattened weekday/weekend ratio, not the level.",
        "Champion–challenger rules stop you from shipping public-leaderboard noise.",
      ],
      stack: ["Python", "LightGBM", "Pandas", "pytest", "uv"],
      links: [],
    },
    {
      title: "ZeroShock: Travel & Relocation Companion",
      category: "Software",
      role: "QA & Risk Analyst + feature developer · team of 3",
      year: "Nov – Dec 2026",
      badge: "35 findings · 18 fixes",
      description:
        "Built in the Holberton × 4SIM \"AI for Engineers\" program and pitched at Demo Day. Expo/React Native + Supabase app with a Claude-powered guide. I ran the QA and risk audit (SQL/RLS, edge functions, secrets, dependencies), logged 35 findings, shipped 18 fixes and built the \"View as Brochure\" feature with tests.",
      learned: [
        "Row-level security and edge functions are where a Supabase app actually leaks; I learned to audit them first.",
        "A numbered findings log (F-01…F-35) with regression passes keeps a 3-person team from re-breaking things.",
        "Shipping a feature end to end: data builder, AZ/EN/RU copy, viewer, print/PDF and tests.",
      ],
      stack: ["Expo", "React Native", "TypeScript", "Supabase", "SQL/RLS"],
      links: [{ label: "Live", href: "https://zeroshock.vercel.app" }],
    },
    {
      title: "AgentSpace",
      category: "Hackathons",
      role: "Team project · Meta Global Hackathon",
      year: "Nov 2026",
      badge: "Meta Hackathon",
      description:
        "Multiplayer engineering workspace built around a live software-architecture graph with human-controlled AI review agents. My part: Meta model routing through OpenRouter with fallback, structured agent reviews through the existing workflow, an isolated Vercel deployment, plus Vitest unit tests and a Playwright end-to-end test.",
      learned: [
        "Routing between model providers needs fallbacks and structured outputs, or one flaky API breaks the whole review flow.",
        "Deploying a full-stack app safely means excluding local data and secrets from the build first.",
      ],
      stack: ["TypeScript", "React", "Node.js", "OpenRouter", "Vitest", "Playwright", "Vercel"],
      links: [
        { label: "Live", href: "https://agentspace-meta.vercel.app" },
        { label: "GitHub", href: "https://github.com/aliyev-toghrul/ai-space-platform" },
      ],
    },
    {
      title: "Ember: Offline Android Habit & Focus Tracker",
      category: "Software",
      role: "AI-assisted engineering · I specified, reviewed, tested and released",
      year: "Oct 2026 – Present",
      badge: "v0.5.0",
      description:
        "Native Android app in daily use: streaks, focus sessions, notebook, reminders and JSON backup, fully offline. Built with AI coding agents (Claude Code, Codex) with Room migrations, JUnit/Robolectric tests and GitHub Actions CI (tests, lint, APK).",
      learned: [
        "Database migrations must be tested on real, populated data before an update reaches a phone.",
        "Directing AI agents well takes clear specs, small reviewed changes and CI that gates every merge.",
      ],
      stack: ["Kotlin", "Jetpack Compose", "Room", "JUnit", "Robolectric", "GitHub Actions"],
      links: [{ label: "GitHub", href: "https://github.com/aliyev-toghrul/ember" }],
    },
    {
      title: "Small Tools: opportunity-radar & beu-grade-monitor",
      category: "Software",
      role: "Personal automation",
      year: "Jun – Dec 2026",
      badge: "36 sources",
      description:
        "opportunity-radar: a daily GitHub Actions job that scans 36 scholarship and internship sources, stores changes in SQLite and sends Telegram digests and deadline reminders. beu-grade-monitor: a scheduled scraper that alerts me on Telegram when my university grades or absences change, with retries and change logs.",
      learned: [
        "Scheduled jobs need retries, change logs and idempotent writes, or they fail silently.",
        "Diffing against stored state turns a noisy scrape into a short, useful alert.",
      ],
      stack: ["Python", "GitHub Actions", "SQLite", "Telegram Bot API"],
      links: [],
    },
    {
      title: "ZeroT: AI Cybersecurity Triage for SMEs",
      category: "Hackathons",
      role: "GDG Baku \"Build with AI\" Hackathon · Finalist",
      year: "Mar 2026",
      badge: "Finalist",
      description:
        "Security-readiness platform for small businesses without a security team. Its threat scanner checks URLs and emails against Google Safe Browsing, PhishTank and URLScan, then uses Gemini to explain the risk in plain language.",
      learned: [
        "Combining database lookups with LLM reasoning beats either alone for phishing triage.",
        "Security tools for non-experts live or die on plain-language explanations.",
      ],
      stack: ["Next.js", "Gemini API", "Safe Browsing", "PhishTank", "URLScan", "Vercel"],
      links: [
        { label: "Live", href: "https://zerot.vercel.app" },
        { label: "GitHub", href: "https://github.com/aliyev-toghrul/ZeroT" },
      ],
    },
  ];

  const skills = [
    { category: "Programming", items: ["Python", "SQL", "C++", "Bash"] },
    { category: "Familiar", items: ["Kotlin", "TypeScript", "Swift"] },
    {
      category: "ML / Data",
      items: ["PyTorch", "scikit-learn", "LightGBM", "Pandas", "NumPy", "Hugging Face", "DINOv2/v3", "LLM agents", "RAG", "Leak-free validation", "Calibration"],
    },
    {
      category: "Engineering",
      items: ["Git", "GitHub Actions", "Linux", "Django", "Supabase", "pytest", "Playwright", "Vercel"],
    },
  ];

  const experience = [
    {
      role: "Undergraduate Research Contributor",
      org: "Inha University Sensor & Vision Collaboration (D405 Lab) · supervised by Dr. Mukhiddin Toshpulatov",
      period: "Sep 2026 – Present",
      type: "Research",
      bullets: [
        "Built a fingertip contact-detection dataset by aligning Intel RealSense D405 depth with fingertip telemetry: 50,775 frames from 55 sessions.",
        "Engineered 77 height and motion features; evaluated HistGradientBoosting with leave-participants-out GroupKFold so scores reflect unseen people.",
      ],
    },
    {
      role: "QA & Risk Analyst",
      org: "ZeroShock · Holberton × 4SIM \"AI for Engineers\" program (1 of 30 selected from 170+)",
      period: "Nov – Dec 2026",
      type: "Team of 3 · Completed",
      bullets: [
        "Audited the app's SQL/RLS policies, edge functions, secrets and dependencies; logged 35 findings and shipped 18 fixes.",
        "Built the \"View as Brochure\" feature with tests and pitched the app at the program's Demo Day.",
      ],
    },
    {
      role: "Co-founder & Team Lead",
      org: "Academic Exchange Network (AEN)",
      period: "2026 – Present",
      type: "Leadership",
      bullets: [
        "Co-lead a 600+ member student tech community through Management, Development and Outreach teams.",
        "Launched two sub-societies: a Python society (in collaboration with PyCon) and the Quantum Research Society for physics.",
      ],
    },
    {
      role: "Apple Authorized Training Center",
      org: "BEU × 4SIM × StrategEast",
      period: "Oct 2026 – Present",
      type: "Selected 1 of 15 from 150+",
      bullets: [
        "Three-month Swift/Xcode track with weekly labs on campus, alongside the degree.",
      ],
    },
    {
      role: "AI Innovators Programme",
      org: "Microsoft (remote, Türkiye)",
      period: "May – Aug 2026",
      type: "Certificate of completion",
      bullets: [
        "Earned the certificate by presenting my DTS wellbore-flow ML project in a recorded demo approved by the program lead.",
      ],
    },
    {
      role: "Section Leader",
      org: "Stanford Code in Place",
      period: "Apr – May 2026",
      type: "Volunteer · Completed",
      bullets: [
        "Taught Python and OOP (CS106A curriculum) to a section of 10–15 students in weekly sessions.",
        "Ran extra one-on-one sessions for students who were stuck.",
      ],
    },
    {
      role: "Computer Science Translator",
      org: "Khan Academy",
      period: "May – Aug 2026",
      type: "Volunteer · Completed",
      bullets: [
        "Translated computer science content (JavaScript courses) into Azerbaijani so Azerbaijani speakers can learn programming in their own language.",
      ],
    },
    {
      role: "Research Contributor: Literature Reviews",
      org: "Baku Engineering University · supervised by Artughrul Qayibov",
      period: "2025 – Jun 2026",
      type: "Research · Completed",
      bullets: [
        "Wrote two supervised literature reviews, on neural network architectures and on meta-heuristic multi-agent decision-making, published on LinkedIn.",
      ],
    },
  ];

  const education = [
    {
      degree: "B.S. Data Science & Analytics",
      school: "BEU × INHA University — Dual Degree",
      period: "2025 – Expected Jul 2029",
      detail:
        "GPA 93.06/100 · Full State Merit Scholarship · National university entrance exam 618.2/700 · Republican Informatics Olympiad, republic stage (2025)",
    },
  ];

  const certs = [
    { name: "Machine Learning Specialization", issuer: "DeepLearning.AI · Andrew Ng" },
    { name: "AI Innovators Programme", issuer: "Microsoft · 2026" },
    { name: "Data Analysis with Python", issuer: "IBM / Coursera" },
    { name: "Google AI Essentials Specialization (4-course)", issuer: "Google · Mar 2026 · ID: SQNCONMLK4MR" },
    { name: "Natural Sciences & Research", issuer: "Constructor University · May 2026" },
    { name: "Claude 101", issuer: "Anthropic" },
    { name: "AI Fluency: Framework & Foundations", issuer: "Anthropic" },
    { name: "Google Prompting Essentials Specialization", issuer: "Google / Coursera · Feb 2026" },
  ];

  const blogPosts = [
    {
      title: "The Neural Network Family: A Guide to Every Major Architecture",
      date: "May 2026",
      readTime: "8 mins",
      tag: "Deep Learning",
      chip: "Neural Networks",
      image: "/blog-nn.png",
      description:
        "A visual deep-dive into FNN, CNN, RNN/LSTM, Transformers, GNNs and Spiking Neural Networks: when to use each and why. Supervised by Artughrul Qayibov, BEU.",
      link: "https://www.linkedin.com/posts/toghrul-aliyev17_ai-artificialintelligence-neuralnetworks-activity-7448614843626029057-fyPu",
    },
    {
      title: "Meta-Heuristic Based Multi-Agent Decision-Making Systems",
      date: "Apr 2026",
      readTime: "10 mins",
      tag: "AI Research",
      chip: "Multi-Agent Systems",
      image: "/blog-multiagent.png",
      description:
        "A literature review of meta-heuristic optimization in multi-agent systems, and the gap between theoretical models and real deployments.",
      link: "https://www.linkedin.com/posts/toghrul-aliyev17_multiagentsystems-swarmintelligence-metaheuristics-activity-7444503086833807360-5cin",
    },
  ];

  return (
    <div className="min-h-screen t-bg t-body font-sans selection:bg-blue-900/40">
      {/* Floating theme toggle — fixed to page corner */}
      <button
        onClick={toggleTheme}
        className="theme-toggle fixed top-5 right-5 z-50"
        aria-label="Toggle theme"
      >
        {isDark ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        )}
      </button>

      <main className="max-w-6xl mx-auto px-4 py-8 lg:py-20 flex flex-col lg:flex-row gap-6 items-start">

        {/* ── SIDEBAR ── */}
        <aside className="w-full lg:w-[280px] lg:sticky lg:top-10 t-surface t-border border rounded-3xl p-8 flex flex-col items-center shrink-0">
          <div className="t-icon-bg rounded-3xl p-4 mb-6 shadow-xl avatar-wrap">
            <img
              src="/Profile_Photo.png"
              alt="Toghrul Aliyev"
              className="w-24 h-24 lg:w-32 lg:h-32 rounded-3xl object-cover t-surface"
            />
          </div>

          <div className="text-center mb-8">
            <h1 className="text-xl font-bold t-heading mb-3">Toghrul Aliyev</h1>
            <span className="px-4 py-1.5 bg-[#06061e] text-xs font-semibold text-blue-200 rounded-lg border border-blue-800">
              ML / AI Engineer
            </span>
          </div>

          <div className="w-full t-border border-t pt-8 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 t-icon-bg t-border border rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase t-faint font-bold tracking-wider">Email</p>
                <a href="mailto:toghrulaliyev724@gmail.com" className="text-xs t-body truncate block hover:text-cyan-400 transition-colors">
                  toghrulaliyev724@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 t-icon-bg t-border border rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 15 19.79 19.79 0 0 1 1.94 6.4 2 2 0 0 1 3.91 4.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 11.91a16 16 0 0 0 5.99 5.99l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <p className="text-[10px] uppercase t-faint font-bold tracking-wider">Phone</p>
                <a href="tel:+994505190132" className="text-xs t-body hover:text-cyan-400 transition-colors">+994 50 519 0132</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 t-icon-bg t-border border rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <p className="text-[10px] uppercase t-faint font-bold tracking-wider">Location</p>
                <p className="text-xs t-body">Baku, Azerbaijan</p>
              </div>
            </div>
          </div>

          <div className="w-full mt-6 space-y-3">
            <a
              href="/Toghrul_Aliyev_CV.pdf"
              download="Toghrul_Aliyev_CV.pdf"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#06061e] rounded-xl text-blue-200 text-xs font-semibold hover:bg-[#0a0a2e] transition-all border border-blue-800"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Download CV
            </a>

            <div className="flex justify-center gap-4 pt-1">
              <a href="https://github.com/aliyev-toghrul" target="_blank" aria-label="GitHub" className="sidebar-icon text-slate-500 hover:text-cyan-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/aliyevtoghrul/" target="_blank" aria-label="LinkedIn" className="sidebar-icon text-slate-500 hover:text-cyan-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="https://www.kaggle.com/toghrulaliyev" target="_blank" rel="noopener noreferrer" aria-label="Kaggle" className="sidebar-icon text-slate-500 hover:text-cyan-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358"/></svg>
              </a>
              <a href="https://medium.com/@toghrul.aliyev" target="_blank" rel="noopener noreferrer" aria-label="Medium" className="sidebar-icon text-slate-500 hover:text-cyan-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <mask id="medium-new-mask">
                      <rect width="24" height="24" rx="4.5" fill="white" />
                      <text
                        x="1.6"
                        y="17.8"
                        fill="black"
                        fontFamily="Georgia, 'Times New Roman', serif"
                        fontWeight="700"
                        fontSize="16.5"
                        letterSpacing="-0.8"
                      >
                        Me
                      </text>
                    </mask>
                  </defs>
                  <rect width="24" height="24" rx="4.5" fill="currentColor" mask="url(#medium-new-mask)" />
                </svg>
              </a>
              <a href="https://x.com/ToghrulA69554" target="_blank" rel="noopener noreferrer" aria-label="X" className="sidebar-icon text-slate-500 hover:text-cyan-400 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>
        </aside>

        {/* ── CONTENT AREA ── */}
        <div className="flex-1 w-full min-w-0 flex flex-col gap-6 relative">

          {/* Desktop Nav */}
          <nav className="absolute top-0 right-0 z-10 hidden lg:flex t-surface t-border border rounded-bl-3xl rounded-tr-3xl overflow-hidden px-2 items-center">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`nav-tab px-6 py-2.5 my-2 mx-1 text-sm font-medium transition-all rounded-lg ${
                  activeTab === tab ? "t-accent-t active nav-active" : "t-muted hover:t-body"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          {/* Mobile Nav */}
          <nav className="lg:hidden t-surface t-border border rounded-2xl flex justify-around p-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-2.5 text-xs font-medium rounded-xl transition-colors ${
                  activeTab === tab ? "t-icon-bg text-blue-300" : "text-slate-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          {/* Main Article */}
          <article className="t-bg t-border border rounded-3xl p-6 lg:p-10 min-h-[600px]">
            <header className="mb-8">
              <h2 className="text-3xl font-bold t-heading mb-2">
                {activeTab}
              </h2>
              <div className="w-10 h-1 bg-[#06061e] rounded-full"></div>
            </header>

            {/* ── ABOUT ── */}
            {activeTab === "About" && (
              <section className="fade-up">
                <p className="t-body leading-relaxed mb-10">
                  Data Science &amp; Analytics student at BEU × INHA University (GPA 93.06/100, full state merit scholarship), looking for ML, AI and software engineering internships.
                  <br /><br />
                  I work across the ML stack: undergraduate computer-vision research at Inha&apos;s D405 lab, Kaggle competitions in medical imaging and LLM agents, time-series forecasting, and team products where I own QA, risk and features. What I care about most is validation that tells the truth: no leakage, splits that match the real problem, and tests that catch regressions.
                </p>

                <h3 className="text-2xl font-bold t-heading mb-6">What I&apos;m Doing</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glow-card relative overflow-hidden t-card-alt t-border border rounded-2xl p-6 flex gap-4 shadow-lg card-accent-top">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/25 to-cyan-500/10 border border-blue-500/30 flex items-center justify-center text-blue-300">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v8"/><path d="m16 6-4 4-4-4"/><path d="M12 14v8"/><path d="m8 18 4 4 4-4"/><path d="m19 9-4 4 4 4"/><path d="m5 15 4-4-4-4"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold t-heading mb-2">ML Modeling & Training</h4>
                      <p className="text-xs t-muted leading-relaxed">
                        Training and validating models on real data: ConvLSTM on sensor telemetry, DINOv2/v3 on medical images, LightGBM on time series.
                      </p>
                    </div>
                  </div>

                  <div className="glow-card relative overflow-hidden t-card-alt t-border border rounded-2xl p-6 flex gap-4 shadow-lg card-accent-top">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/25 to-cyan-500/10 border border-blue-500/30 flex items-center justify-center text-blue-300">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold t-heading mb-2">AI Engineering</h4>
                      <p className="text-xs t-muted leading-relaxed">
                        Building LLM agents and AI features with eval sets, budgets and fallbacks, from a Gemma 4 coding agent to multi-provider model routing.
                      </p>
                    </div>
                  </div>

                  <div className="glow-card relative overflow-hidden t-card-alt t-border border rounded-2xl p-6 flex gap-4 shadow-lg card-accent-top">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/25 to-cyan-500/10 border border-blue-500/30 flex items-center justify-center text-blue-300">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold t-heading mb-2">Competitive ML</h4>
                      <p className="text-xs t-muted leading-relaxed">
                        Kaggle and DataRace competitions: leak-free validation, ensembling and honest error analysis under deadline pressure.
                      </p>
                    </div>
                  </div>

                  <div className="glow-card relative overflow-hidden t-card-alt t-border border rounded-2xl p-6 flex gap-4 shadow-lg card-accent-top">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/25 to-cyan-500/10 border border-blue-500/30 flex items-center justify-center text-blue-300">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold t-heading mb-2">QA, Risk & Testing</h4>
                      <p className="text-xs t-muted leading-relaxed">
                        Auditing apps for security and correctness (SQL/RLS, secrets, dependencies) and backing fixes with automated tests.
                      </p>
                    </div>
                  </div>

                  <div className="glow-card relative overflow-hidden t-card-alt t-border border rounded-2xl p-6 flex gap-4 shadow-lg card-accent-top">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/25 to-cyan-500/10 border border-blue-500/30 flex items-center justify-center text-blue-300">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold t-heading mb-2">Research</h4>
                      <p className="text-xs t-muted leading-relaxed">
                        Undergraduate research on tactile contact detection with depth cameras (Inha D405 lab), plus physics-informed sequence models.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ── RESUME ── */}
            {activeTab === "Resume" && (
              <section className="fade-up space-y-10">

                <a
                  href="/Toghrul_Aliyev_CV.pdf"
                  download="Toghrul_Aliyev_CV.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#06061e] rounded-xl text-blue-200 text-sm font-semibold hover:bg-[#0a0a2e] transition-all border border-[#1e3a8a]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Download Full CV (PDF)
                </a>

                {/* Education */}
                <div>
                  <h3 className="text-lg font-bold t-heading mb-6 flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                    Education
                  </h3>
                  <div className="relative pl-6 border-l-2 t-border space-y-6">
                    {education.map((e, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[1.45rem] top-1.5 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-[#1e3a8a] shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
                        <p className="font-bold t-heading text-sm">{e.school}</p>
                        <p className="text-sm t-muted">{e.degree}</p>
                        <p className="text-xs text-cyan-400 mt-0.5 font-mono">{e.period}</p>
                        {e.detail && <p className="text-xs t-faint mt-1">{e.detail}</p>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h3 className="text-lg font-bold t-heading mb-6 flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3ff2d7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                    Experience
                  </h3>
                  <div className="relative pl-6 border-l-2 t-border space-y-8">
                    {experience.map((e, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[1.45rem] top-1.5 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-[#1e3a8a] shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <p className="font-bold t-heading text-sm">{e.role}</p>
                          <span className="text-[10px] px-2.5 py-1 t-border border t-faint rounded-full font-medium">{e.type}</span>
                        </div>
                        <p className="text-sm t-muted">{e.org}</p>
                        <p className="text-xs text-cyan-400 mt-0.5 mb-2 font-mono">{e.period}</p>
                        <ul className="space-y-1.5">
                          {e.bullets.map((b, j) => (
                            <li key={j} className="text-xs t-muted flex gap-2 leading-relaxed">
                              <span className="text-cyan-400 shrink-0 mt-0.5">–</span>{b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-lg font-bold t-heading mb-6 flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3ff2d7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v8"/><path d="m16 6-4 4-4-4"/><path d="M12 14v8"/><path d="m8 18 4 4 4-4"/><path d="m19 9-4 4 4 4"/><path d="m5 15 4-4-4-4"/></svg>
                    My Skills
                  </h3>
                  <div className="space-y-3">
                    {skills.map((group) => (
                      <div key={group.category}>
                        <p className="text-[10px] uppercase t-faint font-bold tracking-wider mb-1.5">{group.category}</p>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span key={item} className="skill-tag text-xs px-3 py-1.5 t-card t-border border rounded-full t-body">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] t-faint mt-3">Languages: Azerbaijani (native) · English (C1, Duolingo 125/160) · Turkish (fluent) · Korean &amp; Russian (basic)</p>
                </div>

                {/* Certifications */}
                <div>
                  <h3 className="text-lg font-bold t-heading mb-6 flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3ff2d7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                    Certifications
                  </h3>
                  <div className="relative pl-6 border-l-2 t-border space-y-6">
                    {certs.map((c, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[1.45rem] top-1.5 w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-[#1e3a8a] shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
                        <p className="text-sm font-semibold t-heading leading-tight">{c.name}</p>
                        <p className="text-xs t-faint mt-0.5">{c.issuer}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </section>
            )}

            {/* ── PORTFOLIO ── */}
            {activeTab === "Portfolio" && (
              <section className="fade-up space-y-6">
                <p className="t-muted text-sm leading-relaxed">
                  Research, competitions and products I built or shipped with a team, and what each one taught me.
                </p>

                <div className="flex flex-wrap gap-2">
                  {projectCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setPortfolioFilter(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        portfolioFilter === cat
                          ? "bg-blue-600 text-white border-indigo-600"
                          : "bg-transparent text-slate-400 border-[#1f2535] hover:border-[#1e3a8a] hover:text-blue-300"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {projects
                    .filter((p) => portfolioFilter === "All" || p.category === portfolioFilter)
                    .map((p) => (
                      <article key={p.title} className="glow-card t-card t-border border rounded-2xl p-5 flex flex-col gap-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-sm font-bold t-heading leading-snug">{p.title}</h3>
                            <p className="text-[11px] t-faint mt-1">{p.role}</p>
                          </div>
                          <span className="shrink-0 text-[10px] px-2.5 py-1 bg-cyan-500/15 border border-cyan-500/40 text-cyan-400 rounded-full font-semibold">
                            {p.badge}
                          </span>
                        </div>
                        <p className="text-xs text-cyan-400 font-mono">{p.year} · {p.category}</p>
                        <p className="text-xs t-muted leading-relaxed">{p.description}</p>
                        <div>
                          <p className="text-[10px] uppercase t-faint font-bold tracking-wider mb-1.5">What I learned</p>
                          <ul className="space-y-1.5">
                            {p.learned.map((l, j) => (
                              <li key={j} className="text-xs t-muted flex gap-2 leading-relaxed">
                                <span className="text-cyan-400 shrink-0 mt-0.5">–</span>{l}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                          {p.stack.map((t) => (
                            <span key={t} className="skill-tag text-[10px] px-2.5 py-1 t-card-alt t-border border rounded-full t-muted">{t}</span>
                          ))}
                        </div>
                        {p.links.length > 0 && (
                          <div className="flex gap-2">
                            {p.links.map((l) => (
                              <a
                                key={l.href}
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-500/15 border border-blue-500/40 text-blue-300 rounded-full text-xs font-medium hover:bg-blue-500/30 transition-colors"
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                                {l.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </article>
                    ))}
                </div>

                <p className="text-xs t-faint">Also took part in: n8n Hackathon (2026), NeuroBridge.SI AI Hackathon Baku (Oct 2026).</p>

                <div className="pt-2 text-center">
                  <a
                    href="https://github.com/aliyev-toghrul"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm t-muted hover:text-cyan-400 transition-colors"
                  >
                    View all repositories on GitHub →
                  </a>
                </div>
              </section>
            )}

            {/* ── BLOG ── */}
            {activeTab === "Blog" && (
              <section className="fade-up space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  {blogPosts.map((post) => (
                    <div key={post.title} className="glow-card t-card t-border border rounded-2xl overflow-hidden group">
                      <div className="relative overflow-hidden h-44">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-3 left-3">
                          <span className="text-[10px] px-2.5 py-1 bg-blue-600 text-white rounded-full font-semibold backdrop-blur-sm shadow-lg shadow-blue-500/30">{post.tag}</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-xs t-faint mb-3">{post.date} · {post.readTime}</p>
                        <h3 className="text-sm font-bold t-heading mb-2 leading-snug group-hover:text-blue-400 transition-colors">{post.title}</h3>
                        <p className="text-xs t-muted leading-relaxed mb-4">{post.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="skill-tag text-[10px] px-2.5 py-1 t-card t-border border rounded-full t-muted">{post.chip}</span>
                          <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-400 hover:text-white transition-colors flex items-center gap-1 font-medium">
                            Read on LinkedIn
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* ── CONTACT ── */}
            {activeTab === "Contact" && (
              <section className="fade-up space-y-8">
                {/* Info cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      label: "Email",
                      value: "toghrulaliyev724@gmail.com",
                      href: "mailto:toghrulaliyev724@gmail.com",
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
                    },
                    {
                      label: "Phone",
                      value: "+994 50 519 0132",
                      href: "tel:+994505190132",
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 15 19.79 19.79 0 0 1 1.94 6.4 2 2 0 0 1 3.91 4.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 11.91a16 16 0 0 0 5.99 5.99l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
                    },
                    {
                      label: "Location",
                      value: "Baku, Azerbaijan",
                      href: "#",
                      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
                    },
                  ].map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      className="glow-card flex items-center gap-3 bg-[#14171e] border border-[#1f2535] rounded-2xl p-4 hover:border-blue-500/50 transition-all group"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#06061e] border border-[#1e3a8a] flex items-center justify-center text-blue-300 shrink-0">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] uppercase t-faint font-bold tracking-wider">{item.label}</p>
                        <p className="text-xs t-body truncate group-hover:text-cyan-400 transition-colors">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Contact Form */}
                <form
                  action="https://formspree.io/f/xzzblwpq"
                  method="POST"
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs t-muted mb-1.5 block">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        required
                        className="w-full bg-[#14171e] border border-[#1f2535] rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/60 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-zinc-400 mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        required
                        className="w-full bg-[#14171e] border border-[#1f2535] rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/60 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 mb-1.5 block">Your Message</label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Write your message here..."
                      required
                      className="w-full bg-[#14171e] border border-[#1f2535] rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500/60 transition-colors resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#06061e] text-blue-200 font-semibold rounded-xl hover:bg-[#0a0a2e] transition-all text-sm border border-blue-800"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                    Send Message
                  </button>
                </form>

              </section>
            )}

          </article>

          <footer className="text-center text-xs t-faint pb-4">
            © {new Date().getFullYear()} Toghrul Aliyev
          </footer>
        </div>

      </main>
    </div>
  );
}
