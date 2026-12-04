import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Radio,
  Sparkles,
  X,
} from "lucide-react";

import neural1 from "@/assets/neural-core-1.webp";
import neural2 from "@/assets/neural-core-2.webp";
import dsa1 from "@/assets/dsa-visualizer-1.webp";
import dsa2 from "@/assets/dsa-visualizer-2.webp";
import projectResume from "@/assets/project-resume.jpg";
import projectSyncup from "@/assets/project-syncup.png";
import projectNlp from "@/assets/project-nlp.jpg";

/**
 * Hero photo. When you have one, add it as src/assets/me.png (ideally a
 * transparent PNG cut-out, ~1000px tall), then replace `undefined` with:
 *   import me from "@/assets/me.png";  ...  const PHOTO = me;
 * Until then the hero shows a code card in the same spot.
 */
const PHOTO: string | undefined = undefined;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Srivarun Manthena — Full-Stack & AI Developer" },
      {
        name: "description",
        content:
          "Final-year CS student building full-stack and AI-powered web apps with React, TypeScript, Node.js, FastAPI, LLMs and RAG.",
      },
      { property: "og:title", content: "Srivarun Manthena — Full-Stack & AI Developer" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

/* ---------------------------------- Data --------------------------------- */

const LINKS = {
  email: "manthenasrivarun@gmail.com",
  github: "https://github.com/Srivarun-04",
  linkedin: "https://www.linkedin.com/in/manthena-srivarun/",
  leetcode: "https://leetcode.com/u/MSVarun/",
  resume: "/resume.pdf",
};

const STATS = [
  { value: "100", suffix: "+", label: "LeetCode Problems" },
  { value: "5", suffix: "+", label: "Projects Built" },
  { value: "8.6", suffix: "", label: "B.Tech CGPA" },
];

const devicon = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

const EXPERTISE = [
  { name: "Python", icon: devicon("python", "plain") },
  { name: "React", icon: devicon("react") },
  { name: "TypeScript", icon: devicon("typescript", "plain") },
  { name: "FastAPI", icon: devicon("fastapi", "plain") },
  { name: "Node.js", icon: devicon("nodejs", "plain") },
];

type Project = {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  images: string[];
  tech: string[];
  highlights: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    id: "01",
    name: "Neural Core",
    subtitle: "NuraVault · AI knowledge vault & assistant",
    summary:
      "A full-stack AI workspace that answers questions from your own documents, runs precise calculations through tools, and remembers conversations across sessions.",
    images: [neural1, neural2],
    tech: ["React", "TypeScript", "FastAPI", "LangChain", "FAISS", "Hugging Face", "SQLite"],
    highlights: [
      "RAG pipeline: documents are chunked, embedded with all-MiniLM-L6-v2 (384-dim) and retrieved from a persisted FAISS index",
      "Tool-calling agent decides whether to answer directly, search the vault, or run an AST-based safe calculator",
      "Multi-session memory in SQLite: chats, citations and tool runs survive restarts",
      "Real-time token streaming to a React + TypeScript UI with PDF, DOCX, TXT and Markdown upload",
    ],
    github: "https://github.com/Srivarun-04/neural-core",
    demo: "https://neural-core-ten.vercel.app",
    featured: true,
  },
  {
    id: "02",
    name: "DSA Visualizer",
    subtitle: "Step-by-step Python execution tracer",
    summary:
      "Write or paste any Python algorithm and watch it run line by line: arrays render as memory cells, pointers move under them, and every variable updates live.",
    images: [dsa1, dsa2],
    tech: ["Next.js", "TypeScript", "Python", "FastAPI", "Monaco Editor"],
    highlights: [
      "Python backend traces real code with sys.settrace, capturing every line, variable and stdout",
      "User-defined pointer variables (low, high, mid, i, j…) drawn under the matching array cells",
      "Play / pause / step controls, a timeline slider, keyboard shortcuts and 0.5x–2x speed",
      "Built-in Two Sum, Binary Search and Two-Pointer examples plus a free-form “Your Code” editor",
    ],
    github: "https://github.com/Srivarun-04/dsa-visualizer",
    featured: true,
  },
  {
    id: "03",
    name: "ResumeIQ",
    subtitle: "AI resume & career analyzer",
    summary:
      "Upload a resume and get an ATS-compatibility score, specific improvement feedback, and role recommendations matched against a target job description.",
    images: [projectResume],
    tech: ["React", "TypeScript", "Tailwind CSS", "React Router", "Vite", "Puter AI"],
    highlights: [
      "ATS evaluation with concrete, line-level improvement feedback",
      "Job-description matching that surfaces missing skills and suitable roles",
      "LLM analysis via Puter AI, multi-page UI with in-app PDF preview",
    ],
    github: "https://github.com/Srivarun-04/ai_career_analyzer",
    demo: "https://ai-resume-optimizer-o7tn.vercel.app/",
  },
  {
    id: "04",
    name: "SyncUp",
    subtitle: "Real-time chat application",
    summary:
      "A full-stack chat platform with instant two-way messaging, live online presence, image sharing and secure accounts.",
    images: [projectSyncup],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT", "Tailwind CSS"],
    highlights: [
      "Bidirectional messaging and online-user presence over Socket.IO",
      "JWT authentication with REST APIs on Node.js / Express and MongoDB",
      "Cloudinary image sharing in a responsive React interface",
    ],
    github: "https://github.com/Srivarun-04/syncup-chat-app",
  },
  {
    id: "05",
    name: "Next Word Predictor",
    subtitle: "NLP language model",
    summary:
      "A lightweight autocomplete engine built on classical NLP: bigram and trigram models trained on preprocessed text.",
    images: [projectNlp],
    tech: ["Python", "NLTK", "N-gram", "Flask"],
    highlights: [
      "Bigram / trigram language models trained with NLTK",
      "Serialized model served from a Python backend for real-time suggestions",
    ],
    github: "https://github.com/Srivarun-04/predictive-text-nlp-engine",
  },
];

const SERVICES = [
  {
    icon: Layers,
    title: "Full-Stack Web Apps",
    text: "Responsive React / Next.js front ends in TypeScript, backed by Node.js, Express or FastAPI REST APIs.",
    tags: ["React", "Next.js", "Node.js", "FastAPI"],
  },
  {
    icon: Brain,
    title: "AI & GenAI Features",
    text: "LLM-powered features with retrieval-augmented generation, embeddings, tool calling and prompt engineering.",
    tags: ["LLMs", "RAG", "LangChain", "FAISS"],
  },
  {
    icon: Radio,
    title: "Real-Time Systems",
    text: "Live, event-driven apps with Socket.IO, JWT-secured accounts and MongoDB / MySQL data layers.",
    tags: ["Socket.IO", "JWT", "MongoDB", "MySQL"],
  },
  {
    icon: Code2,
    title: "Problem Solving",
    text: "Strong DSA fundamentals with 100+ LeetCode problems solved, and a visualizer I built to teach them.",
    tags: ["DSA", "Python", "Java", "C"],
  },
];

const SKILLS = [
  { group: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "C"] },
  { group: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs", "Socket.IO", "JWT Auth"] },
  {
    group: "AI / ML / GenAI",
    items: ["LLMs", "RAG", "LangChain", "Prompt Engineering", "NLP", "NLTK", "Hugging Face", "Scikit-learn"],
  },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Postman", "Jupyter", "Vite", "Vercel"] },
];

const MARQUEE = [
  { name: "Python", icon: devicon("python") },
  { name: "Java", icon: devicon("java") },
  { name: "JavaScript", icon: devicon("javascript") },
  { name: "TypeScript", icon: devicon("typescript") },
  { name: "React", icon: devicon("react") },
  { name: "Next.js", icon: devicon("nextjs", "original"), invert: true },
  { name: "Node.js", icon: devicon("nodejs") },
  { name: "Express", icon: devicon("express", "original"), invert: true },
  { name: "FastAPI", icon: devicon("fastapi") },
  { name: "Tailwind", icon: devicon("tailwindcss") },
  { name: "MongoDB", icon: devicon("mongodb") },
  { name: "MySQL", icon: devicon("mysql") },
  { name: "Git", icon: devicon("git") },
  { name: "Postman", icon: devicon("postman") },
];

const EDUCATION = [
  {
    period: "2023 – 2027",
    title: "B.Tech, Computer Science & Engineering",
    place: "Sreyas Institute of Engineering & Technology, Hyderabad",
    score: "CGPA 8.6 / 10",
  },
  {
    period: "2023",
    title: "Intermediate (MPC)",
    place: "Shivani Junior College, Warangal",
    score: "95.3%",
  },
  {
    period: "2020",
    title: "SSC",
    place: "ZPHS High School, Huzurabad",
    score: "GPA 10.0 / 10",
  },
];

/* ------------------------------- Animations ------------------------------ */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-80px" } } as const;

/* --------------------------------- Page ---------------------------------- */

function Portfolio() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
      <Nav />
      <main>
        <Hero />
        <TechMarquee />
        <Services />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------------------------- Nav ---------------------------------- */

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About Me" },
  { href: "#contact", label: "Contact" },
];

function Logo() {
  return (
    <a href="#home" className="text-2xl font-semibold tracking-tight">
      srivarun<span className="text-brand-2">.</span>
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "#home";
      for (const { href } of NAV) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top < 140) current = href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-background/85 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 text-[13px] font-medium uppercase tracking-wider lg:flex">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative py-1 transition-colors hover:text-foreground ${
                active === l.href ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {l.label}
              {active === l.href && (
                <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-foreground" />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`hidden rounded-md px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 sm:inline-flex ${
              scrolled ? "bg-brand text-white" : "bg-brand text-white"
            }`}
          >
            Let&apos;s Talk
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="grid h-11 w-11 place-items-center rounded-md border border-border lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-0 top-[72px] bottom-0 flex flex-col items-center justify-center gap-7 bg-background/97 text-lg font-medium backdrop-blur-xl lg:hidden"
          >
            {NAV.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-brand">
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-md bg-brand px-6 py-3 text-base font-semibold text-white"
            >
              Let&apos;s Talk
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* --------------------------------- Hero ---------------------------------- */

const ROTATING = ["AI-powered apps", "full-stack products", "RAG assistants", "real-time systems"];

/** Headline with a word that flips in (blur + 3D tilt) and a progress bar timing the next swap. */
function RotatingRoles() {
  const [i, setI] = useState(0);
  const DURATION = 2600;
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROTATING.length), DURATION);
    return () => clearInterval(t);
  }, []);
  const longest = ROTATING.reduce((x, y) => (y.length > x.length ? y : x));

  return (
    <div className="text-2xl font-normal leading-tight tracking-tight sm:text-4xl">
      <span className="text-muted-foreground">I build </span>
      <span className="relative inline-grid align-bottom [perspective:600px]">
        {/* invisible copy reserves width so the line never jumps */}
        <span className="invisible col-start-1 row-start-1 font-medium">{longest}</span>
        <AnimatePresence mode="popLayout">
          <motion.span
            key={ROTATING[i]}
            initial={{ y: "70%", opacity: 0, rotateX: -80, filter: "blur(8px)" }}
            animate={{ y: "0%", opacity: 1, rotateX: 0, filter: "blur(0px)" }}
            exit={{ y: "-70%", opacity: 0, rotateX: 80, filter: "blur(8px)" }}
            transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
            className="text-brand-gradient col-start-1 row-start-1 whitespace-nowrap font-medium [transform-origin:50%_50%_-20px]"
          >
            {ROTATING[i]}
          </motion.span>
        </AnimatePresence>
        {/* timer bar under the word */}
        <span className="absolute -bottom-2 left-0 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
          <motion.span
            key={i}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: DURATION / 1000, ease: "linear" }}
            className="block h-full origin-left rounded-full bg-gradient-to-r from-brand to-brand-2"
          />
        </span>
      </span>
      <div className="mt-5 flex flex-wrap gap-2">
        {ROTATING.map((r, n) => (
          <button
            key={r}
            onClick={() => setI(n)}
            aria-label={`Show ${r}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${n === i ? "w-8 bg-brand-2" : "w-3 bg-white/15 hover:bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[72px]">
      {/* brand panel, right side on desktop */}
      <div className="absolute inset-y-0 right-0 hidden w-[31%] overflow-hidden border-l border-white/10 bg-brand-gradient lg:block">
        <div className="bg-dots absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:py-0">
        {/* Left */}
        <motion.div initial="hidden" animate="show" variants={stagger} className="relative z-10">
          <motion.p variants={fadeUp} className="mb-5 flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-brand-2 shadow-[0_0_12px_var(--brand-2)]" />
            Open to internships & full-time roles · 2027
          </motion.p>
          <motion.h1 variants={fadeUp} className="text-5xl font-normal leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            I&apos;m Srivarun
            <span className="block text-muted-foreground">Manthena</span>
          </motion.h1>

          <motion.div variants={fadeUp} className="mt-8">
            <RotatingRoles />
          </motion.div>

          <motion.p variants={fadeUp} className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Final-year CS undergraduate who builds and ships full-stack and AI-powered web apps with React, TypeScript,
            Node.js, FastAPI and Python, from real-time chat to RAG assistants.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-md border border-border bg-surface-2 px-6 py-3 text-sm font-medium transition-colors hover:border-brand hover:text-brand"
            >
              Get in touch
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={LINKS.resume}
              download="Srivarun_Manthena_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_var(--brand)] transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </motion.div>

          <motion.dl variants={fadeUp} className="mt-12 flex flex-wrap gap-x-10 gap-y-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-semibold tracking-tight">
                  {s.value}
                  <span className="text-brand-2">{s.suffix || ""}</span>
                </dd>
                <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right */}
        <div className="relative flex h-full items-center justify-center pb-10 lg:pb-0">
          <div className="absolute inset-0 -mx-5 rounded-3xl border border-white/10 bg-brand-gradient sm:-mx-8 lg:hidden" />
          <Sparkle className="absolute left-[6%] top-[22%] h-7 w-7 text-brand-2" />
          <Sparkle className="absolute bottom-[14%] right-[18%] h-5 w-5 text-white/80" />

          {PHOTO ? (
            <motion.img
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              src={PHOTO}
              alt="Srivarun Manthena"
              className="relative z-10 max-h-[78vh] w-auto self-end object-contain"
            />
          ) : (
            <CodeCard />
          )}

          {/* "My expertise" rail */}
          <div className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 sm:flex lg:-right-4 xl:-right-10">
            <span className="vertical-text mb-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/90">
              My Expertise
            </span>
            <span className="h-10 w-px bg-white/40" />
            {EXPERTISE.map((e, n) => (
              <motion.span
                key={e.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + n * 0.08 }}
                className="group relative grid h-11 w-11 place-items-center rounded-xl border border-white/25 bg-white/10 backdrop-blur-md transition-all duration-300 hover:-translate-x-1 hover:border-white/60 hover:bg-[#07080d]"
              >
                <img
                  src={e.icon}
                  alt={e.name}
                  className="h-5 w-5 transition-[filter] duration-300 [filter:brightness(0)_invert(1)] group-hover:[filter:none]"
                  loading="lazy"
                />
                <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-[#07080d] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100">
                  {e.name}
                </span>
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z" />
    </svg>
  );
}

function CodeCard() {
  const line = (n: number, children: React.ReactNode) => (
    <div className="flex gap-4">
      <span className="w-4 shrink-0 select-none text-right text-zinc-600">{n}</span>
      <span>{children}</span>
    </div>
  );
  const k = (s: string) => <span className="text-[#c792ea]">{s}</span>;
  const p = (s: string) => <span className="text-[#82aaff]">{s}</span>;
  const str = (s: string) => <span className="text-brand-2">&quot;{s}&quot;</span>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/10 bg-[#07080d] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-zinc-500">srivarun.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-zinc-300">
        {line(1, <>{k("const")} {p("srivarun")} = {"{"}</>)}
        {line(2, <>  role: {str("Full-Stack & AI Developer")},</>)}
        {line(3, <>  location: {str("Hyderabad, India")},</>)}
        {line(4, <>  stack: [{str("React")}, {str("TypeScript")},</>)}
        {line(5, <>          {str("FastAPI")}, {str("Node.js")}],</>)}
        {line(6, <>  ai: [{str("LLMs")}, {str("RAG")}, {str("LangChain")}],</>)}
        {line(7, <>  leetcode: <span className="text-[#f78c6c]">100</span>+,</>)}
        {line(8, <>  openToWork: <span className="text-[#f78c6c]">true</span>,</>)}
        {line(9, <>{"}"};</>)}
      </pre>
    </motion.div>
  );
}

/* ------------------------------ Tech marquee ----------------------------- */

function TechMarquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
      <div className="marquee flex w-max gap-12">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
            <img
              src={t.icon}
              alt=""
              className={`h-7 w-7 ${"invert" in t && t.invert ? "invert" : ""}`}
              loading="lazy"
            />
            {t.name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------- Section -------------------------------- */

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text?: string }) {
  return (
    <motion.div {...inView} variants={stagger} className="mb-14 max-w-2xl">
      <motion.p variants={fadeUp} className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
        <span className="h-px w-8 bg-brand" />
        {eyebrow}
      </motion.p>
      <motion.h2 variants={fadeUp} className="mt-4 text-4xl font-normal tracking-tight sm:text-5xl">
        {title}
      </motion.h2>
      {text && (
        <motion.p variants={fadeUp} className="mt-5 text-lg text-muted-foreground">
          {text}
        </motion.p>
      )}
    </motion.div>
  );
}

/* -------------------------------- Services ------------------------------- */

function Services() {
  return (
    <section id="services" className="py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="What I do"
          title={
            <>
              Building useful software, <span className="text-brand-2">end to end.</span>
            </>
          }
        />
        <motion.div {...inView} variants={stagger} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <motion.article
              key={s.title}
              variants={fadeUp}
              className="group relative flex flex-col rounded-2xl border border-border bg-surface p-7 transition-colors duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_20px_50px_-20px_var(--brand)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground ">
                {s.text}
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-border px-2 py-0.5 text-xs text-muted-foreground group-hover:border-brand/40 group-hover:text-foreground/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------- Projects ------------------------------- */

function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  return (
    <section id="projects" className="border-t border-border bg-surface/40 py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected work"
          title={
            <>
              Projects I&apos;ve <span className="text-brand-2">built & shipped.</span>
            </>
          }
          text="From AI assistants with retrieval and memory to real-time apps and teaching tools."
        />

        <div className="space-y-24">
          {featured.map((p, i) => (
            <FeaturedProject key={p.id} project={p} reverse={i % 2 === 1} />
          ))}
        </div>

        <h3 className="mb-8 mt-28 text-2xl font-medium">More projects</h3>
        <div className="grid gap-6 md:grid-cols-3">
          {others.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectLinks({ project, compact }: { project: Project; compact?: boolean }) {
  const base = compact ? "px-3.5 py-2 text-xs" : "px-5 py-2.5 text-sm";
  return (
    <div className="flex flex-wrap gap-3">
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-md bg-brand font-semibold text-white transition-transform hover:-translate-y-0.5 ${base}`}
        >
          Live Demo <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-md border border-border font-medium transition-colors hover:border-brand hover:text-brand ${base}`}
        >
          <Github className="h-4 w-4" /> Source
        </a>
      )}
    </div>
  );
}

function FeaturedProject({ project, reverse }: { project: Project; reverse: boolean }) {
  const [shot, setShot] = useState(0);
  return (
    <motion.article {...inView} variants={stagger} className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      {/* Gallery */}
      <motion.div variants={fadeUp} className={reverse ? "lg:order-2" : ""}>
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-[15%] top-[20%] h-[55%] rounded-full bg-brand/20 blur-[90px]" />
          <AnimatePresence mode="wait">
            <motion.img
              key={shot}
              src={project.images[shot]}
              alt={`${project.name} screenshot ${shot + 1}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="relative w-full object-contain"
              loading="lazy"
            />
          </AnimatePresence>
        </div>
        {project.images.length > 1 && (
          <div className="mt-4 flex justify-center gap-3">
            {project.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setShot(i)}
                aria-label={`Show screenshot ${i + 1}`}
                className={`w-28 rounded-lg border bg-surface p-1.5 transition-all sm:w-32 ${
                  shot === i ? "border-brand" : "border-border opacity-50 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full object-contain" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </motion.div>

      {/* Copy */}
      <motion.div variants={fadeUp}>
        <p className="font-mono text-sm text-brand">{project.id} / Featured</p>
        <h3 className="mt-3 text-4xl font-medium tracking-tight">{project.name}</h3>
        <p className="mt-1 text-muted-foreground">{project.subtitle}</p>
        <p className="mt-5 text-[17px] leading-relaxed text-foreground/85">{project.summary}</p>
        <ul className="mt-6 space-y-3">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
              <Sparkles className="mt-1 h-4 w-4 shrink-0 text-brand" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="rounded-md bg-surface-2 px-3 py-1 font-mono text-xs text-foreground/80">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-8">
          <ProjectLinks project={project} />
        </div>
      </motion.div>
    </motion.article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      {...inView}
      variants={fadeUp}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-brand/60"
    >
      <div className="overflow-hidden">
        <img
          src={project.images[0]}
          alt={`${project.name} preview`}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs text-brand">{project.id}</p>
        <h4 className="mt-2 text-xl font-medium">{project.name}</h4>
        <p className="text-sm text-muted-foreground">{project.subtitle}</p>
        <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-foreground/70">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-6">
          <ProjectLinks project={project} compact />
        </div>
      </div>
    </motion.article>
  );
}

/* --------------------------------- Skills -------------------------------- */

function Skills() {
  return (
    <section id="skills" className="py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Tech stack"
          title={
            <>
              Tools I use to <span className="text-brand-2">bring ideas to life.</span>
            </>
          }
        />
        <motion.div {...inView} variants={stagger} className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s) => (
            <motion.div key={s.group} variants={fadeUp} className="bg-background p-7">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">{s.group}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-foreground/85 transition-colors hover:border-brand hover:text-brand"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------- About -------------------------------- */

function About() {
  return (
    <section id="about" className="border-t border-border bg-surface/40 py-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <SectionHeader
            eyebrow="About me"
            title={
              <>
                Curious engineer, <span className="text-brand-2">always shipping.</span>
              </>
            }
          />
          <motion.div {...inView} variants={stagger} className="-mt-6 space-y-5 text-[17px] leading-relaxed text-muted-foreground">
            <motion.p variants={fadeUp}>
              I&apos;m a final-year Computer Science student at Sreyas Institute of Engineering & Technology in
              Hyderabad. I like taking an idea all the way: designing the interface, building the API, wiring in the
              AI, and deploying it so people can actually use it.
            </motion.p>
            <motion.p variants={fadeUp}>
              Lately I&apos;ve been deep in Generative AI (RAG pipelines, embeddings, tool-calling agents and
              memory) while keeping my fundamentals sharp with data structures and algorithms on LeetCode.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-x-8 gap-y-3 pt-2 text-sm text-foreground/85">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand" /> Hyderabad, India
              </span>
              <span className="flex items-center gap-2">
                <Award className="h-4 w-4 text-brand" /> NPTEL: Cloud Computing
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div>
          <h3 className="mb-8 flex items-center gap-3 text-xl font-medium">
            <GraduationCap className="h-6 w-6 text-brand" /> Education
          </h3>
          <ol className="relative space-y-6 border-l border-border pl-8">
            {EDUCATION.map((e) => (
              <motion.li key={e.title} {...inView} variants={fadeUp} className="relative">
                <span className="absolute -left-[37px] top-6 h-3 w-3 rounded-full border-2 border-brand bg-background" />
                <div className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-brand/60">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-brand">{e.period}</span>
                    <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">{e.score}</span>
                  </div>
                  <h4 className="mt-3 text-lg font-medium">{e.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{e.place}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Contact ------------------------------- */

function Contact() {
  const channels = [
    { icon: Mail, label: "Email", value: LINKS.email, href: `mailto:${LINKS.email}` },
    { icon: Linkedin, label: "LinkedIn", value: "manthena-srivarun", href: LINKS.linkedin },
    { icon: Github, label: "GitHub", value: "Srivarun-04", href: LINKS.github },
    { icon: Code2, label: "LeetCode", value: "MSVarun", href: LINKS.leetcode },
  ];
  return (
    <section id="contact" className="py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          {...inView}
          variants={stagger}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-brand-gradient p-8 text-white sm:p-14"
        >
          <Sparkle className="absolute right-10 top-10 h-10 w-10 text-brand-2" />
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-[0.3em]">
                Let&apos;s talk
              </motion.p>
              <motion.h2 variants={fadeUp} className="mt-4 text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
                Have a role or project in mind?
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-5 max-w-lg text-lg text-white/75">
                I&apos;m looking for internships and full-time software / AI engineering roles. My inbox is always open.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${LINKS.email}?subject=Hello%20Srivarun`}
                  className="group inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-sm font-semibold text-white"
                >
                  Say hello <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={LINKS.resume}
                  download="Srivarun_Manthena_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  <Download className="h-4 w-4" /> Resume
                </a>
              </motion.div>
            </div>
            <motion.ul variants={fadeUp} className="divide-y divide-white/15 border-y border-white/15">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-center gap-4">
                      <c.icon className="h-5 w-5" />
                      <span>
                        <span className="block text-xs uppercase tracking-wider text-white/60">{c.label}</span>
                        <span className="font-medium">{c.value}</span>
                      </span>
                    </span>
                    <ExternalLink className="h-4 w-4 opacity-40 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------- Footer -------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-muted-foreground sm:flex-row sm:px-8">
        <Logo />
        <p>© {new Date().getFullYear()} Srivarun Manthena. Built with React & Tailwind.</p>
        <div className="flex gap-4">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-brand">
            <Github className="h-5 w-5" />
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-brand">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href={`mailto:${LINKS.email}`} aria-label="Email" className="hover:text-brand">
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
