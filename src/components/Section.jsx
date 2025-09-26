import React from 'react';
import { motion } from 'framer-motion';

export default function Section({ id, title, right, children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mx-auto max-w-6xl px-6 py-20"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-4 backdrop-blur-sm">
        <h2 className="text-3xl font-display text-glow tracking-tight">{title}</h2>
        {right}
      </div>
      <div className="mt-8 space-y-6">{children}</div>
    </motion.section>
  );
}