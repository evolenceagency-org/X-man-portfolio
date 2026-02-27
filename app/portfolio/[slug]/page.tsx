import Image from "next/image";
import { notFound } from "next/navigation";
import AnimatedButton from "@/components/AnimatedButton";
import { projects } from "@/lib/projects";

type PortfolioDetailProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function PortfolioDetailPage({ params }: PortfolioDetailProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <section className="px-6 pb-28 pt-20">
      <div className="mx-auto max-w-[820px]">
        <div className="fade-slide rounded-[32px] border border-black/10 bg-white/90 p-8 shadow-[0_30px_70px_rgba(17,17,17,0.08)] sm:p-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-[0_20px_50px_rgba(17,17,17,0.12)]">
            <Image
              src={project.colorImage}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(min-width: 1280px) 780px, (min-width: 768px) 88vw, 100vw"
              priority
            />
          </div>

          <div className="mt-10 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-black/50">
              Case Study
            </p>
            <h1 className="text-4xl font-semibold text-black sm:text-5xl">
              {project.title}
            </h1>
            <p className="text-lg text-black/60">{project.subtitle}</p>

            <div className="grid gap-4 text-sm text-black/60 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/40">
                  Tools
                </p>
                <p className="mt-2 text-base text-black/70">
                  {project.tools.join(" / ")}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/40">
                  Year
                </p>
                <p className="mt-2 text-base text-black/70">{project.year}</p>
              </div>
            </div>

            <p className="text-base leading-relaxed text-black/60">
              {project.description}
            </p>

            <div className="pt-2">
              <AnimatedButton href="/portfolio">Back to Portfolio</AnimatedButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
