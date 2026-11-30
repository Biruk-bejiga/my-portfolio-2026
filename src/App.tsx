import { FormEvent, useEffect, useState } from "react";
import {
  nav,
  principles,
  projects,
  resumeUrl,
  skillGroups,
  socials,
  stats,
  toolbox,
} from "./data";

const EMAIL = "birukbejga8@gmail.com";

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Project inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="page">
      <a className="skip" href="#top">
        Skip to content
      </a>
      <header className="nav">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="monogram" aria-hidden="true">
            BB
          </span>
          <span>
            Biruk Bejiga
            <small>Full-stack developer</small>
          </span>
        </a>
        <nav id="primary-nav" className={open ? "links open" : "links"} aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={active === item.id ? "is-active" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-resume" href={resumeUrl} onClick={closeMenu}>
            Resume
          </a>
        </nav>
        <div className="nav-actions">
          <a className="btn btn-ghost" href={resumeUrl}>
            Resume
          </a>
          <a className="btn btn-accent" href="#contact">
            Hire me
          </a>
          <button
            className="menu"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            Available for freelance and full-time work
          </p>
          <h1>
            I build
            <em>digital experiences</em>
            that matter.
          </h1>
          <div className="identity">
            <img
              src="/images/profile.png"
              alt="Biruk Bejiga"
              width={100}
              height={100}
            />
            <div>
              <strong>Biruk Bejiga</strong>
              <span>Addis Ababa, Ethiopia</span>
            </div>
          </div>
          <div className="hero-foot">
            <p>
              Full-stack developer crafting exceptional web applications with
              modern technologies. Turning complex problems into elegant,
              scalable solutions.
            </p>
            <div className="hero-actions">
              <a className="btn btn-ink" href="#work">
                View my work
              </a>
              <a className="btn btn-ghost" href={resumeUrl}>
                Download resume
              </a>
              <a className="btn btn-text" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="section-kicker">About</div>
          <div className="about-grid">
            <h2>
              Hi, I&apos;m Biruk — a full-stack developer based in Addis Ababa.
            </h2>
            <div>
              <p>
                I build modern, scalable web applications and care about the
                seam between interface and system. From e-commerce platforms to
                productivity tools, I bring ideas to life with precise code and
                thoughtful design.
              </p>
              <p>
                I specialize in creating experiences that stay fast, readable,
                and easy to extend after the first release.
              </p>
              <ul className="social-row">
                {socials.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <dl className="stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <ol className="principles">
            {principles.map((item, index) => (
              <li key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" className="section work">
          <div className="section-head">
            <div>
              <div className="section-kicker">Selected work</div>
              <h2>Projects that show how I work.</h2>
            </div>
            <p>
              A selection of products that solve practical problems — commerce,
              comparison, campus life, and scheduling.
            </p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <article key={project.name} className={`project ${project.cover}`}>
                <div className={`cover cover-${project.cover}`}>
                  {project.image ? (
                    <img src={project.image} alt={`${project.name} preview`} />
                  ) : (
                    <div className="cover-copy">
                      <span>{project.index}</span>
                      <strong>{project.coverLine}</strong>
                    </div>
                  )}
                </div>
                <div className="project-body">
                  <p className="index">{project.index}</p>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <ul className="stack">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a className="all-work" href="https://github.com/Biruk-bejiga" target="_blank" rel="noreferrer">
            View all projects on GitHub
          </a>
        </section>

        <section id="skills" className="section skills">
          <div className="section-head">
            <div>
              <div className="section-kicker">Expertise</div>
              <h2>Skills and technologies.</h2>
            </div>
            <p>Tools I use to design, build, and ship production software.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="skill-card">
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <div>
                        <span>{item.name}</span>
                        <span>{item.level}%</span>
                      </div>
                      <div
                        className="meter"
                        role="img"
                        aria-label={`${item.name} ${item.level} percent`}
                      >
                        <span style={{ width: `${item.level}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <ul className="toolbox" aria-label="Technology toolbox">
            {toolbox.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section contact">
          <div className="contact-grid">
            <div>
              <div className="section-kicker">Contact</div>
              <h2>Let&apos;s build something worth shipping.</h2>
              <p>
                I&apos;m available for freelance work and full-time roles. If you
                have a product in mind — or just want to talk through an idea —
                send a note.
              </p>
              <ul className="contact-list">
                <li>
                  <span>Email</span>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </li>
                <li>
                  <span>Phone</span>
                  <a href="tel:+251909783987">+251 909 783 987</a>
                </li>
                <li>
                  <span>Location</span>
                  <a
                    href="https://maps.google.com/?q=Addis+Ababa+Ethiopia"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Addis Ababa, Ethiopia
                  </a>
                </li>
              </ul>
              <div className="hero-actions">
                <a className="btn btn-ink" href={resumeUrl}>
                  Download CV
                </a>
                <a
                  className="btn btn-ghost"
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent("Schedule a call")}`}
                >
                  Schedule a call
                </a>
              </div>
            </div>
            <form className="form" onSubmit={onSubmit}>
              <label>
                Your name
                <input name="name" type="text" autoComplete="name" required placeholder="Your name" />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Your message
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about the project..."
                />
              </label>
              <button className="btn btn-accent" type="submit">
                Send message
              </button>
              {sent ? (
                <p className="form-note" role="status">
                  Your email app should open with the message ready. You can also
                  write directly to {EMAIL}.
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top">
          <span className="monogram" aria-hidden="true">
            BB
          </span>
          Biruk Bejiga
        </a>
        <p>Made in Addis Ababa, 2026.</p>
        <ul>
          {socials.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
