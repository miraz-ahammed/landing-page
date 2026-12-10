import { whyUs } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

export default function WhyUs() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead
        title="Why businesses choose Nexora"
        desc="Six reasons our clients stay with us for years."
      />

      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {whyUs.map((item, index) => (
          <Reveal key={item.title} delay={(index % 3) * 0.08}>
            <div className="flex gap-4">
              <item.icon className="mt-1 shrink-0 text-gold" size={26} />
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}