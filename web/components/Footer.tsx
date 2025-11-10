export function Footer() {
  return (
    <footer className="border-t border-fg/10 bg-white/60 py-10 text-sm text-muted backdrop-blur-md dark:border-white/10 dark:bg-white/5">
      <div className="container-balanced flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p>? {new Date().getFullYear()} Full?Stack Developer</p>
        <p className="opacity-80">Built with Next.js ? Deployed to Vercel</p>
      </div>
    </footer>
  );
}
