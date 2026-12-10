import { partners } from "@/lib/data";
import Reveal from "@/components/ui/Reveal";

export default function Trusted() {
  return (
    <section className="border-y border-line bg-card py-10">
      <Reveal className="mx-auto max-w-6xl px-5">
        <p className="mb-6 text-center text-sm text-muted">
          Trusted by growing brands across Bangladesh
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {partners.map((name) => (
            <span
              key={name}
              className="font-display text-xl font-semibold text-muted/70 transition hover:text-fg"
            >
              {name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}