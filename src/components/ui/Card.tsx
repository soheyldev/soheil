import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[1.35rem] border border-border bg-card text-card-foreground",
        "shadow-[var(--shadow-soft)] dark:shadow-[var(--shadow-soft-dark)] card-hover-fix",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
