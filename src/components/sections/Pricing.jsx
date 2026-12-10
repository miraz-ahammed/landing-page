import { Check } from "lucide-react";
import { plans } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import Reveal from "@/components/ui/Reveal";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-card py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead title="Simple, fixed pricing" desc="One-time price in BDT. No hidden fees." />

        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.1} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-2xl border bg-bg p-7 ${
                  plan.popular ? "border-brand shadow-xl md:-translate-y-3" : "border-line"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-black">
                    Most popular
                  </span>
                )}

                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.note}</p>
                <p className="mt-5 font-display text-4xl font-semibold">৳{plan.price}</p>

                <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check size={16} className="text-brand" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-7 block rounded-full py-3 text-center font-medium transition hover:opacity-90 ${
                    plan.popular
                      ? "bg-brand text-white dark:text-bg"
                      : "border border-line hover:border-brand"
                  }`}
                >
                  Buy now
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}