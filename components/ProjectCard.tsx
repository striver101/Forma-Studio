import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/data/content";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`${project.title} — বিস্তারিত দেখুন`}
      className="group w-full border border-sand/80 bg-cream text-left transition-colors hover:border-charcoal/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sand/30">
        <Image
          src={project.image}
          alt={`${project.title} এর নমুনা চিত্র`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 bg-warm/95 px-3 py-1 text-xs font-semibold text-charcoal">
          {project.categoryLabel}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="inline-flex items-center gap-1.5 text-xs text-stone">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {project.location}
        </p>
        <h3 className="mt-3 text-xl leading-[1.35] text-charcoal">{project.title}</h3>
        <p className="mt-3 text-sm leading-[1.8] text-stone">{project.summary}</p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sand/80 pt-4 text-xs text-stone">
          <span>
            {project.area} · নমুনা বাজেট {project.budget}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-charcoal transition-transform duration-200 group-hover:translate-x-1">
            বিস্তারিত দেখুন
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  );
}
