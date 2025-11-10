import { skills } from '@/lib/data';

export function Skills() {
  return (
    <div className="card">
      <div className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <span key={s} className="badge">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
