"use client";
import { useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { Menu, X, Moon, Sun, Hexagon } from "lucide-react";
import { site, nav } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition ${
        scrolled ? "border-line bg-bg/85 backdrop-blur" : "border-transparent bg-bg"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2 font-display text-xl font-semibold">
          <Hexagon className="text-brand" fill="currentColor" size={26} />
          {site.name}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {nav.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted transition hover:text-fg">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            isIconOnly
            variant="outline"
            onPress={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </Button>

          <a
            href="#contact"
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 sm:inline-block dark:text-bg"
          >
            Get Started
          </a>

          <Button
            isIconOnly
            variant="outline"
            onPress={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
            className="rounded-full md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-bg px-5 pb-5 md:hidden" aria-label="Mobile">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-muted"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-brand py-3 text-center font-medium text-white dark:text-bg"
          >
            Get Started
          </a>
        </nav>
      )}
    </header>
  );
}