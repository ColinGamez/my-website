import { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Personal projects exploring automation, media systems, and developer tooling. Built to solve real problems.",
  openGraph: {
    title: "Projects – Colin Kenny",
    description: "Personal projects exploring automation, media systems, and developer tooling.",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        {/* Header */}
        <div className="mb-16 space-y-4 animate-in fade-in slide-in-from-bottom-4">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Projects
          </h1>
          <p className="max-w-2xl text-lg text-zinc-400 leading-relaxed">
            Personal projects exploring automation, media systems, and developer tooling.
            Built to solve real problems and learn new approaches.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-in fade-in slide-in-from-bottom-4 animate-delay-150">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}
