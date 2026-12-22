import { useEffect, useState } from "react";
import "./App.css";
import { profile, navItems, facts, projects, skillGroups, education } from "./data";
import { useTheme, useReveal, useActiveSection } from "./hooks";

const sectionIds = navItems.map((item) => item.id);
const stackItems = skillGroups.flatMap((group) => group.skills);

function Navbar({ dark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const closeMenu = () => setMenuOpen(false);

  // Close the mobile menu with Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="navbar">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Nia, back to top">
        nia<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="nav-links"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav id="nav-links" className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={closeMenu}
            aria-current={active === item.id ? "true" : undefined}
            className={active === item.id ? "active" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-label="Dark mode"
        aria-pressed={dark}
        title="Toggle theme"
      >
        <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot" aria-hidden="true"></span>
          {profile.status} 
        </div>

        <h1>
          <span className="line">Building with</span>
          <span className="line accent-line">logic and a little</span>
          <span className="line">
            imagination<span className="blue-dot">.</span>
          </span>
        </h1>

        <p className="hero-description">{profile.intro}</p>

        <div className="hero-actions">
          <a href="#projects" className="button button-dark">
            See my projects <span aria-hidden="true">↗</span>
          </a>
          {profile.resume ? (
            <a href={profile.resume} className="text-link" download>
              Download resume <span aria-hidden="true">↓</span>
            </a>
          ) : (
            <a href="#contact" className="text-link">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <div className="hero-meta">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="hero-art">
        <div className="art-note note-top" aria-hidden="true"> ✳</div>
        <div className="art-circle">
          <img
            className="hero-photo"
            src="/photo.jpg"
            alt={`Portrait of ${profile.name}`}
            width="330"
            height="330"
          />
          <span className="orbit orbit-one" aria-hidden="true"></span>
          <span className="orbit orbit-two" aria-hidden="true"></span>
          <span className="orbit-track" aria-hidden="true">
            <span className="orbit-dot"></span>
          </span>
        </div>
        <div className="art-note note-bottom" aria-hidden="true">
          <span>✳</span>
        </div>
        <div className="art-sticker" aria-hidden="true">✳</div>
      </div>

      <a href="#about" className="scroll-indicator">
        Scroll <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...stackItems, ...stackItems].map((item, i) => (
          <span key={i}>
            {item}
            <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ index, caption }) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <span className="section-caption">{caption}</span>
    </div>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <SectionHeading index="About" caption="A little introduction" />

      <div className="about-grid reveal">
        <h2>
          Curious about how things <span>work.</span>
        </h2>

        <div className="about-copy">
          <p>
            I'm pursuing a B.Tech in Computer Science and Engineering at SRM
            Institute of Science and Technology.
          </p>
          <p>
            I like turning ideas into working projects: Java applications
            backed by real databases, data dashboards, and now React
            interfaces. I'm especially interested in where design and
            engineering meet.
          </p>
          <a href="#contact" className="underlined-link">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <dl className="facts reveal">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="education reveal" aria-label="Education and certifications">
        {education.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span>{item.place}</span>
            <span>{item.period}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills section" id="skills">
      <SectionHeading index="Toolkit" caption="Things I work with" />

      <div className="skills-intro reveal">
        <h2>
          My <span>toolkit.</span>
        </h2>
        <p>The languages, tools, and technologies I use to build my projects.</p>
      </div>

      <div className="skill-groups reveal">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.heading}>
            <h3>{group.heading}</h3>
            <ul className="skill-list">
              {group.skills.map((skill) => (
                <li className="skill-pill" key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const { number, type, title, description, learned, tags, symbol, href, hrefLabel } = project;

  return (
    <article className={href ? "project-card has-link reveal" : "project-card reveal"}>
      <div className="project-number">{number}</div>
      <div className="project-symbol" aria-hidden="true">{symbol}</div>

      <div className="project-details">
        <span className="project-type">{type}</span>
        <h3>
          {href ? (
            <a className="project-link" href={href} target="_blank" rel="noreferrer">
              {title}
              <span className="sr-only"> ({hrefLabel}, opens in a new tab)</span>
            </a>
          ) : (
            title
          )}
        </h3>
        <p>{description}</p>
        <p className="project-learned">
          <strong>What I learned:</strong> {learned}
        </p>
        <ul className="project-tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      {href && (
        <span className="project-arrow" aria-hidden="true">↗</span>
      )}
    </article>
  );
}

function Projects() {
  return (
    <section className="projects section" id="projects">
      <SectionHeading index="Selected work" caption="A few things I've built" />

      <div className="projects-intro reveal">
        <h2>
          Ideas into <span>something real.</span>
        </h2>
        <p>Academic projects and a job simulation. Each links to its code where available.</p>
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.number} />
        ))}
      </div>
    </section>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is still shown next to the button */
    }
  }

  return (
    <span className="copy-email">
      <button type="button" className="button button-light" onClick={copy}>
        {copied ? "Copied ✓" : "Copy my email"}
      </button>
      <span className="email-text">{profile.email}</span>
    </span>
  );
}

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    if (!FORM_ENDPOINT) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input type="text" name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" required></textarea>
      </label>
      {/* Hidden spam trap: real visitors never fill this in */}
      <input
        type="text"
        name="_gotcha"
        className="hp"
        tabIndex="-1"
        autoComplete="off"
        aria-hidden="true"
      />
      <button className="button button-light" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {status === "success" && "Thanks! Your message was sent. I'll reply soon."}
        {status === "error" && "Something went wrong. Please email me directly instead."}
      </p>
    </form>
  );
}

function Contact() {
  return (
    <section className="contact section" id="contact">
      <SectionHeading index="Say hello" caption="The next thing starts here" />

      <div className="contact-content reveal">
        <p className="contact-overline">Have an idea, a project, or an internship opening?</p>
        <h2>
          Let's make something <span>interesting.</span>
        </h2>
        <ContactForm />
        <div className="contact-actions">
          <CopyEmail />
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {profile.resume && <a href={profile.resume} download>Resume</a>}
        </div>
      </div>

      <div className="contact-footer">
        <span>Made with curiosity by Nia © {new Date().getFullYear()}</span>
        <div>
          <a href="#home">Back to top ↑</a>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [dark, setDark] = useTheme();
  useReveal();

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar dark={dark} onToggleTheme={() => setDark(!dark)} />

      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;