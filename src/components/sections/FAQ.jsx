"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";

const categories = ["All", "Payment", "Service", "Delivery", "Refund"];

export default function FAQ() {
  const [category, setCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(0);

  const list = faqs.filter((item) => category === "All" || item.cat === category);

  const changeCategory = (name) => {
    setCategory(name);
    setOpenIndex(null);
  };

  return (
    <section id="faq" className="bg-card py-20">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead title="Frequently asked questions" />

        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {categories.map((name) => (
            <button
              key={name}
              onClick={() => changeCategory(name)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${
                category === name
                  ? "border-brand bg-brand text-white dark:text-bg"
                  : "border-line hover:border-brand"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {list.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className="rounded-xl border border-line bg-bg">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium"
                >
                  {item.q}
                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}