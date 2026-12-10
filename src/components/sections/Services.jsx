import { Check } from "lucide-react";
import { services } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

export default function Services() {
  return (
    <section id="services" className="bg-card py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          title="What we can build for you"
          desc="Pick one service or let us handle everything from design to launch."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 0.08}>
              <article className="h-full rounded-2xl border border-line bg-bg p-6 transition hover:-translate-y-1 hover:border-brand">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand/15 text-brand">
                  <service.icon size={24} />
                </div>

                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm text-muted">{service.desc}</p>

                <ul className="mt-4 space-y-1.5 text-sm">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <Check size={16} className="text-brand" />
                      {point}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="mt-5 inline-block text-sm font-medium text-brand hover:underline">
                  Learn more
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}