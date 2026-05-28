"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="fixed right-5 top-5 z-50 h-10 w-10 rounded-full bg-secondary" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="
        group fixed right-5 top-5 z-50 flex h-10 w-10 items-center justify-center
        rounded-full border border-border bg-card/80 text-foreground
        shadow-[var(--shadow-soft)] backdrop-blur-xl
        transition-all duration-300 ease-[var(--ease-subtle)]
        hover:scale-105 hover:bg-foreground hover:text-background
        dark:shadow-[var(--shadow-soft-dark)]
      "
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  );
}
