"use client";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/data";

const progress = [
  { label: "Design approved", value: 100 },
  { label: "Development", value: 80 },
  { label: "Testing on mobile", value: 55 },
  { label: "Launch", value: 20 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-2 md:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-sm text-muted">
          <span className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </span>
          Rated 4.9 by 350+ customers
        </div>

        <h1 className="text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
          {site.tagline}
        </h1>

        <p className="mt-5 max-w-lg text-lg text-muted">
          {site.name} is a Dhaka-based team of designers and developers. We build fast, secure
          and good-looking websites and apps for businesses that want to grow online.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-medium text-white transition hover:opacity-90 dark:text-bg"
          >
            Start your project <ArrowRight size={18} />
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 font-medium transition hover:border-brand"
          >
            <Play size={16} /> See our work
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative"
      >
        <div className="rounded-3xl border border-line bg-card p-6 shadow-xl">
          <div className="mb-5 flex items-center justify-between">
            <p className="font-display text-lg font-semibold">Your new website</p>
            <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-medium text-brand">
              Live in 7 days
            </span>
          </div>

          {progress.map((item) => (
            <div key={item.label} className="mb-4 last:mb-0">
              <div className="mb-1.5 flex justify-between text-sm">
                <span>{item.label}</span>
                <span className="text-muted">{item.value}%</span>
              </div>
              <div className="h-2 rounded-full bg-line">
                <motion.div
                  className="h-2 rounded-full bg-brand"
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-2xl border border-line bg-card px-4 py-3 text-sm shadow-lg sm:-left-8">
          <CheckCircle2 className="text-brand" size={20} />
          520+ projects delivered
        </div>
      </motion.div>
    </section>
  );
}