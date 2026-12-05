import React, { lazy, Suspense, useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Linkedin, Mail,
  MapPin, Phone, Download, Sparkles, BrainCircuit, Layers3, Globe2,
  Sun, Moon
} from "lucide-react";
import "./styles.css";
import "./tailwind.css";
import PortfolioFoldersSection from "./PortfolioFoldersSection";

const cv = "/assets/Tenzin_Tshering_CV.pdf";
const IdentityBadge3D = lazy(() => import("./IdentityBadge3D"));

const projects = [
  {
    number: "01", name: "RAG-Based AI Chatbot", category: "ARTIFICIAL INTELLIGENCE",
    period: "AUG 2026 — NOV 2026", role: "AI / Backend Developer",
    description: "A retrieval-augmented generation system for the Anti-Corruption Commission of Bhutan, helping investigators access relevant information more efficiently.",
    details: [
      "Integrated document processing, vector search and LLM-powered question answering for investigative documents.",
      "Built document storage and retrieval workflows using FastAPI, MongoDB and Qdrant."
    ],
    stack: ["Python", "MongoDB", "LLM", "RAG", "FastAPI"],
    images: [
      "/images/project-rag-chatbot-home.png",
      "/images/project-rag-chatbot-conversation.png"
    ],
    visual: "rag"
  },
  {
    number: "02", name: "Move2Fight", category: "INTERACTIVE / GAME DEVELOPMENT",
    period: "FEB 2024 — JUN 2024", role: "Game Developer",
    description: "A motion-controlled 3D wrestling game built with Godot Engine, exploring human body movement as a natural way to interact with technology.",
    details: [
      "Integrated computer vision and deep learning techniques to translate physical movement into in-game actions.",
      "Designed core gameplay mechanics around motion-based, hands-free control."
    ],
    stack: ["Godot", "Game Development", "Deep Learning", "Computer Vision"],
    images: [
      "/images/project-move2fight-gameplay.png",
      "/images/project-move2fight-round.png"
    ],
    visual: "move"
  },
  {
    number: "03", name: "Eye Disease Prediction", category: "MACHINE LEARNING",
    period: "FEB 2024 — JUN 2024", role: "Machine Learning Developer",
    description: "A deep learning model designed to detect eye diseases from eye images using computer vision techniques.",
    details: [
      "Trained and fine-tuned an EfficientNet-based architecture using TensorFlow.",
      "Processed and prepared image datasets to improve model accuracy and reliability."
    ],
    stack: ["Python", "TensorFlow", "EfficientNet", "Computer Vision"],
    images: ["/images/project-eye-analysis.svg"], visual: "eye"
  },
  {
    number: "04", name: "Healthcare Appointment System", category: "FULL-STACK DEVELOPMENT",
    period: "AUG 2023 — NOV 2023", role: "Full-Stack Developer",
    description: "A full-stack web application for JDWNRH, Thimphu, designed to make appointment booking more accessible and convenient.",
    details: [
      "Built the frontend in React and backend in Node.js, with MongoDB for data storage.",
      "Implemented secure user authentication using JWT and containerized the application with Docker."
    ],
    stack: ["React", "Node.js", "MongoDB", "JWT", "Docker"],
    images: [
      "/images/project-healthcare-dashboard.png",
      "/images/project-healthcare-login.png"
    ],
    visual: "health"
  }
];

const skillGroups = [
  { title: "Programming", items: ["Python", "Java", "JavaScript", "SQL"] },
  { title: "AI & Data Science", items: ["Machine Learning", "Deep Learning", "RAG", "NLP", "Computer Vision"] },
  { title: "Web Development", items: ["React.js", "Figma", "PostgreSQL", "RESTful APIs", "MongoDB"] },
  { title: "DevOps & Tools", items: ["Git", "GitLab", "Docker", "Kubernetes"] }
];

const education = [
  { date: "2023 — 2027", title: "B.Sc. Computer Science", place: "Gyalpozhing College of Information Technology · Royal University of Bhutan", note: "Specializing in AI and Data Science. Modules include User Interaction Design, Agile Software Engineering Practice, Data Analytics and Visualisation, DevSecOps for Development and Big Data Analytics." },
  { date: "2021 — 2022", title: "Bhutan Baccalaureate Diploma · Class 12", place: "The Royal Academy, conferred by Druk Gyalpo's Institute, Paro", note: "Mathematics, Physics, Chemistry, English, Dzongkha and Agriculture." },
  { date: "2019 — 2020", title: "Class 10", place: "The Royal Academy", note: "Mathematics, Biology, Physics, Chemistry, English, Dzongkha and IT." }
];

const certifications = [
  ["2026", "Essentials of Prompt Engineering", "AWS · Coursera"],
  ["2025", "AWS Academy Graduate — Cloud Foundations", "Amazon Web Services Training and Certification"],
  ["2025", "Introduction to Cybersecurity", "Cisco"]
];

const awards = [
  ["2019", "Winner — Paro U-18 Boys Youth League", "Bhutan Football Federation"],
  ["2019", "Completion of the Kuengao Test", "Dzongkhag Scouts Association"],
  ["2022", "Bhutan Coronation Marathon", "Bhutan Olympic Committee"],
  ["2022", "The Earth Prize — Green Hands project", "The Earth Foundation · The Royal Academy"]
];

function Reveal({ children, className = "", delay = 0, y = 28 }) {
  return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: .75, delay, ease: [.2,.7,.2,1] }}>{children}</motion.div>;
}


function Loader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min(100, Math.round(((now - start) / 1150) * 100));
      setCount(progress);
      if (progress < 100) frame = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 180);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <motion.div className="loader-screen" initial={{ y: 0 }} animate={done ? { y: "-100%" } : { y: 0 }} transition={{ duration: .85, ease: [.76,0,.24,1] }}>
    <div className="loader-top"><span>TT® / DIGITAL PORTFOLIO</span><span>THIMPHU · BHUTAN</span></div>
    <div className="loader-center"><div className="loader-monogram">T<span>T</span></div><div className="loader-name">TENZIN TSHERING</div><div className="loader-line"><i style={{ width: `${count}%` }}/></div></div>
    <div className="loader-bottom"><span>DESIGNING WITH INTENTION</span><span>{String(count).padStart(3,"0")}%</span></div>
  </motion.div>;
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, rx = x, ry = y, raf;
    const move = e => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
    };
    const animate = () => {
      rx += (x - rx) * .13;
      ry += (y - ry) * .13;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(animate);
    };
    const hover = e => {
      if (e.target.closest("a,button,.skill-items span")) ring.current?.classList.add("cursor-hover");
    };
    const unhover = e => {
      if (e.target.closest("a,button,.skill-items span")) ring.current?.classList.remove("cursor-hover");
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", hover);
    document.addEventListener("pointerout", unhover);
    animate();
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", hover);
      document.removeEventListener("pointerout", unhover);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <><div className="cursor-dot" ref={dot} aria-hidden="true"/><div className="cursor-ring" ref={ring} aria-hidden="true"/></>;
}

function Header({ theme, onThemeToggle }) {
  const [open, setOpen] = useState(false);
  const links = [["About","about"],["Projects","projects"],["Skills","skills"],["Journey","journey"],["Contact","contact"]];
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = event => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  return <header className="nav">
    <a href="#top" className="brandmark" onClick={() => setOpen(false)}>TT<span>®</span></a>
    {open && <button className="nav-backdrop" type="button" aria-label="Close navigation" onClick={() => setOpen(false)}/>}
    <nav id="primary-navigation" className={open ? "navlinks open" : "navlinks"} aria-label="Primary navigation">
      {links.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href={cv} download>Download CV <Download size={14}/></a>
    </nav>
    <div className="nav-controls">
      <button className="theme-btn" type="button" onClick={onThemeToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
        {theme === "dark" ? <Sun size={17} aria-hidden="true"/> : <Moon size={17} aria-hidden="true"/>}
      </button>
      <button className="menu-btn" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="primary-navigation">{open ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}</button>
    </div>
  </header>;
}

function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 170]);
  const heroRef = useRef(null);
  const [isHeroInView, setIsHeroInView] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setIsHeroInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsHeroInView(entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return <section ref={heroRef} className="hero" id="top">
    <motion.div className="hero-landscape" style={{ y: bgY }} />
    <div className="hero-shade"/>
    <div className="hero-grain"/>
    <div className="hero-topline"><span>PORTFOLIO / 2026—27</span><span>THIMPHU, BHUTAN <i className="live-dot"/></span></div>
    <div className="hero-badge-layer">
      <Suspense fallback={<div className="badge3d-loading">LOADING 3D BADGE</div>}>
        <IdentityBadge3D isHeroInView={isHeroInView} />
      </Suspense>
      <div className="portrait-caption badge-caption"><span>BASED IN BHUTAN</span><span>AVAILABLE FOR OPPORTUNITIES ↗</span></div>
    </div>
    <div className="hero-content">
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>COMPUTER SCIENCE · AI & DATA SCIENCE</motion.p>
        <motion.h1 className="hero-title" initial="hidden" animate="show" variants={{hidden:{},show:{transition:{staggerChildren:.09,delayChildren:.35}}}}><span className="title-line">{[..."Tenzin"].map((c,i)=><motion.i key={i} variants={{hidden:{y:"110%",opacity:0,rotate:8},show:{y:0,opacity:1,rotate:0}}} transition={{duration:.75,ease:[.22,1,.36,1]}}>{c}</motion.i>)}</span><span className="title-line title-second">{[..."Tshering."].map((c,i)=><motion.i key={i} variants={{hidden:{y:"110%",opacity:0,rotate:8},show:{y:0,opacity:1,rotate:0}}} transition={{duration:.75,ease:[.22,1,.36,1]}}>{c}</motion.i>)}</span></motion.h1>
        <motion.p className="hero-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .85 }}>I develop solutions that make people say,<br className="desktop-only"/> “This actually solves a problem.”</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
          <a href="#projects" className="button button-light">Explore my work <ArrowUpRight size={16}/></a>
          <a href="#contact" className="text-link">Get in touch <ArrowRight size={15}/></a>
        </motion.div>
      </div>
    </div>
    <div className="hero-bottom"><span>QUIET FOCUS. PRACTICAL IMPACT.</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={14}/></a><span>01 / 06</span></div>
  </section>;
}

function Marquee(){return <div className="marquee" aria-label="Areas of interest"><div className="marquee-track">{Array.from({length:2}).map((_,i)=><div className="marquee-set" key={i}><span>ARTIFICIAL INTELLIGENCE</span><b>✳</b><span>SOFTWARE ENGINEERING</span><b>✳</b><span>COMPUTER VISION</span><b>✳</b><span>HUMAN-CENTRED TECHNOLOGY</span><b>✳</b></div>)}</div></div>}

function About() {
  return <section className="section about-section" id="about">
    <div className="section-head"><span className="section-index">01 / ABOUT</span><span className="section-kicker">A LITTLE CONTEXT</span></div>
    <div className="about-grid">
      <Reveal><h2 className="display-heading">Curious by nature.<br/><span>Practical by design.</span></h2></Reveal>
      <Reveal delay={.12}><div className="about-copy"><p className="large-copy">I'm a final-year B.Sc. Computer Science student specializing in AI & Data Science at Gyalpozhing College of Information Technology.</p><p>My work spans artificial intelligence, machine learning, computer vision and full-stack development. Through academic and collaborative projects, I've explored how thoughtful engineering can turn complex ideas into useful, human-centred systems.</p><p>I’m interested in the space where intelligent technology meets real-world needs — and in building things that are useful beyond the screen.</p><a className="inline-link" href={cv} download>View my CV <ArrowUpRight size={15}/></a></div></Reveal>
    </div>
    <div className="stat-row">
      {[["04","SELECTED PROJECTS"],["2027","EXPECTED GRADUATION"],["AI + DEV","AREAS OF FOCUS"]].map(([n,l],i)=><Reveal delay={i*.1} key={l}><div className="stat"><strong>{n}</strong><span>{l}</span></div></Reveal>)}
    </div>
  </section>;
}

function Projects() {
  return <section className="section projects-section" id="projects">
    <div className="section-head"><span className="section-index">02 / SELECTED WORK</span><span className="section-kicker">IDEAS INTO APPLICATION</span></div>
    <Reveal><div className="projects-intro"><h2 className="display-heading">Work that<br/><span>means something.</span></h2><p>A selection of projects across AI, interactive systems and full-stack development. Each one started with a problem worth exploring.</p></div></Reveal>
    <div className="project-list">{projects.map((p,i)=><Reveal key={p.number} delay={i*.04}><article className="project-card">
      <div className={`project-visual ${p.visual}`}>
        <div className={`project-image-stack ${p.images.length > 1 ? "has-secondary" : ""}`}>
          {p.images.map((image, imageIndex) => (
            <img
              key={image}
              className={imageIndex === 0 ? "project-image-main" : "project-image-secondary"}
              src={image}
              alt={`${p.name} project preview ${imageIndex + 1}`}
              loading="lazy"
              onError={event => { event.currentTarget.style.display = "none"; }}
            />
          ))}
        </div>
        <div className="visual-fallback"><span className="visual-index">{p.number}</span><div className="visual-symbol">{p.visual === "rag" ? <BrainCircuit/> : p.visual === "move" ? <Layers3/> : p.visual === "eye" ? <Sparkles/> : <Globe2/>}</div><span className="visual-label">PREVIEW · {p.images[0].split("/").pop()}</span></div>
        <span className="visual-corner">TT / PROJECT {p.number}</span><span className="visual-hover">PROJECT OVERVIEW · DETAILS BELOW</span>
      </div>
      <div className="project-info">
        <div className="project-meta"><span>{p.category}</span><span>{p.period}</span></div>
        <div className="project-title-row"><h3>{p.name}</h3><span className="project-number">{p.number}</span></div>
        <p className="project-role">{p.role}</p><p className="project-desc">{p.description}</p>
        <ul className="project-details">{p.details.map(d=><li key={d}>{d}</li>)}</ul>
        <div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>
      </div>
    </article></Reveal>)}</div>
    <p className="project-note"><span>VISUALS</span> Selected screenshots and project artwork.</p>
  </section>;
}

function Skills() {
  const soft = ["Initiative","Adaptability","Communication","Problem Solving","Time Management","Teamwork"];
  return <section className="section skills-section" id="skills">
    <div className="section-head"><span className="section-index">03 / CAPABILITIES</span><span className="section-kicker">TOOLS OF THE TRADE</span></div>
    <Reveal><div className="skills-title"><h2 className="display-heading">A versatile<br/><span>technical toolkit.</span></h2><p>Skills developed through coursework, experimentation and hands-on project work.</p></div></Reveal>
    <div className="skill-grid">{skillGroups.map((g,i)=><Reveal key={g.title} delay={i*.08}><div className="skill-group"><span className="skill-count">0{i+1}</span><h3>{g.title}</h3><div className="skill-items">{g.items.map((s,j)=><motion.span key={s} whileHover={{ y:-4, backgroundColor:"#e0e0e0", color:"#080808" }} transition={{ duration:.2 }}>{s}</motion.span>)}</div></div></Reveal>)}</div>
    <Reveal><div className="soft-skills"><span className="mini-label">HOW I WORK</span><div>{soft.map(s=><span key={s}>{s}</span>)}</div></div></Reveal>
  </section>;
}

function Journey() {
  return <section className="section journey-section" id="journey">
    <div className="section-head"><span className="section-index">04 / THE JOURNEY</span><span className="section-kicker">LEARNING IN MOTION</span></div>
    <div className="journey-grid">
      <Reveal><div><h2 className="display-heading">Built on<br/><span>curiosity.</span></h2><p className="journey-intro">A learning journey shaped by technology, collaboration and experiences beyond the classroom.</p></div></Reveal>
      <div className="timeline">{education.map((e,i)=><Reveal key={e.title} delay={i*.1}><div className="timeline-item"><span className="timeline-date">{e.date}</span><div className="timeline-content"><span className="timeline-dot"/><h3>{e.title}</h3><p className="timeline-place">{e.place}</p><p>{e.note}</p></div></div></Reveal>)}</div>
    </div>
    <div className="credentials-grid">
      <Reveal><div className="credential-block"><span className="mini-label">CERTIFICATIONS</span>{certifications.map(c=><div className="credential" key={c[1]}><span>{c[0]}</span><div><strong>{c[1]}</strong><small>{c[2]}</small></div></div>)}</div></Reveal>
      <Reveal delay={.12}><div className="credential-block"><span className="mini-label">AWARDS & HONORS</span>{awards.map(a=><div className="credential" key={a[1]}><span>{a[0]}</span><div><strong>{a[1]}</strong><small>{a[2]}</small></div></div>)}</div></Reveal>
    </div>
    <Reveal><div className="languages"><span className="mini-label">LANGUAGES</span>{[["Dzongkha","Native"],["English","Advanced"],["Hindi","Intermediate"],["Nepali","Intermediate"]].map(([l,v])=><div key={l}><span>{l}</span><small>{v}</small></div>)}</div></Reveal>
  </section>;
}

function Contact() {
  return <section className="contact-section" id="contact">
    <div className="contact-orbit orbit-one"/><div className="contact-orbit orbit-two"/>
    <div className="section-head"><span className="section-index">05 / CONTACT</span><span className="section-kicker">LET'S MAKE SOMETHING USEFUL</span></div>
    <Reveal><div className="contact-main"><span className="mini-label">OPEN TO INTERNSHIPS & FULL-TIME OPPORTUNITIES</span><h2>Have a problem<br/>worth <em>solving?</em></h2><a className="contact-button" href="mailto:tenzintshering1907@gmail.com">Let's talk <ArrowUpRight/></a></div></Reveal>
    <div className="contact-bottom">
      <div className="contact-details">
        <a href="mailto:tenzintshering1907@gmail.com"><Mail/>tenzintshering1907@gmail.com</a>
        <a href="tel:+97517917656"><Phone/>+975 17917656</a>
        <span><MapPin/>Thimphu, Bhutan</span>
      </div>
      <div className="social-links"><a href="https://www.linkedin.com/in/tenzintshering/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a href={cv} download><Download/> Download CV <ArrowUpRight/></a></div>
    </div>
    <footer><a href="#top" className="footer-mark">TT<span>®</span></a><span>QUIET FOCUS. PRACTICAL IMPACT.</span><span>© TENZIN TSHERING · 2026</span></footer>
  </section>;
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: .001 });
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#080a0f" : "#f1f1ef");
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The selected theme remains available for this visit when storage is disabled.
    }
  }, [theme]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><Loader/><Cursor/><motion.div className="scroll-progress" style={{ scaleX }}/><Header theme={theme} onThemeToggle={() => setTheme(current => current === "dark" ? "light" : "dark")}/><main id="main-content"><Hero/><PortfolioFoldersSection/><Marquee/><About/><Projects/><Skills/><Journey/><Contact/></main><a className="back-top" href="#top" aria-label="Back to top"><ArrowUpRight/></a></>;
}

createRoot(document.getElementById("root")).render(<App/>);
