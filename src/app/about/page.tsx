import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Full-stack developer focused on building reliable systems, automation tooling, and thoughtful interfaces.",
  openGraph: {
    title: "About – Colin Kenny",
    description: "Full-stack developer focused on building reliable systems and developer tooling.",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black">
      <div className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        {/* Header */}
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl animate-in fade-in slide-in-from-bottom-4">
          About
        </h1>

        {/* Intro Section */}
        <div className="mt-12 space-y-6 text-lg text-zinc-300 leading-relaxed animate-in fade-in slide-in-from-bottom-4 animate-delay-100">
          <p>
            I'm Colin Kenny, a full-stack developer who builds systems that solve real problems—whether 
            that's automating tedious workflows, organizing complex data, or creating tools that make 
            technical work more efficient. I approach engineering with intent: understanding the problem 
            deeply before writing code, prioritizing clarity and maintainability, and focusing on what 
            actually matters.
          </p>
          <p>
            Most of my work involves backend architecture, automation tooling, and building interfaces 
            for technical users. I'm drawn to projects where the challenge is in the system design—how 
            components interact, how data flows, and how to build something that scales without becoming 
            fragile or overcomplicated.
          </p>
        </div>

        {/* How I Build Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-white">How I Build</h2>
          <ul className="mt-8 space-y-4">
            <li className="flex gap-3 text-zinc-300">
              <span className="text-orange-500 select-none" aria-hidden="true">→</span>
              <span>Understand the problem before writing a single line of code</span>
            </li>
            <li className="flex gap-3 text-zinc-300">
              <span className="text-orange-500 select-none" aria-hidden="true">→</span>
              <span>Prioritize clarity and maintainability over clever abstractions</span>
            </li>
            <li className="flex gap-3 text-zinc-300">
              <span className="text-orange-500 select-none" aria-hidden="true">→</span>
              <span>Build for the 80% case, not every edge case imaginable</span>
            </li>
            <li className="flex gap-3 text-zinc-300">
              <span className="text-orange-500 select-none" aria-hidden="true">→</span>
              <span>Document decisions, not just implementations</span>
            </li>
            <li className="flex gap-3 text-zinc-300">
              <span className="text-orange-500 select-none" aria-hidden="true">→</span>
              <span>Ship working software, then iterate based on real usage</span>
            </li>
          </ul>
        </div>

        {/* Focus Areas */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-white">What I Focus On</h2>
          <div className="mt-8 space-y-6">
            <div className="border-l-2 border-orange-500/30 pl-6">
              <h3 className="text-lg font-medium text-orange-500">Tooling & Automation</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">
                Building CLI tools, scripts, and frameworks that eliminate repetitive work. 
                Making complex processes accessible through intuitive interfaces.
              </p>
            </div>

            <div className="border-l-2 border-orange-500/30 pl-6">
              <h3 className="text-lg font-medium text-orange-500">System Design</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">
                Architecting scalable backend systems, data pipelines, and APIs. 
                Balancing flexibility with constraints, designing for maintainability.
              </p>
            </div>

            <div className="border-l-2 border-orange-500/30 pl-6">
              <h3 className="text-lg font-medium text-orange-500">Technical Interfaces</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">
                Designing UIs for developers and power users. Dashboards, control panels, 
                and configuration tools that expose complexity without overwhelming.
              </p>
            </div>

            <div className="border-l-2 border-orange-500/30 pl-6">
              <h3 className="text-lg font-medium text-orange-500">Data & Media Systems</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">
                Organizing, indexing, and processing large datasets. Metadata extraction, 
                cataloging, and building infrastructure for long-term digital archival.
              </p>
            </div>

            <div className="border-l-2 border-orange-500/30 pl-6">
              <h3 className="text-lg font-medium text-orange-500">Performance & Reliability</h3>
              <p className="mt-2 text-zinc-400 leading-relaxed">
                Optimizing slow systems, debugging edge cases, and building resilient 
                infrastructure. Making things fast and ensuring they stay working.
              </p>
            </div>
          </div>
        </div>

        {/* Closing */}
        <div className="mt-16 border-t border-zinc-800 pt-12">
          <p className="text-lg text-zinc-400 leading-relaxed">
            I'm open to remote roles, contract work, and interesting collaborations. 
            If you're building something technically challenging and need someone who 
            thinks deeply about systems, let's talk.
          </p>
          <p className="mt-4 text-base text-zinc-500">
            Find my work on{" "}
            <a
              href="https://github.com/ColinGamez"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              GitHub
            </a>
            {" "}or connect with me on{" "}
            <a
              href="https://www.linkedin.com/in/colin-kenny-330783350/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
