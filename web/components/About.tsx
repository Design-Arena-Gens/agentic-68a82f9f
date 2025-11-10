export function About() {
  return (
    <div className="card">
      <p className="text-pretty text-muted">
        I am a product?minded engineer who loves turning complex problems into simple, delightful experiences. My toolkit spans modern TypeScript, Next.js, and cloud services. I focus on accessibility, performance, and maintainable design systems.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        <li className="badge">Accessible & inclusive UI</li>
        <li className="badge">API design & DX</li>
        <li className="badge">Testing & CI pipelines</li>
        <li className="badge">Edge rendering strategies</li>
      </ul>
    </div>
  );
}
