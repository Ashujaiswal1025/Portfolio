"use client";

import { FormEvent, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Database,
  Download,
  GraduationCap,
  GitBranch,
  Link,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Server,
  Sparkles,
  Sun,
  TerminalSquare,
  Wrench,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { title } from "process";

const navItems = [
  "Home",
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
];

const roleTitles = ["Full Stack Developer", "AI/GenAI Engineer"];

const skills = [
  {
    title: "Languages",
    icon: Code2,
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "C++"],
  },
  {
    title: "AI / GenAI",
    icon: BrainCircuit,
    featured: true,
    items: [
      "LLMs",
      "RAG",
      "LangChain",
      "Vector Databases (ChromaDB)",
      "Prompt Engineering",
      "Tool-Calling Agents",
    ],
  },
  {
    title: "Frontend",
    icon: TerminalSquare,
    items: ["Next.js", "React.js", "Redux Toolkit", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "REST APIs", "FastAPI", "MongoDB"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
  {
    title: "CS Fundamentals",
    icon: Database,
    items: ["DSA", "DBMS", "OOPs"],
  },
];

const stats = [
  ["40", "%", "reduction in duplicate UI code"],
  ["30", "%", "faster feature delivery"],
  ["70", "%", "faster document retrieval"],
  ["35", "%", "improved query accuracy"],
];

const projects = [
  {
    title: "AI Code Review Agent",
    category: "AI-GenAI",
    tags: ["Next.js", "FastAPI", "LangChain", "ChromaDB", "RAG"],
    bullets: [
      "AI-powered code review tool analyzing repositories with 50+ files.",
      "RAG pipeline with ChromaDB vector search for context-aware code analysis.",
      "Tool-calling agents for automated repository analysis and review generation.",
      "REST API integrations connecting frontend, AI services, and vector database.",
    ],
    demo: "https://ai-code-review-agent-frontend-amber.vercel.app/",
  },
  {
    title: "Velarro Estate",
    category: "Full Stack",
    tags: ["Next.js", "TypeScript", "Express.js", "Tailwind CSS"],
    bullets: [
      "Full-stack e-commerce app with product listings, detail views, and multi-step cart flow.",
      "Built 8+ REST API endpoints with under 200ms average response time.",
      "Collaborated with designers and backend developers for a scalable UI.",
    ],
    demo: "https://velarro-estate-web.vercel.app/",
  },
  {
    title: "Edulinks AI Assitant",
    category: "Full Stack",
    tags: ["React.js","Tailwind CSS", "Express.js"],
    bullets: [
      "Contributed to the front-end development of an AI-powered educational assistant using React.js, React Router, and Tailwind CSS",
      "Built 10+ reusable components to make responsive and user-friendly interface to enhance overall user experience",
      "Integrated frontend components with backend APIs for real-time data handling"
    ],
    demo: "https://edulinks-frontend-code.vercel.app/signup"
  },
   {
    title: "RAG PDF Chat Application",
    category: "AI-GenAI",
    tags: ["Python", "FastAPI", "LangChain", "ChromaDB", "React"],
    bullets: [
      "Built a RAG pipeline using LangChain for document chunking, embedding generation, and semantic retrieval, processing PDFs upto 100+ pages with 90% retrieval accuracy",
      "Integrated ChromaDB for efficient vector storage and semantic search, reducing average query response time by 65% comparedto keyword-based search",
      "Integrated frontend components with backend APIs for real-time data handling"
    ],
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function sectionId(label: string) {
  return label.toLowerCase();
}

function MotionSection({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial={reduceMotion ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 max-w-3xl">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-soft)] px-3 py-1 text-sm font-medium text-[color:var(--accent)]">
          <Sparkles size={15} />
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-[color:var(--text)] sm:text-4xl">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const links = (
    <>
      {navItems.map((item) => (
        <a
          key={item}
          href={`#${sectionId(item)}`}
          onClick={() => setOpen(false)}
          className="text-sm font-medium text-[color:var(--muted)] transition hover:text-[color:var(--accent)]"
        >
          {item}
        </a>
      ))}
    </>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled
          ? "border-b border-[color:var(--border)] bg-[color:var(--nav)] shadow-lg shadow-black/10 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2 text-sm font-semibold text-[color:var(--text)]">
          <span className="grid size-9 place-items-center rounded-lg bg-[color:var(--accent)] text-sm font-black text-slate-950">
            AJ
          </span>
          Ashu Jaiswal
        </a>

        <div className="hidden items-center gap-6 md:flex">{links}</div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle color theme"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            className="grid size-10 place-items-center rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text)] transition hover:border-[color:var(--accent)]"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setOpen(true)}
            className="grid size-10 place-items-center rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text)] md:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={{ x: open ? 0 : "100%" }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="fixed right-0 top-0 z-50 h-dvh w-80 border-l border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-2xl md:hidden"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-semibold text-[color:var(--text)]">Menu</span>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="grid size-10 place-items-center rounded-lg border border-[color:var(--border)] text-[color:var(--text)]"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex flex-col gap-5">{links}</div>
      </motion.div>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState(roleTitles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const currentRole = roleTitles[roleIndex];
    const isFullyTyped = typedRole === currentRole;
    const isFullyDeleted = typedRole.length === 0;
    const delay = isFullyTyped && !isDeleting ? 1200 : isDeleting ? 45 : 80;

    const timer = window.setTimeout(() => {
      if (isFullyTyped && !isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (isFullyDeleted && isDeleting) {
        setIsDeleting(false);
        setRoleIndex((current) => (current + 1) % roleTitles.length);
        return;
      }

      setTypedRole((current) =>
        isDeleting
          ? current.slice(0, -1)
          : currentRole.slice(0, current.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isDeleting, reduceMotion, roleIndex, typedRole]);

  return (
    <section id="home" className="relative isolate flex min-h-screen items-center overflow-hidden px-5 pt-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,0.18),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.12),transparent_24%),linear-gradient(135deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:auto,auto,32px_32px]" />
      <motion.div
        aria-hidden
        animate={{ y: [0, -18, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-8 top-28 -z-10 h-48 w-48 rounded-full bg-[color:var(--accent)] opacity-10 blur-3xl"
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-soft)] px-3 py-1 text-sm font-medium text-[color:var(--accent)]">
            <MapPin size={15} />
            Delhi, India
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-[color:var(--text)] sm:text-6xl lg:text-7xl">
            Ashu Jaiswal
          </h1>
          <div className="mt-5 flex min-h-10 flex-wrap items-center text-2xl font-semibold text-[color:var(--text)] sm:text-3xl">
            <span className="text-[color:var(--muted)]">I build as a&nbsp;</span>
            <span className="text-[color:var(--accent)]" aria-live="polite">
              {typedRole}
            </span>
            <span className="ml-1 inline-block h-8 w-0.5 animate-pulse rounded-full bg-[color:var(--accent)] sm:h-9" aria-hidden="true" />
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[color:var(--muted)] sm:text-lg">
            Full Stack Developer with hands-on experience building and shipping web applications using
            React, Next.js, Node.js, Express.js, and FastAPI. Also focused on GenAI engineering -
            delivering AI-powered features using LLMs, RAG pipelines, LangChain, and vector databases,
            with a track record of reducing duplicate code by 40% and accelerating feature delivery by
            30%.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[color:var(--accent)] px-5 font-semibold text-[color:var(--text)] transition hover:-translate-y-0.5 hover:bg-[color:var(--accent-strong)]">
              View Projects
              <ArrowUpRight size={18} />
            </a>
            <a href="/resume.pdf" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-5 font-semibold text-[color:var(--text)] transition hover:-translate-y-0.5 hover:border-[color:var(--accent)]">
              Download Resume
              <Download size={18} />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-[color:var(--muted)]">
            <SocialLink href="https://github.com/Ashujaiswal1025" icon={GitBranch} label="GitHub" />
            <SocialLink href="https://www.linkedin.com/in/ashu-jaiswal-727b32231" icon={Link} label="LinkedIn" />
            <SocialLink href="mailto:jaiswalashu251001@gmail.com" icon={Mail} label="Email" />
            <SocialLink href="tel:+917897209689" icon={Phone} label="7897209689" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="relative"
        >
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-2xl shadow-black/20">
            <div className="mb-5 flex items-center gap-2">
              <span className="size-3 rounded-full bg-rose-400" />
              <span className="size-3 rounded-full bg-amber-300" />
              <span className="size-3 rounded-full bg-emerald-400" />
            </div>
            <div className="space-y-4 font-mono text-sm">
              <CodeLine muted text="const profile = {" />
              <CodeLine text='  name: "Ashu Jaiswal",' />
              <CodeLine text='  stack: ["Next.js", "Node.js", "FastAPI"],' />
              <CodeLine accent text='  ai: ["RAG", "LangChain", "ChromaDB"],' />
              <CodeLine text='  focus: "ship useful AI products"' />
              <CodeLine muted text="};" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CodeLine({ text, accent, muted }: { text: string; accent?: boolean; muted?: boolean }) {
  return (
    <p className={accent ? "text-[color:var(--accent)]" : muted ? "text-[color:var(--muted)]" : "text-[color:var(--text)]"}>
      {text}
    </p>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="inline-flex items-center gap-2 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface-soft)] px-3 py-2 text-sm transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
    >
      <Icon size={16} />
      {label}
    </a>
  );
}

function About() {
  return (
    <MotionSection id="about" eyebrow="About" title="Two practical strengths in one early-career profile.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
          <p className="leading-8 text-[color:var(--muted)]">
            I build web apps from the frontend through the API layer, with an engineering style shaped by
            reusable UI, clean integrations, and measurable delivery improvements. Alongside that, I work
            on applied AI systems where LLMs are connected to real product workflows through RAG,
            LangChain, vector search, and agentic tooling.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Strength icon={Code2} title="Full Stack Engineering" text="React, Next.js, Node.js, Express.js, FastAPI, REST APIs, and MongoDB." />
          <Strength icon={Bot} title="AI / GenAI Engineering" text="LLMs, RAG pipelines, LangChain, ChromaDB, prompt engineering, and tool-calling agents." featured />
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([value, suffix, label]) => (
          <Stat key={label} value={Number(value)} suffix={suffix} label={label} />
        ))}
      </div>
    </MotionSection>
  );
}

function Strength({
  icon: Icon,
  title,
  text,
  featured,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  featured?: boolean;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={`rounded-2xl border p-6 ${
        featured
          ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)] shadow-lg shadow-emerald-500/10"
          : "border-[color:var(--border)] bg-[color:var(--surface)]"
      }`}
    >
      <Icon className="mb-4 text-[color:var(--accent)]" size={28} />
      <h3 className="text-lg font-semibold text-[color:var(--text)]">{title}</h3>
      <p className="mt-3 leading-7 text-[color:var(--muted)]">{text}</p>
    </motion.div>
  );
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (reduceMotion) return;
    let frame = 0;
    const total = 34;
    const timer = window.setInterval(() => {
      frame += 1;
      setCount(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(timer);
    }, 18);
    return () => window.clearInterval(timer);
  }, [reduceMotion, value]);

  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
      <p className="text-3xl font-semibold text-[color:var(--accent)]">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{label}</p>
    </div>
  );
}

function Skills() {
  return (
    <MotionSection id="skills" eyebrow="Skills" title="Built for web products and AI-powered workflows.">
      <motion.div
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {skills.map(({ title, icon: Icon, items, featured }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className={`rounded-2xl border p-6 ${
              featured
                ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)] shadow-xl shadow-emerald-500/10"
                : "border-[color:var(--border)] bg-[color:var(--surface)]"
            }`}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-lg bg-[color:var(--surface-soft)] text-[color:var(--accent)]">
                <Icon size={22} />
              </span>
              <h3 className="text-lg font-semibold text-[color:var(--text)]">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface-soft)] px-3 py-1.5 text-sm text-[color:var(--muted)]">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </MotionSection>
  );
}

function Experience() {
  return (
    <MotionSection id="experience" eyebrow="Experience" title="Internship work with full-stack and AI proof points.">
      <div className="relative border-l border-[color:var(--border)] pl-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.42 }}
          className="relative rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6"
        >
          <span className="absolute -left-[35px] top-7 grid size-4 place-items-center rounded-full bg-[color:var(--accent)] ring-8 ring-[color:var(--bg)]" />
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-[color:var(--text)]">Frontend Engineer Intern - Metasys Consulting</h3>
              <p className="mt-1 text-[color:var(--muted)]">Remote</p>
            </div>
            <span className="rounded-lg border border-[color:var(--border)] px-3 py-1 text-sm text-[color:var(--muted)]">
              Feb 2026 - May 2026
            </span>
          </div>
          <ul className="mt-6 space-y-4 text-[color:var(--muted)]">
            <TimelineBullet text="Built 25+ reusable React and Next.js components across 3+ product features, reducing duplicate UI code by 40% and cutting feature delivery time by 30%." />
            <TimelineBullet text="Implemented JWT-based authentication and 10+ REST API endpoints for product/user management." />
            <TimelineBullet
              featured
              text="Contributed to RAG-based AI features using LangChain, LLMs, and vector databases - reducing document retrieval time by 70% and improving query accuracy by 35%."
            />
          </ul>
        </motion.div>
      </div>
    </MotionSection>
  );
}

function TimelineBullet({ text, featured }: { text: string; featured?: boolean }) {
  return (
    <li className={`flex gap-3 rounded-xl p-3 ${featured ? "bg-[color:var(--accent-soft)] text-[color:var(--text)]" : ""}`}>
      <CheckCircle2 className="mt-1 shrink-0 text-[color:var(--accent)]" size={18} />
      <span className="leading-7">{text}</span>
    </li>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <MotionSection id="projects" eyebrow="Projects" title="Applied AI first, full-stack fundamentals close behind.">
      <div className="mb-7 flex flex-wrap gap-2">
        {["All", "Full Stack", "AI-GenAI"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
              filter === item
                ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-slate-950"
                : "border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--muted)] hover:border-[color:var(--accent)]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <motion.div
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        initial="hidden"
        animate="show"
        className="grid gap-5 lg:grid-cols-2"
      >
        {filtered.map((project) => (
          <motion.article
            key={project.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            className="flex min-h-full flex-col rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 shadow-lg shadow-black/10"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="rounded-lg bg-[color:var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[color:var(--accent)]">
                  {project.category}
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-[color:var(--text)]">{project.title}</h3>
              </div>
              <a href={project.demo} className="grid size-10 shrink-0 place-items-center rounded-lg border border-[color:var(--border)] text-[color:var(--text)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]" aria-label={`${project.title} live demo`}>
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="mb-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-lg border border-[color:var(--border)] px-2.5 py-1 text-xs text-[color:var(--muted)]">
                  {tag}
                </span>
              ))}
            </div>
            <ul className="space-y-3 text-sm leading-7 text-[color:var(--muted)]">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-3 size-1.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                  {bullet}
                </li>
              ))}
            </ul>
            <a href={project.demo} className="mt-6 inline-flex items-center gap-2 font-semibold text-[color:var(--accent)]">
              Live Demo
              <ArrowUpRight size={17} />
            </a>
          </motion.article>
        ))}
      </motion.div>
    </MotionSection>
  );
}

function Education() {
  return (
    <MotionSection id="education" eyebrow="Education" title="Academic foundation in information technology.">
      <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
        <div className="flex items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
            <GraduationCap size={26} />
          </span>
          <div>
            <h3 className="text-xl font-semibold text-[color:var(--text)]">Bachelor of Technology in Information Technology</h3>
            <p className="mt-2 text-[color:var(--muted)]">United Institute of Technology, Prayagraj</p>
            <p className="mt-1 text-sm text-[color:var(--muted)]">2021 - 2025</p>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <MotionSection id="contact" eyebrow="Contact" title="Open to full-stack, AI, and GenAI engineering roles.">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
          <h3 className="text-xl font-semibold text-[color:var(--text)]">Reach out directly</h3>
          <div className="mt-6 space-y-3">
            <ContactLink href="mailto:jaiswalashu251001@gmail.com" icon={Mail} label="jaiswalashu251001@gmail.com" />
            <ContactLink href="tel:+917897209689" icon={Phone} label="7897209689" />
            <ContactLink href="https://www.linkedin.com/in/ashu-jaiswal-727b32231" icon={Link} label="LinkedIn" />
            <ContactLink href="https://github.com/Ashujaiswal1025" icon={GitBranch} label="GitHub" />
          </div>
        </div>
        <form onSubmit={submit} className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" />
            <Field label="Email" name="email" type="email" />
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-medium text-[color:var(--text)]">Message</span>
            <textarea
              name="message"
              rows={5}
              className="w-full resize-none rounded-lg border border-[color:var(--border)] bg-[color:var(--surface-soft)] px-4 py-3 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-emerald-400/10"
              placeholder="Tell me about the role or project..."
            />
          </label>
          <button type="submit" className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[color:var(--accent)] px-5 font-semibold text-slate-950 transition hover:bg-[color:var(--accent-strong)]">
            Send Message
            <Mail size={18} />
          </button>
          {sent && <p className="mt-4 text-sm text-[color:var(--accent)]">Message captured locally. Connect this form to an email service before production.</p>}
        </form>
      </div>
    </MotionSection>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[color:var(--text)]">{label}</span>
      <input
        name={name}
        type={type}
        className="w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--surface-soft)] px-4 py-3 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)] focus:ring-4 focus:ring-emerald-400/10"
        placeholder={label}
      />
    </label>
  );
}

function ContactLink({ href, icon: Icon, label }: { href: string; icon: LucideIcon; label: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="flex items-center gap-3 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface-soft)] px-4 py-3 text-[color:var(--muted)] transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
    >
      <Icon size={18} />
      <span className="break-all text-sm">{label}</span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] px-5 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-[color:var(--muted)] sm:flex-row">
        <p>Copyright 2026 Ashu Jaiswal. All rights reserved.</p>
        <div className="flex gap-3">
          <SocialLink href="https://github.com/Ashujaiswal1025" icon={GitBranch} label="GitHub" />
          <SocialLink href="https://www.linkedin.com/in/ashu-jaiswal-727b32231" icon={Link} label="LinkedIn" />
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[color:var(--bg)] text-[color:var(--text)]">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
