import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  MotionConfig,
} from "motion/react";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  MapPin,
  Trophy,
  ArrowUp,
} from "lucide-react";
import Artwork from "./Artwork.jsx";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import photo from "./portrait.webp";

const pages = [
  "Home",
  "Achievements",
  "Education",
  "Projects",
  "Skills",
  "Experience",
  "About",
  "Contact",
];
const profiles = [
  ["LinkedIn", "https://www.linkedin.com/in/soriful-islam-157624370/"],
  ["GitHub", "https://github.com/sislam92509250-lab"],
  ["LeetCode", "https://leetcode.com/u/YellowSnowMan9250/"],
  ["CodeChef", "https://www.codechef.com/users/yellowsnowman"],
  ["Codeforces", "https://codeforces.com/profile/betterCallPetya"],
  ["AtCoder", "https://atcoder.jp/users/YellowSnowMan"],
  ["A2OJ", "https://a2oj.com/profile?Username=YellowSnowMan"],
];
const contests = [
  ["66th", "CUET IUPC 2025"],
  ["96th", "BUET IUPC"],
  ["29th", "NWU IUPC 2025"],
  ["6th", "Coders Combat 5.0", "Runner-up"],
  ["7th", "Coders Combat 4.0", "Runner-up"],
  ["15th", "UIU Collaborative Programming Contest"],
  ["43rd", "BUBT Collaborative Programming Contest"],
  ["15th", "AUST Programming Contest"],
];
const projects = [
    ["JATRA", "Next.js · React · TypeScript · Three.js · Supabase", React.createElement(React.Fragment, null, "A Bangladesh intercity travel demo for comparing services, viewing journeys from a selected seat in 3D, and creating a demo boarding pass. Payments and tickets are simulated.", React.createElement("span", { className: "mt-4 flex flex-wrap gap-5 font-semibold text-[#fff9ef]" }, React.createElement("a", { href: "https://jatra-final.vercel.app", target: "_blank", rel: "noreferrer" }, "Live demo ", React.createElement(ArrowUpRight, { size: 15 })), React.createElement("a", { href: "https://github.com/sislam92509250-lab/JATRA-Final", target: "_blank", rel: "noreferrer" }, "GitHub ", React.createElement(ArrowUpRight, { size: 15 }))))],
    ["Peer Board",
    "Next.js · React · Supabase",
    <>
      An interactive online whiteboard and drawing app where users can sketch,
      draw freely, and erase precisely.
      <span className="mt-4 flex flex-wrap gap-5 font-semibold text-[#fff9ef]">
        <a href="https://peerboard-khaki.vercel.app" target="_blank" rel="noreferrer">
          Live demo <ArrowUpRight size={15} />
        </a>
        <a href="https://github.com/sislam92509250-lab/peerboard" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
      </span>
    </>,
  ],
  [
    "SwipeTask — Minimal Android Task Manager",
    "Android App · Kotlin",
    <>
      Minimal, offline-first Android task manager built for speed and low battery
      usage. Features right-swipe Done/Snooze gestures, custom weekly reminder
      loops with multiple time slots per day, category management, bulk
      completed-task cleanup, and customizable typography. Built with Kotlin,
      Jetpack Compose, Room (SQLite), and AlarmManager.
      <span className="mt-4 flex flex-wrap gap-5 font-semibold text-[#fff9ef]">
        <a href="https://github.com/sislam92509250-lab/SwipeTask/releases/latest" target="_blank" rel="noreferrer">
          Download APK <ArrowUpRight size={15} />
        </a>
        <a href="https://github.com/sislam92509250-lab/SwipeTask" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
      </span>
    </>,
  ],
];
const skills = [
  ["Languages", "Java, C++, C"],
  ["Tools & technologies", "JavaFX, Git, VS Code, Unity"],
  [
    "Foundations",
    "Data Structures, Algorithms, Object-Oriented Programming, Structured Programming",
  ],
];
function Profile({ i }) {
  const [name, url] = profiles[i];
  return (
    <a href={url} target="_blank" rel="noreferrer">
      {name}
      <ArrowUpRight size={15} />
    </a>
  );
}
function Nav() {
  const [open, set] = useState(false),
    [active, select] = useState("Home"),
    [dark, shade] = useState(false);
  useEffect(() => {
    function update() {
      shade(scrollY > 40);
      select(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : pages
              .filter(
                (p) =>
                  document.getElementById(p).getBoundingClientRect().top <
                  innerHeight * 0.36,
              )
              .pop(),
      );
    }
    function close(e) {
      if (e.key === "Escape") set(false);
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header className={dark || open ? "dark" : ""}>
      <a className="logo" href="#Home" onClick={() => set(false)}>
        SI<span>.</span>
      </a>
      <nav className={open ? "open" : ""}>
        {pages.slice(0, -1).map((p) => (
          <a
            key={p}
            href={"#" + p}
            aria-current={active === p ? "location" : undefined}
            onClick={() => set(false)}
          >
            {p}
          </a>
        ))}
      </nav>
      <a className="pill" href="#Contact" onClick={() => set(false)}>
        Get in touch <ArrowUpRight size={17} />
      </a>
      <button
        aria-expanded={open}
        aria-label="Toggle navigation"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Reveal({ children, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.58, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
function Hero() {
  return (
    <section id="Home">
      <motion.div
        className="portrait"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img src={photo} alt="Soriful Islam" />
      </motion.div>
      <div className="intro">
        <Reveal>
          <small>
            <i /> Open to internships
          </small>
        </Reveal>
        <Reveal delay={0.1}>
          <h1>
            Soriful
            <br />
            Islam<span>.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p>
            Computer Science Student &amp;
            <br />
            Aspiring Software Engineer
          </p>
        </Reveal>
        <Reveal delay={0.3} className="flex gap-3">
          <a className="pill light" href="#Achievements">
            Achievements <ArrowDown size={17} />
          </a>
          <a className="pill" href="#Projects">
            View projects <ArrowUpRight size={17} />
          </a>
        </Reveal>
      </div>
      <div className="base">
        <a href="#Achievements">
          <ArrowDown size={16} /> Scroll to explore
        </a>
        <a href="#Contact">
          <MapPin size={16} /> Dhaka, Bangladesh
        </a>
      </div>
    </section>
  );
}
function Counter({ value }) {
  let ref = useRef(),
    seen = useInView(ref, { once: true }),
    reduce = useReducedMotion();
  useEffect(() => {
    if (seen && !reduce) {
      const a = animate(0, value, {
        duration: 1.15,
        onUpdate: (n) =>
          (ref.current.textContent = n.toFixed(value === 1000 ? 0 : 2)),
      });
      return () => a.stop();
    }
  }, [seen, reduce, value]);
  return <span ref={ref}>{value}</span>;
}
function Section({ id, title = id, children }) {
  return (
    <section id={id}>
      <Reveal>
        <small>
          0{pages.indexOf(id)} / {id}
        </small>
        <h2>{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}
const contactEmail = "sislam92509250@gmail.com";

function ContactEmail() {
  const [copyStatus, setCopyStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("Email copied!");
    } catch {
      const field = document.createElement("textarea");
      field.value = contactEmail;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        // Clipboard access can be restricted by the browser.
      } finally {
        field.remove();
      }
      setCopyStatus(
        copied
          ? "Email copied!"
          : "Please select and copy the email address above.",
      );
    }
  }
  return (
    <>
      <a
        className="email"
        href={`mailto:${contactEmail}?subject=Portfolio%20Inquiry`}
      >
        {contactEmail} <ArrowUpRight />
      </a>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="pill cursor-pointer"
          onClick={copyEmail}
        >
          Copy Email
        </button>
        <span role="status" className="text-sm font-semibold">
          {copyStatus}
        </span>
      </div>
    </>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Section id="Achievements" title="Competitive programming">
          <div className="grid lg:grid-cols-2 gap-10">
            <Reveal>
              <strong>
                <Counter value={1000} />+
              </strong>
              <h3>Problems solved across online judges</h3>
              <div className="links">
                {profiles.slice(2).map(([name], i) => (
                  <Profile key={name} i={i + 2} />
                ))}
              </div>
              <div className="award">
                <Trophy /> ICPC Regionalist 2025
              </div>
            </Reveal>
            <div>
              {contests.map(([rank, event, label], i) => (
                <Reveal key={event} className="row" delay={i * 0.04}>
                  <b>{rank}</b>
                  <div>
                    {event}
                    {label && <small>{label}</small>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
        <Section id="Education" title="United International University">
          <Reveal className="flex flex-wrap gap-8 justify-between items-center">
            <div>
              <h3>B.Sc. in Computer Science and Engineering (CSE)</h3>
              <p>
                Fourth-year student in Dhaka, Bangladesh
                <br />
                Expected graduation in early 2027
              </p>
            </div>
            <div>
              <small>Current CGPA</small>
              <strong>
                <Counter value={3.92} />
              </strong>
            </div>
          </Reveal>
        </Section>
        <Section id="Projects" title="Selected projects">
          <div className="grid md:grid-cols-3 gap-7">
            {projects.map(([name, tech, desc], i) => (
              <Reveal key={name} delay={i * 0.1}>
                <article>
                  <Artwork kind={i} />
                  <small>{tech}</small>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="links">
            <Profile i={1} />
          </div>
        </Section>
        <Section id="Skills" title="Technical skills">
          {skills.map(([k, v]) => (
            <Reveal key={k} className="row">
              <h3>{k}</h3>
              <p>{v}</p>
            </Reveal>
          ))}
        </Section>
        <Section
          id="Experience"
          title="Undergraduate Teaching Assistant (UGA)"
        />
        <Section id="About" title="About me">
          <Reveal>
            <p className="lead">
              I’m <strong>Soriful Islam</strong>, a fourth-year Computer Science
              &amp; Engineering student at United International University (
              <strong>CGPA: 3.92</strong>) and an{" "}
              <strong>ICPC Regionalist 2025</strong>. With{" "}
              <strong>1,000+ algorithmic problems solved</strong> across
              Codeforces, LeetCode, and CodeChef—and experience as an{" "}
              <strong>Undergraduate Teaching Assistant (UGA)</strong>—I love
              turning complex problems into clean, scalable software.
            </p>
            <p>
              I specialize in <strong>Java, C++, and C</strong> with strong
              foundations in{" "}
              <strong>Data Structures, Algorithms, and OOP</strong>, and I enjoy
              building practical desktop, web, and mobile applications. I’m
              currently{" "}
              <strong>
                seeking software engineering internships or entry-level roles
              </strong>{" "}
              where I can contribute immediately, learn from strong engineers,
              and grow with a team.
            </p>
          </Reveal>
        </Section>
        <Section id="Contact" title="Get in touch">
          <ContactEmail />
          <div className="links">
            {profiles.map((p, i) => (
              <Profile key={p[0]} i={i} />
            ))}
            <a href="#Home">
              Back to top <ArrowUp />
            </a>
          </div>
        </Section>
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")).render(<App />);
