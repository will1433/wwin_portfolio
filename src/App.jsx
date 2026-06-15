import React, { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { PROFILE, SKILLS, PROJECTS, EDUCATION, CERTIFICATIONS } from './data';
import windowsIcon from 'devicon/icons/windows8/windows8-original.svg';
import appleIcon from 'devicon/icons/apple/apple-original.svg';
import linuxIcon from 'devicon/icons/linux/linux-original.svg';
import androidIcon from 'devicon/icons/android/android-original.svg';
import azureIcon from 'devicon/icons/azure/azure-original.svg';
import pythonIcon from 'devicon/icons/python/python-original.svg';
import javaIcon from 'devicon/icons/java/java-original.svg';
import mysqlIcon from 'devicon/icons/mysql/mysql-original.svg';
import bashIcon from 'devicon/icons/bash/bash-original.svg';
import html5Icon from 'devicon/icons/html5/html5-original.svg';
import css3Icon from 'devicon/icons/css3/css3-original.svg';
import dockerIcon from 'devicon/icons/docker/docker-original.svg';
import gitIcon from 'devicon/icons/git/git-original.svg';
import githubIcon from 'devicon/icons/github/github-original.svg';
import jiraIcon from 'devicon/icons/jira/jira-original.svg';
import postmanIcon from 'devicon/icons/postman/postman-original.svg';
import phpIcon from 'devicon/icons/php/php-original.svg';

const TECH_BELT = [
  { name: 'Windows 7–11', icon: windowsIcon },
  { name: 'macOS', icon: appleIcon, invert: true },
  { name: 'Linux', icon: linuxIcon },
  { name: 'Android', icon: androidIcon },
  { name: 'Azure', icon: azureIcon },
  { name: 'Python', icon: pythonIcon },
  { name: 'Java', icon: javaIcon },
  { name: 'SQL', icon: mysqlIcon },
  { name: 'Bash', icon: bashIcon },
  { name: 'HTML5', icon: html5Icon },
  { name: 'CSS3', icon: css3Icon },
  { name: 'Docker', icon: dockerIcon },
  { name: 'Git', icon: gitIcon },
  { name: 'GitHub', icon: githubIcon, invert: true },
  { name: 'Jira', icon: jiraIcon },
  { name: 'Postman', icon: postmanIcon },
  { name: 'PHP', icon: phpIcon },
];

const NAV = [
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <div className="noise relative min-h-screen overflow-x-clip">
      <ScrollProgress />
      <Aurora />
      <Nav />
      <main className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Hero />
        <Ticker />
        <Skills />
        <Work />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ------------------------------- backdrop -------------------------------- */

function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="aurora-a absolute -top-40 left-1/2 h-[480px] w-[640px] -translate-x-1/2 rounded-full bg-brand-violet/25 blur-[140px]" />
      <div className="aurora-b absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-cyan/15 blur-[140px]" />
      <div className="aurora-a absolute -left-40 bottom-0 h-[400px] w-[480px] rounded-full bg-brand-fuchsia/15 blur-[150px]" />
      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 90% 60% at 50% 0%, black 35%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 60% at 50% 0%, black 35%, transparent 80%)',
        }}
      />
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-fuchsia"
    />
  );
}

/* ---------------------------------- nav ---------------------------------- */

function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="mx-auto flex max-w-3xl items-center justify-between rounded-full border border-edge bg-void/60 py-2 pl-5 pr-2 backdrop-blur-xl">
        <a href="#top" className="font-display text-sm font-bold tracking-snug">
          WW<span className="text-gradient">.</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-1.5 text-sm text-soft transition-colors hover:bg-white/5 hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href={PROFILE.resumeUrl}
          className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-void transition hover:bg-white/85"
        >
          Résumé
        </a>
      </div>
    </header>
  );
}

/* ---------------------------------- hero --------------------------------- */

function Hero() {
  const reduce = useReducedMotion();
  const rise = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: 0.09 * i, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <section id="top" className="flex min-h-[92vh] flex-col items-center justify-center pb-16 pt-32 text-center">
      <motion.p
        custom={0}
        variants={rise}
        initial="hidden"
        animate="show"
        className="flex items-center gap-2.5 rounded-full border border-edge bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-soft"
      >
        <span aria-hidden="true" className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-brand-cyan" />
        {PROFILE.status}
      </motion.p>

      <motion.h1
        custom={1}
        variants={rise}
        initial="hidden"
        animate="show"
        className="mt-8 font-display font-bold leading-[1.02] tracking-snug"
        style={{ fontSize: 'clamp(2.75rem, 8vw, 6.5rem)' }}
      >
        Hi, I’m {PROFILE.firstName}.
        <br />
        I keep <span className="text-gradient">systems running</span>.
      </motion.h1>

      <motion.p
        custom={2}
        variants={rise}
        initial="hidden"
        animate="show"
        className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-soft sm:text-lg"
      >
        {PROFILE.tagline}
      </motion.p>

      <motion.div custom={3} variants={rise} initial="hidden" animate="show" className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href={`mailto:${PROFILE.email}`}
          className="group relative rounded-full bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-fuchsia p-px transition-transform hover:scale-[1.03]"
        >
          <span className="block rounded-full bg-void px-7 py-3 text-sm font-semibold transition-colors group-hover:bg-transparent">
            Get in touch
          </span>
        </a>
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-edge px-7 py-3 text-sm font-semibold text-soft transition hover:border-white/25 hover:text-white"
        >
          GitHub ↗
        </a>
      </motion.div>

      <motion.dl custom={4} variants={rise} initial="hidden" animate="show" className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-edge bg-edge sm:grid-cols-4">
        {[
          ['B.S. 2025', 'Info Systems, UMBC'],
          ['2', 'Certifications in progress'],
          ['5+', 'Core IT skill areas'],
          ['MD, USA', 'Eastern Time'],
        ].map(([big, small]) => (
          <div key={small} className="bg-void/80 px-4 py-5">
            <dt className="sr-only">{small}</dt>
            <dd>
              <p className="font-display text-xl font-bold tracking-snug sm:text-2xl">{big}</p>
              <p className="mt-1 text-xs text-soft">{small}</p>
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}

/* --------------------------------- ticker -------------------------------- */

function Ticker() {
  const row = [...TECH_BELT, ...TECH_BELT];
  return (
    <div
      aria-hidden="true"
      className="ticker relative -mx-5 overflow-hidden border-y border-edge py-5 sm:-mx-8"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
      }}
    >
      <div className="ticker-track flex w-max items-center gap-4 pr-4">
        {row.map(({ name, icon, invert }, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-edge bg-white/[0.03] py-2 pl-3 pr-4 transition-colors hover:border-brand-violet/50"
          >
            <img
              src={icon}
              alt=""
              className="h-5 w-5"
              style={invert ? { filter: 'invert(1)' } : undefined}
            />
            <span className="whitespace-nowrap text-sm text-soft">{name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- section shell ----------------------------- */

function Section({ id, kicker, title, children }) {
  return (
    <section id={id} className="py-24 sm:py-32">
      <Reveal>
        <p className="label-mono">
          <span className="text-gradient font-bold">✦</span> {kicker}
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-snug sm:text-5xl">{title}</h2>
      </Reveal>
      <div className="mt-12 sm:mt-16">{children}</div>
    </section>
  );
}

function Reveal({ children, delay = 0, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* spotlight glass card */
function Card({ children, className = '' }) {
  const onMove = useCallback((e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, []);
  return (
    <div onMouseMove={onMove} className={`glass ${className}`}>
      {children}
    </div>
  );
}

/* --------------------------------- skills -------------------------------- */

const SKILL_ICONS = ['🖥', '🌐', '☁️', '⌨️', '🧰'];

function Skills() {
  return (
    <Section id="skills" kicker="Capabilities" title="What I work with">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map(({ group, items }, i) => (
          <Reveal key={group} delay={0.06 * i} className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
            <Card className="h-full p-7">
              <span aria-hidden="true" className="text-2xl">{SKILL_ICONS[i % SKILL_ICONS.length]}</span>
              <h3 className="mt-4 font-display text-lg font-bold tracking-snug">{group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-edge bg-white/[0.03] px-3 py-1 text-xs text-soft transition-colors hover:border-brand-violet/50 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
        <Reveal delay={0.3}>
          <Card className="flex h-full flex-col justify-between bg-gradient-to-br from-brand-violet/20 via-panel/70 to-brand-cyan/10 p-7">
            <p className="font-display text-lg font-bold tracking-snug">Always learning.</p>
            <p className="mt-3 text-sm leading-relaxed text-soft">
              Currently working toward CompTIA Network+ and AWS Cloud Practitioner — adding new tools to this wall every semester.
            </p>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------------------------- work ---------------------------------- */

function Work() {
  return (
    <Section id="work" kicker="Selected work" title="Projects I’ve shipped">
      <div className="grid gap-5 lg:grid-cols-2">
        {PROJECTS.map(({ title, blurb, tech, link }, i) => (
          <Reveal key={title} delay={0.07 * i}>
            <a href={link} target="_blank" rel="noreferrer" className="group block h-full">
              <Card className="flex h-full flex-col p-8 transition-transform duration-300 group-hover:-translate-y-1.5">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-soft">0{i + 1}</span>
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 place-items-center rounded-full border border-edge text-sm transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-brand-cyan group-hover:to-brand-fuchsia group-hover:text-void"
                  >
                    ↗
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-snug transition-colors group-hover:text-gradient sm:text-3xl">
                  {title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-soft sm:text-base">{blurb}</p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-soft">
                  {tech.join(' · ')}
                </p>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------- education -------------------------------- */

function Education() {
  const entries = [
    ...EDUCATION.map((e) => ({ time: e.time, title: e.program, sub: `${e.school} — ${e.note}` })),
    ...CERTIFICATIONS.map((c) => ({ time: c.time, title: c.name, sub: `${c.issuer} — ${c.note}` })),
  ];
  return (
    <Section id="education" kicker="Background" title="Education & credentials">
      <ol className="relative ml-2 space-y-10 border-l border-edge pl-8 sm:ml-4">
        {entries.map(({ time, title, sub }, i) => (
          <Reveal key={title} delay={0.05 * i}>
            <li className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[39px] top-1 h-[14px] w-[14px] rounded-full border-2 border-brand-violet bg-void shadow-[0_0_12px_rgba(139,92,246,0.6)]"
              />
              <p className="font-mono text-xs tracking-[0.2em] text-brand-cyan">{time}</p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-snug">{title}</h3>
              <p className="mt-1 text-sm text-soft">{sub}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

/* -------------------------------- contact --------------------------------- */

function Contact() {
  return (
    <section id="contact" className="pb-28 pt-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-edge p-px">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-brand-violet/25 via-transparent to-brand-cyan/20"
          />
          <div className="relative rounded-[calc(1.5rem-1px)] bg-panel/80 px-7 py-16 text-center backdrop-blur-xl sm:px-16 sm:py-24">
            <p className="label-mono">
              <span className="text-gradient font-bold">✦</span> Contact
            </p>
            <h2 className="mx-auto mt-5 max-w-2xl font-display font-bold leading-[1.05] tracking-snug" style={{ fontSize: 'clamp(2rem, 5.5vw, 4rem)' }}>
              Let’s build something <span className="text-gradient">reliable</span> together.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-soft sm:text-base">
              I’m looking for entry-level IT support, help desk, and junior sysadmin roles. If your team needs someone who shows up curious, I’d love to talk.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-void transition hover:scale-[1.03]"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-edge px-8 py-3.5 text-sm font-semibold text-soft transition hover:border-white/25 hover:text-white"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------- footer --------------------------------- */

function Footer() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'America/New_York',
    timeZoneName: 'short',
  }).format(now);

  return (
    <footer className="relative border-t border-edge py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-soft sm:flex-row sm:px-8">
        <p>© {now.getFullYear()} {PROFILE.name}</p>
        <div className="flex gap-6">
          <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">GitHub</a>
          <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">LinkedIn</a>
          <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-white">Email</a>
        </div>
        <p className="font-mono">{PROFILE.location} — {time}</p>
      </div>
    </footer>
  );
}
