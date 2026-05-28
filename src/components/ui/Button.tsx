import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode
} from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
  };

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "a";
    href: string;
  };

export function Button(props: ButtonProps | AnchorProps) {
  const {
    children,
    variant = "secondary",
    size = "md",
    className,
    ...rest
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-medium",
    "transition-all duration-300 ease-[var(--ease-subtle)]",
    "focus:outline-none focus:ring-2 focus:ring-foreground/20",
    "active:scale-[0.98]",
    size === "sm" && "h-9 px-4 text-[13px]",
    size === "md" && "h-11 px-5 text-sm",
    variant === "primary" &&
      "bg-primary text-primary-foreground hover:opacity-85",
    variant === "secondary" &&
      "bg-secondary text-secondary-foreground hover:bg-foreground hover:text-background",
    variant === "ghost" &&
      "bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
    className
  );

  if (props.as === "a") {
    return (
      <a
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
