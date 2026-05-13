export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold tracking-[0.28em] text-slate-50">DISCRYPTIC</p>
          <p className="mt-2">Digital holding company.</p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <a
            href="#contact"
            className="font-medium text-slate-300 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Start a Conversation
          </a>
          <p>© 2025 Discryptic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
