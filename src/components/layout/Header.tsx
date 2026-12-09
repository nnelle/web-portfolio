
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = ["home", "projects", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.2, 0.5, 1],
      }
    );

    sections.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/2.5 bg-[#101116]/80 backdrop-blur-xl">
      <div className="container-custom flex h-16 items-center justify-between">

        {/* Logo - Home Button */}
        <a
          href="#home"
          onClick={closeMobileMenu}
          className="group flex items-center gap-2.5"
          aria-label="Go to homepage"
        >
          <Image
            src="/images/logo.png"
            alt="Portfolio logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
          />

          <span className="text-sm font-semibold tracking-tight">
            Developer<span className="text-primary">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-12 md:flex md:ml-12 lg:ml-70">
          {navigation.map((item) => {
            const isActive = activeSection === item.href.slice(1);

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  if (item.href === "#home") {
                    setActiveSection("home");
                  }
                }}
                className={`relative py-2 text-xs font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}

                {isActive && (
                  <motion.span
                    layoutId="active-navigation"
                    className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-primary"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.25 }
                    }
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary transition-all hover:border-primary/40 hover:bg-primary/20 md:inline-flex"
        >
          Let's talk
          <ArrowUpRight size={14} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-white/5 md:hidden"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.25 }
            }
            className="overflow-hidden border-t border-white/2.5 bg-[#101116]/95 md:hidden"
          >
            <div className="container-custom flex flex-col gap-1 py-4">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    closeMobileMenu();

                    if (item.href === "#home") {
                      setActiveSection("home");
                    }
                  }}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reduceMotion ? 0 : index * 0.04,
                  }}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    activeSection === item.href.slice(1)
                      ? "bg-primary/10 text-primary"
                      : "text-muted hover:bg-white/5 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={closeMobileMenu}
                className="mt-2 flex items-center justify-between rounded-lg bg-primary/10 px-4 py-3 text-sm font-semibold text-primary"
              >
                Let's talk
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
