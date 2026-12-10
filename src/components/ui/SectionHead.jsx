import Reveal from "./Reveal";

export default function SectionHead({ title, desc }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-muted">{desc}</p>}
    </Reveal>
  );
}