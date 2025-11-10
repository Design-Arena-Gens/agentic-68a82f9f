import { experience } from '@/lib/data';

export function Experience() {
  return (
    <div className="space-y-6">
      {experience.map((exp) => (
        <article key={exp.company} className="card">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{exp.role}</h3>
              <p className="text-muted">{exp.company}</p>
            </div>
            <span className="badge">{exp.period}</span>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted">
            {exp.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
