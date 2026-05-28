import type { PortfolioData } from "@/types/portfolio";

type Props = {
  data: PortfolioData;
};

export function Footer({ data }: Props) {
  return (
    <footer className="border-t border-border pt-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {data.person.name}. All rights reserved.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {data.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-2 text-sm text-muted-foreground transition-all duration-300 ease-[var(--ease-subtle)] hover:bg-secondary hover:text-foreground"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
