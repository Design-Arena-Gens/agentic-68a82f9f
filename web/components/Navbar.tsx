"use client";

import Link from 'next/link';
import { navLinks } from '@/lib/data';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-fg/10 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-black/40">
      <div className="container-balanced flex h-14 items-center justify-between">
        <Link href="#home" className="font-semibold tracking-tight">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            dev/folio
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {navLinks.map((l) => (
            <a key={l.name} href={l.href} className="text-sm text-muted hover:text-fg">
              {l.name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-primary hidden sm:inline-flex">Contact</a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
