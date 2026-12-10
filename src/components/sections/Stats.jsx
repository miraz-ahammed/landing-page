"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { stats } from "@/lib/data";

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (value) => setCount(Math.round(value)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="bg-brand py-16 text-white dark:text-bg">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 text-center lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label}>
            <p className="font-display text-4xl font-semibold sm:text-5xl">
              <Counter to={item.value} suffix={item.suffix} />
            </p>
            <p className="mt-1 text-sm opacity-85">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}