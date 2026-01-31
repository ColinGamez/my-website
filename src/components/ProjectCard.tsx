import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

const statusColors = {
  Ongoing: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  Private: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  Experimental: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Archived: "bg-zinc-600/10 text-zinc-500 border-zinc-600/20",
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8 transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900 hover:shadow-lg hover:shadow-orange-500/5 hover:-translate-y-1">
      {/* Status Badge */}
      <div className="mb-4 flex items-center justify-between">
        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
            statusColors[project.status]
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-white group-hover:text-orange-500 transition-colors">
        {project.title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
        {project.description}
      </p>

      {/* Problem Solved */}
      <p className="mt-4 text-sm text-zinc-500 leading-relaxed">
        {project.problem}
      </p>

      {/* Tech Stack */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-zinc-800/50 px-2.5 py-1 text-xs font-medium text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
