import React from 'react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-midnight/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-display font-bold text-glow">William Win</h1>
        <nav className="flex gap-6 text-sm text-slate-300">
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#education" className="hover:text-white transition">Education</a>
        </nav>
      </div>
    </header>
  );
}