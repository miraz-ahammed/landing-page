import { Target, Eye, Briefcase } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const highlights = [
  { icon: Target, title: "Our mission", text: "Make professional digital tools affordable for every local business." },
  { icon: Eye, title: "Our vision", text: "Become the most trusted web and app studio in South Asia." },
  { icon: Briefcase, title: "Our experience", text: "8 years, 520+ projects, clients in 12 countries." },
];

export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
      <Reveal>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          A small team that treats your business like its own
        </h2>
        <p className="mt-4 text-muted">
          Nexora started in 2018 with two developers and one client. Today we are a team of 25
          designers, developers and marketers. We keep our team small on purpose, so you always
          talk to the people doing the work.
        </p>
        <ul className="mt-5 space-y-1 text-muted">
          <li>Registered company in Dhaka, Bangladesh</li>
          <li>Clients in retail, education, fintech and real estate</li>
        </ul>
        <a
          href="#services"
          className="mt-7 inline-block rounded-full border border-line bg-card px-6 py-3 font-medium transition hover:border-brand"
        >
          Learn more
        </a>
      </Reveal>

      <div className="space-y-4">
        {highlights.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.1}>
            <div className="flex gap-4 rounded-2xl border border-line bg-card p-5">
              <item.icon className="mt-1 shrink-0 text-brand" />
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted">{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}