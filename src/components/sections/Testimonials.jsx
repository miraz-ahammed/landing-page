import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead title="What our customers say" />

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <Reveal key={item.name} delay={index * 0.1}>
            <figure className="flex h-full flex-col rounded-2xl border border-line bg-card p-6">
              <div className="flex text-gold" aria-label={`${item.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill={i < item.rating ? "currentColor" : "none"} />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-muted">“{item.text}”</blockquote>

              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/15 font-semibold text-brand">
                  {item.name[0]}
                </span>
                <span>
                  <span className="block font-medium">{item.name}</span>
                  <span className="text-sm text-muted">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}