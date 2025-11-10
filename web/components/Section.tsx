import { ReactNode } from 'react';

export function Section({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-16 sm:py-24">
      <div className="container-balanced">
        <div className="mb-10">
          {kicker && (
            <div className="mb-2 inline-flex rounded-full border border-fg/10 bg-fg/5 px-3 py-1 text-xs text-muted dark:border-white/10 dark:bg-white/5">
              {kicker}
            </div>
          )}
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
