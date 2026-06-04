"use client";

import {
  BriefcaseBusiness,
  Home,
  Moon,
  PanelsTopLeft,
  ShoppingBag,
  Sun,
  UserRound
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

export type PortfolioTab = "home" | "about" | "projects" | "products";

type Props = {
  activeTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab) => void;
  onHireClick: () => void;
};

const navItems: Array<{
  id: PortfolioTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "home",
    label: "Home",
    icon: Home
  },
  {
    id: "about",
    label: "About",
    icon: UserRound
  },
  // {
  //   id: "projects",
  //   label: "Projects",
  //   icon: PanelsTopLeft
  // },
  // {
  //   id: "products",
  //   label: "Products",
  //   icon: ShoppingBag
  // }
];

export function Navbar({ activeTab, onTabChange, onHireClick }: Props) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    // <div className="sticky top-3 z-50 mb-4 flex w-full justify-center px-3 sm:top-4 sm:mb-5">
  <div className="sticky top-2 z-50 mb-6 flex w-full justify-center px-3 sm:top-2 sm:mb-6">

      <nav
        className="
          flex max-w-full items-center gap-1 rounded-[1.05rem]
          border border-border bg-card/82 p-1.5 text-foreground
          shadow-[0_10px_40px_rgba(0,0,0,0.13)]
          backdrop-blur-2xl
          dark:shadow-[0_18px_50px_rgba(0,0,0,0.32)]
          sm:gap-2 sm:rounded-[1.25rem] sm:p-2
        "
      >
        <div className="flex items-center gap-1 sm:gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                title={item.label}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "group flex h-9 w-9 items-center justify-center rounded-[0.8rem]",
                  "text-muted-foreground transition-all duration-300 ease-in-out",
                  "hover:bg-secondary hover:text-foreground",
                  "sm:h-10 sm:w-10 sm:rounded-[0.9rem]",
                  isActive &&
                    "bg-secondary text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]"
                )}
              >
                <Icon
                  className={cn(
                    "h-[17px] w-[17px] transition-transform duration-300",
                    "group-hover:scale-105",
                    isActive && "scale-105"
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="mx-1 h-7 w-px bg-border sm:mx-2" />

        <button
          type="button"
          aria-label="Toggle theme"
          title="Toggle theme"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="
            group flex h-9 w-9 items-center justify-center rounded-[0.8rem]
            text-muted-foreground transition-all duration-300 ease-in-out
            hover:bg-secondary hover:text-foreground
            sm:h-10 sm:w-10 sm:rounded-[0.9rem]
          "
        >
          {isDark ? (
            <Sun className="h-[17px] w-[17px] transition-transform duration-300 group-hover:rotate-45" />
          ) : (
            <Moon className="h-[17px] w-[17px] transition-transform duration-300 group-hover:-rotate-12" />
          )}
        </button>

        <button
          type="button"
          onClick={onHireClick}
          className="
            ml-0.5 hidden h-9 items-center gap-1.5 rounded-[0.8rem]
            border border-border bg-secondary px-3 text-[13px] font-medium
            text-foreground transition-all duration-300 ease-in-out
            hover:bg-primary hover:text-primary-foreground
            sm:flex sm:h-10 sm:rounded-[0.9rem] sm:px-3.5
          "
        >
          <BriefcaseBusiness className="h-3.5 w-3.5" />
          Hire Me
        </button>
      </nav>
    </div>
  );
}
