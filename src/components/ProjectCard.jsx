import React from 'react';

export default function ProjectCard({ title, blurb, tech = [], link }) {
  return (
     <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#1e1e2f] to-[#3f3f5f] text-white shadow-lg transition-transform duration-300 hover:scale-[1.02] hover:shadow-2xl"
    >

    
    <article className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#1e1e2f] to-[#3f3f5f] text-white shadow-lg transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:border hover:border-indigo-500">

      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 opacity-30 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-500 opacity-30 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold tracking-tight">{title}</h3>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-indigo-300 hover:text-white transition-all duration-300 hover:translate-x-1"
            >
              Open →
            </a>
          )}
        </div>

        {blurb && (
          <p className="text-sm text-slate-300 leading-relaxed">{blurb}</p>
        )}

        {!!tech.length && (
          <div className="flex flex-wrap gap-2 pt-2">
            {tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 border border-white/20 backdrop-blur-md shadow-inner hover:scale-105 transition-transform"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
    </motion.article>
  );
}