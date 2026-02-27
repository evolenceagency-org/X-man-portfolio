import AnimatedButton from "@/components/AnimatedButton";
import ProjectCard from "@/components/ProjectCard";
import SectionReveal from "@/components/SectionReveal";
import { projects } from "@/lib/projects";

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-28 pt-20">
      <SectionReveal>
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black/50">
          Portfolio
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-black sm:text-5xl">
          A focused collection of image-forward product narratives and brand worlds.
        </h1>
      </SectionReveal>

      <div className="mt-14 grid gap-14 lg:grid-cols-2">
        {projects.map((project, index) => (
          <SectionReveal key={project.id} delay={0.1 * index}>
            <ProjectCard {...project} />
          </SectionReveal>
        ))}
      </div>

      <SectionReveal className="mt-20 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <p className="text-base text-black/60">
          Looking for a dedicated design partner for your next launch?
        </p>
        <AnimatedButton href="/contact">Contact</AnimatedButton>
      </SectionReveal>
    </div>
  );
}
