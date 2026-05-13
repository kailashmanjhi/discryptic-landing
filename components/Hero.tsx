import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";

const tags = [
  { label: "AI", className: "left-[10%] top-[20%]" },
  { label: "Finance", className: "right-[8%] top-[28%]" },
  { label: "Compliance", className: "bottom-[23%] left-[6%]" },
  { label: "Digital Markets", className: "bottom-[14%] right-[8%]" }
];

const stats = [
  ["4+", "Ventures"],
  ["AI · Finance · Compliance", "Core Focus"],
  ["Long-term", "Ownership Mindset"]
];

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[1.02/1] w-full max-w-[500px] overflow-hidden rounded-lg border border-slate-800/90 bg-[radial-gradient(circle_at_50%_42%,rgba(59,130,246,0.14),transparent_34%),linear-gradient(145deg,rgba(16,24,39,0.94),rgba(5,7,13,0.98))] shadow-[0_22px_80px_rgba(0,0,0,0.32)]">
      <div className="grid-overlay absolute inset-0" />
      <div className="glow-drift absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="radar-sweep absolute left-1/2 top-1/2 h-[76%] w-[76%] origin-center -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80" />
      <div className="radar-ring absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="radar-ring absolute left-1/2 top-1/2 h-[48%] w-[48%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="radar-ring absolute left-1/2 top-1/2 h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="absolute left-1/2 top-[14%] h-[72%] w-px -translate-x-1/2 bg-slate-700/40" />
      <div className="absolute left-[14%] top-1/2 h-px w-[72%] -translate-y-1/2 bg-slate-700/40" />
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-300 shadow-[0_0_30px_rgba(96,165,250,0.7)]" />
      <div className="absolute left-[32%] top-[36%] h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_22px_rgba(52,211,153,0.45)]" />
      <div className="absolute right-[30%] top-[58%] h-2 w-2 rounded-full bg-blue-200 shadow-[0_0_22px_rgba(147,197,253,0.48)]" />
      <div className="absolute bottom-[33%] left-[46%] h-1.5 w-1.5 rounded-full bg-slate-200 shadow-[0_0_18px_rgba(226,232,240,0.38)]" />

      {tags.map((tag) => (
        <div
          key={tag.label}
          className={`absolute ${tag.className} rounded-full border border-slate-700/70 bg-background/76 px-3 py-1.5 text-[11px] font-medium text-slate-200 shadow-[0_12px_34px_rgba(0,0,0,0.28)] backdrop-blur-md sm:text-xs`}
        >
          {tag.label}
        </div>
      ))}

      <div className="absolute inset-x-4 bottom-4 rounded-lg border border-slate-700/70 bg-background/72 p-4 backdrop-blur-md sm:inset-x-6 sm:bottom-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Portfolio Signal</p>
            <p className="mt-2 text-sm font-medium text-slate-100">Search-led digital assets</p>
          </div>
          <div className="h-10 w-10 shrink-0 rounded-full border border-blue-400/35 bg-blue-500/[0.12]" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden px-5 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.04fr_0.96fr]">
        <div>
          <Badge>Digital holding company / venture studio</Badge>
          <h1 className="mt-7 max-w-4xl text-[clamp(2.65rem,8.8vw,4.85rem)] font-semibold leading-[0.98] tracking-tight text-slate-50">
            Building focused digital ventures with long-term intent.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg sm:leading-9">
            Discryptic develops and scales online businesses across AI, finance, compliance, and emerging digital markets - combining lean execution, search-led growth, and durable ownership.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#portfolio">Explore Portfolio</Button>
            <Button href="#contact" variant="secondary">
              Start a Conversation
            </Button>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-lg border border-slate-800/80 bg-white/[0.024] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
                <p className="text-sm font-semibold text-slate-50 sm:text-base">{value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
