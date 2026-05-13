import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PortfolioCard } from "@/components/PortfolioCard";
import { PrincipleCard } from "@/components/PrincipleCard";
import { SectionHeader } from "@/components/SectionHeader";

const portfolio = [
  {
    name: "Appster.com",
    category: "AI Search",
    description: "AI-powered search and recommendation engine for mobile and web applications.",
    stage: "Operating",
    focus: "Discovery",
    href: "https://appster.com"
  },
  {
    name: "LaborCompliance.com",
    category: "Compliance Media",
    description: "Workplace regulations, best practices, and compliance trends for U.S. businesses.",
    stage: "Operating",
    focus: "B2B Content",
    href: "https://laborcompliance.com"
  },
  {
    name: "MoneyCare.com",
    category: "Personal Finance",
    description: "Personal finance tools, calculators, and long-term planning resources.",
    stage: "Building",
    focus: "Tools",
    href: "https://moneycare.com"
  },
  {
    name: "Parlay.com",
    category: "Digital Media",
    description: "Data-driven content and resources for sports wagering audiences.",
    stage: "Operating",
    focus: "Audience",
    href: "https://parlay.com"
  }
];

const principles = [
  {
    title: "Lean Development",
    description: "We start with focused MVPs, fast validation, and clear product constraints."
  },
  {
    title: "Search-led Growth",
    description: "Every brand is built with distribution, discoverability, and content strategy in mind."
  },
  {
    title: "Technical Precision",
    description: "Modern architecture, reliable infrastructure, and clean implementation standards."
  },
  {
    title: "Long-term Ownership",
    description: "Each venture is shaped as a durable standalone business with compounding value."
  }
];

const aboutCards = [
  "Venture studio model",
  "Portfolio operations",
  "Durable digital assets"
];

export default function Home() {
  return (
    <div className="site-shell min-h-screen">
      <Header />
      <main>
        <Hero />

        <section id="portfolio" className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Portfolio"
              title="Current Portfolio"
              description="A focused set of digital brands designed to operate independently and scale through content, technology, and disciplined execution."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {portfolio.map((project) => (
                <PortfolioCard key={project.name} {...project} />
              ))}
            </div>
          </div>
        </section>

        <section id="principles" className="scroll-mt-24 border-y border-slate-800/80 bg-surface/28 px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              eyebrow="Operating Principles"
              title="How Discryptic Builds"
              align="center"
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map((principle, index) => (
                <PrincipleCard
                  key={principle.title}
                  index={`0${index + 1}`}
                  title={principle.title}
                  description={principle.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <SectionHeader eyebrow="About" title="A focused digital holding company." />
            <div>
              <p className="text-base leading-8 text-muted sm:text-lg sm:leading-9">
                Discryptic identifies high-potential niches, builds lean digital products, and scales them into sustainable online businesses. The approach combines product thinking, technical execution, search strategy, and disciplined operations.
              </p>
              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {aboutCards.map((card) => (
                  <div
                    key={card}
                    className="rounded-lg border border-slate-800/90 bg-white/[0.025] p-5 transition duration-300 hover:border-blue-400/35 hover:bg-white/[0.04]"
                  >
                    <p className="text-sm font-medium text-slate-100">{card}</p>
                    <div className="mt-5 h-px w-12 bg-blue-400/50" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-y border-slate-800/80 bg-[linear-gradient(135deg,rgba(16,24,39,0.52),rgba(5,7,13,0.8))] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <SectionHeader
                eyebrow="Contact"
                title="Start a conversation about a digital venture."
                description="Reach out to discuss partnerships, collaboration, or digital venture opportunities."
              />
              <div className="mt-10 border-l border-blue-400/50 pl-5">
                <p className="text-sm font-medium text-slate-200">
                  Partnerships, acquisitions, operator-led ventures, and focused digital opportunities.
                </p>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
