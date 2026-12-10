import { ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

export default function Portfolio() {
  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead title="Recent projects" desc="A few things we built for clients like you." />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={(index % 2) * 0.1}>
            <article className="group overflow-hidden rounded-2xl border border-line bg-card">
              <div className="overflow-hidden">
                <div
                  className="grid h-52 place-items-center transition duration-500 group-hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${project.from}, ${project.to})` }}
                >
                  <span className="font-display text-3xl font-semibold text-white/90">
                    {project.name}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <span className="text-xs font-medium text-brand">{project.tag}</span>
                <h3 className="mt-1 text-xl font-semibold">{project.name}</h3>
                <p className="mt-1 text-sm text-muted">{project.desc}</p>
                <a
                  href="#"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                >
                  Live preview <ExternalLink size={14} />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}