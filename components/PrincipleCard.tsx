type PrincipleCardProps = {
  index: string;
  title: string;
  description: string;
};

export function PrincipleCard({ index, title, description }: PrincipleCardProps) {
  return (
    <article className="rounded-lg border border-slate-800/90 bg-white/[0.022] p-6 transition duration-300 hover:-translate-y-1 hover:border-slate-600 hover:bg-white/[0.04]">
      <div className="mb-8 flex h-9 w-9 items-center justify-center rounded-md border border-blue-400/22 bg-blue-500/[0.08] text-sm font-semibold text-blue-200">
        {index}
      </div>
      <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-muted">{description}</p>
    </article>
  );
}
