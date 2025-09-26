import React from 'react';
import Section from './components/Section';
import ProjectCard from './components/ProjectCard';
import { PROFILE, SKILLS, PROJECTS, EDUCATION } from './data';
import Header from './components/Header'
import {motion} from 'framer-motion';
export default function App() {
  return (
    <>
    <Header />
    <main className="space-y-20">
      <Section id="intro" title={PROFILE.name}>
        <p className="text-lg text-slate-300">{PROFILE.tagline}</p>
        <p className="text-sm text-slate-400">{PROFILE.location}</p>
      </Section>

      <section className="relative bg-gradient-to-br from-midnight to-steel text-white py-24 px-6 text-center">
  <div className="max-w-3xl mx-auto space-y-6">
    <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight">
      William Win
    </h1>
    <p className="text-lg sm:text-xl text-slate-300">
      Aspiring IT pro focused on networking, troubleshooting, and system support.
    </p>
    <div className="flex justify-center gap-4 pt-4">
      <a
        href={PROFILE.resumeUrl}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-full transition"
      >
        View Resume
      </a>
      <a
        href={PROFILE.socials.linkedin}
        target="_blank"
        rel="noreferrer"
        className="border border-white/30 hover:border-white text-white px-6 py-2 rounded-full transition"
      >
        Connect on LinkedIn
      </a>
    </div>
  </div>

  {/* Decorative blobs */}
  <div className="absolute top-0 left-0 w-40 h-40 bg-purple-500 opacity-20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500 opacity-20 rounded-full blur-2xl"></div>
</section>

      import { motion } from 'framer-motion';

<Section id="projects" title="Projects">
  {PROJECTS.length ? (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.2,
          },
        },
      }}
    >
      {PROJECTS.map((p) => (
        <motion.div
          key={p.title}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
        >
          <ProjectCard {...p} />
        </motion.div>
      ))}
    </motion.div>
  ) : (
    <p className="text-slate-500">No projects yet — coming soon!</p>
  )}
</Section>

      import { motion } from 'framer-motion';

    <Section id="skills" title="Skills">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILLS.map(({ group, items }) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold text-indigo-300">{group}</h4>
            <ul className="mt-2 space-y-1 text-sm text-slate-300">
              {items.map((item) => (
                <li key={item} className="hover:text-indigo-400 transition-colors duration-200">• {item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>

      <Section id="education" title="Education">
      <ul className="space-y-4">
        {EDUCATION.map(({ school, program, time }) => (
          <motion.li
            key={school}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="border-l-4 border-indigo-500 pl-4 hover:bg-white/5 transition"
          >
            <p className="font-semibold">{school}</p>
            <p className="text-sm text-slate-400">{program}</p>
            <p className="text-xs text-slate-500">{time}</p>
          </motion.li>
        ))}
      </ul>
    </Section>
    </main>
    </>
  );
}