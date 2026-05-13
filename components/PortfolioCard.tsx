import { Badge } from "@/components/Badge";

type PortfolioCardProps = {
  name: string;
  category: string;
  description: string;
  href: string;
  stage: string;
  focus: string;
};

export function PortfolioCard({
  name,
  category,
  description,
  href,
  stage,
  focus
}: PortfolioCardProps) {
  return (
    <article className="group relative flex min-h-[21rem] flex-col overflow-hidden rounded-lg border border-slate-800/90 bg-[linear-gradient(180deg,rgba(16,24,39,0.72),rgba(11,16,32,0.58))] p-6 shadow-[0_18px_58px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-blue-400/45 hover:bg-elevated/70 hover:shadow-[0_20px_64px_rgba(0,0,0,0.28),0_0_42px_rgba(59,130,246,0.10)]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/45 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-blue-500/10 blur-3xl" />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300/85">
            {category}
          </p>
          <h3 className="text-xl font-semibold tracking-tight text-slate-50">{name}</h3>
        </div>
        <Badge>{category.split(" ")[0]}</Badge>
      </div>
      <p className="relative mt-6 text-sm leading-7 text-muted">{description}</p>
      <dl className="relative mt-7 grid gap-3 border-t border-slate-800/90 pt-5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[#A8B3C7]">Stage</dt>
          <dd className="font-medium text-slate-200">{stage}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-[#A8B3C7]">Focus</dt>
          <dd className="font-medium text-slate-200">{focus}</dd>
        </div>
      </dl>
      <a
        href={href}
        className="relative mt-auto inline-flex pt-7 text-sm font-medium text-blue-300 transition hover:text-blue-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        aria-label={`View project ${name}`}
        rel="noreferrer"
        target="_blank"
      >
        View project
        <span className="ml-2 transition duration-200 group-hover:translate-x-1" aria-hidden="true">
          -&gt;
        </span>
      </a>
    </article>
  );
}
