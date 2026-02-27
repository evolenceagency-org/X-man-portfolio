import AnimatedButton from "@/components/AnimatedButton";
import HeroLaptop from "@/components/HeroLaptop";
import ProjectCard from "@/components/ProjectCard";
import SectionReveal from "@/components/SectionReveal";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <HeroLaptop />

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <SectionReveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black/50">
              Selected work
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-black sm:text-4xl">
              Image-led case studies for product, fashion, and brand teams.
            </h2>
          </div>
          <AnimatedButton href="/portfolio">View Portfolio</AnimatedButton>
        </SectionReveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {projects.map((project, index) => (
            <SectionReveal key={project.id} delay={0.1 * index}>
              <ProjectCard {...project} />
            </SectionReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <SectionReveal className="rounded-3xl border border-black/10 bg-white/80 p-10 shadow-[0_30px_60px_rgba(17,17,17,0.08)] md:p-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black/50">
                Collaboration
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-black">
                Ready to shape a launch experience that feels cinematic and clean?
              </h3>
              <p className="mt-3 text-base text-black/60">
                I partner with founders, creative directors, and product teams on
                visual systems, campaign narratives, and digital launches.
              </p>
            </div>
            <AnimatedButton href="/contact">Start a Project</AnimatedButton>
          </div>
        </SectionReveal>
      </section>
    </>
  );
}
