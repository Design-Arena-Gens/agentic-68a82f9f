import { projects } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

export function Projects() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {projects.map((p) => (
        <a
          key={p.title}
          href={p.link || '#'}
          className="card group block transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
            <span className="badge">
              View <ArrowUpRight size={14} className="ml-1" />
            </span>
          </div>
          <p className="mt-2 text-sm text-muted">{p.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <span key={t} className="badge">{t}</span>
            ))}
          </div>
        </a>
      ))}
    </div>
  );
}
