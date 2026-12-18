"use client";

import { useEffect, useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem("theme")) return;
      document.documentElement.classList.toggle("dark", e.matches);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Browser chrome (mobile address bar) should match the theme actually shown,
  // including one chosen by hand that differs from the system setting.
  useEffect(() => {
    const color = isDark ? "#0a0a0a" : "#ffffff";
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", color));
  }, [isDark]);

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "switch to light theme" : "switch to dark theme"}
      aria-pressed={isDark}
      className="fixed top-2 right-2 lg:top-4 lg:right-4 p-2 inline-block min-w-[3ch] text-center text-sm lg:text-base tracking-tight text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white transition-colors z-10"
    >
      {isDark ? "light" : "dark"}
    </button>
  );
}
