"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { contact } from '@/lib/data';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-fg/10 bg-gradient-to-b from-transparent to-fg/[.03] pb-16 pt-20 dark:border-white/10">
      <div className="pointer-events-none absolute inset-0 hero-gradient" />

      <div className="container-balanced relative">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="badge mb-4">Full?Stack Developer</span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Building elegant, scalable experiences for the web
          </h1>
          <p className="mt-4 text-balance text-base text-muted sm:text-lg">
            I craft performant full?stack applications with thoughtful UI/UX, robust APIs, and reliable infrastructure.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">Get in touch</a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-4 text-muted">
            <a href={contact.github} className="hover:text-fg" aria-label="GitHub"><Github size={18} /></a>
            <a href={contact.linkedin} className="hover:text-fg" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href={`mailto:${contact.email}`} className="hover:text-fg" aria-label="Email"><Mail size={18} /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
