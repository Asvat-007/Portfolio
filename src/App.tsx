import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Globe2,
  Menu,
  Minus,
  Plus,
  X,
  Mouse,
  AudioLines,
  Languages,
  Utensils,
  Linkedin,
  Layers3,
  ScanFace,
  Network,
} from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import {
  ACHIEVEMENTS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  type ProjectItem,
} from "./data/portfolio";
import { ParticleField } from "./components/ParticleField";

const sections = {
  home: "Home",
  systems: "Projects",
  experience: "Experience",
  education: "Skills",
  achievements: "Achievements",
};
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const scroll = () => {
      setActive(
        Object.keys(sections)
          .reverse()
          .find(
            (id) =>
              document.getElementById(id)!.getBoundingClientRect().top <
              innerHeight * 0.36,
          ) || "home",
      );
    };
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src="/mark.svg" alt="" />
          Asvat V.S.
        </a>
        <nav className={open ? "open" : ""}>
          {Object.entries(sections).map(([id, name]) => (
            <a
              href={"#" + id}
              key={id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <a className="talk pill" href="#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight />
        </a>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
const clock = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});
function LocalTime() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span>
      <Globe2 /> Chennai, IN <i /> {clock.format(time)} IST
    </span>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
const reveal = {
  initial: { y: 22 },
  whileInView: { y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55 },
};
function Project({
  project: p,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const Icon = [Network, AudioLines, Layers3, ScanFace, Languages, Utensils][index];
  return (
    <motion.article {...reveal}>
      <button
        className="project"
        onClick={() => dialog.current?.showModal()}
        aria-label={"View " + p.title + " details"}
      >
        <span className="art">
          <svg
            viewBox="0 0 500 170"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {Array.from({ length: 44 }, (_, i) => {
              const k = i - 22;
              return (
                <path
                  key={i}
                  d={
                    [
                      "M-10 " +
                        (85 + k * 6) +
                        " Q130 " +
                        (15 - k * 6) +
                        " 250 85 T510 " +
                        (85 + k * 5),
                      "M-10 85 Q90 85 140 " +
                        (85 + k) +
                        " T250 " +
                        (85 + k * 6) +
                        " T360 " +
                        (85 + k) +
                        " T510 85",
                      "M250 " + (10 + k * 4) + " l180 75 -180 75 -180 -75 Z",
                      "M250 85 m-" +
                        (60 + i * 4) +
                        " 0 a" +
                        (60 + i * 4) +
                        " " +
                        (30 + i * 2) +
                        " 0 1 0 .1 -1",
                    ][index % 4]
                  }
                  transform={
                    index === 3
                      ? "rotate(" + k * 2 + " 250 85)"
                      : index >= 4
                        ? "rotate(25 250 85)"
                        : undefined
                  }
                />
              );
            })}
          </svg>
          <Icon />
        </span>
        <span className="projectTitle">
          {p.title}
          <ArrowUpRight />
        </span>
        <span className="impact">{p.impact}</span>
      </button>
      <Tags items={p.tags} />
      <dialog
        ref={dialog}
        aria-label={p.title}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="sheet">
          <button
            className="close"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <small>
            {p.code} / {p.subtitle}
          </small>
          <h3>{p.title}</h3>
          <p>{p.architectureSummary}</p>
          <h4>How it works</h4>
          <ul>
            {p.pipelineHighlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <Tags items={p.tags} />
          {p.githubUrl && (
            <a
              className="inline"
              href={p.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github /> View source on GitHub <ArrowUpRight />
            </a>
          )}
        </div>
      </dialog>
    </motion.article>
  );
}
function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:" + PROFILE.email;
    }
  }
  return (
    <section id="contact" className="wrap block">
      <small>05 / Contact</small>
      <h2>
        Let’s talk<span>.</span>
      </h2>
      <p>
        Open to collaborations in AI, backend engineering, and accessible
        software.
      </p>
      <div className="actions">
        <a className="pill primary" href={"mailto:" + PROFILE.email}>
          {PROFILE.email}
          <ArrowUpRight />
        </a>
        <button className="pill" onClick={copy} aria-live="polite">
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy email"}
        </button>
        <a
          className="pill"
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Linkedin /> LinkedIn <ArrowUpRight />
        </a>
      </div>
      <footer>
        © {new Date().getFullYear()} Asvat V.S.
        <a className="inline" href={PROFILE.githubUrl}>
          <Github /> GitHub
        </a>
        <a className="inline" href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </section>
  );
}
export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <section id="home">
          <div className="wrap hero">
            <div className="intro">
              <div className="status">
                <span />
                Currently at L2M Labs
              </div>
              <h1>
                Asvat V.S<span>.</span>
              </h1>
              <h2>{PROFILE.role}</h2>
              <p>
                I build full-stack applications and machine learning systems,
                from real-time anomaly detection to search tools that cite their
                sources.
              </p>
              <div className="actions">
                <a className="pill primary" href="#systems">
                  View projects <ArrowDown />
                </a>
                <a
                  className="pill"
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github /> GitHub <ArrowUpRight />
                </a>
              </div>
            </div>
            <ParticleField />
            <div className="baseline">
              <a href="#systems">
                <Mouse /> Scroll to explore
              </a>
              <LocalTime />
            </div>
          </div>
        </section>
        <section className="wrap block" id="systems">
          <small>01 / Projects</small>
          <h2>
            Selected work<span>.</span>
          </h2>
          <div className="grid">
            {PROJECTS.map((p, i) => (
              <Project project={p} index={i} key={p.id} />
            ))}
          </div>
        </section>
        <section className="wrap block" id="experience">
          <small>02 / Career</small>
          <h2>
            Experience<span>.</span>
          </h2>
          {EXPERIENCES.map((e) => (
            <motion.div {...reveal} key={e.id} className="row">
              <div>
                <h4>{e.company}</h4>
                {e.period}
                <br />
                {e.location}
              </div>
              <div>
                <h3>{e.role}</h3>
                <p>{e.summary}</p>
                <details>
                  <summary>
                    Responsibilities <Plus />
                    <Minus />
                  </summary>
                  <ul>
                    {e.deliverables.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </details>
                <Tags items={e.stack} />
              </div>
            </motion.div>
          ))}
        </section>
        <section className="wrap block" id="education">
          <small>03 / Background</small>
          <h2>
            Education &amp; skills<span>.</span>
          </h2>
          <motion.div {...reveal} className="row">
            <div>
              <h4>Chennai Institute of Technology</h4>Sep 2024 ? May 2028
              (expected)
            </div>
            <div>
              <h3>B.Tech. in Computer Science and Business Systems</h3>
              <p>Third-year student ? CGPA 7.51/10</p>
            </div>
          </motion.div>
          {Object.entries({
            Languages: ["Python", "JavaScript", "SQL", "HTML", "CSS"],
            "Backend & data": [
              "GraphQL",
              "FastAPI",
              "Node.js",
              "Express",
              "Kafka",
              "SQLAlchemy",
              "PostgreSQL",
              "SQLite",
              "MySQL",
              "Firebase",
              "Qdrant",
            ],
            Frontend: ["React", "Tailwind CSS", "Flutter", "Streamlit"],
            "ML & security": [
              "scikit-learn",
              "Isolation Forest",
              "LSTM",
              "RAG",
              "CKKS",
              "JWT",
              "RBAC",
              "TOTP",
            ],
            Tools: [
              "Git",
              "GitHub",
              "AWS",
              "Google Cloud",
              "Pytest",
              "Prometheus",
            ],
          }).map(([group, skills]) => (
            <div className="row skills" key={group}>
              <h4>{group}</h4>
              <Tags items={skills} />
            </div>
          ))}
        </section>
        <section className="wrap block" id="achievements">
          <small>04 / Highlights</small>
          <h2>
            Achievements<span>.</span>
          </h2>
          {ACHIEVEMENTS.map((a) => (
            <motion.div {...reveal} key={a.id} className="row">
              <small>{a.metric}</small>
              <div>
                <h3>{a.title}</h3>
                {a.context}
                <p>{a.detail}</p>
              </div>
            </motion.div>
          ))}
        </section>
        <Contact />
      </main>
    </MotionConfig>
  );
}

