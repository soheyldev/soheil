import type { PortfolioData } from "@/types/portfolio";

import { FaGithub, FaLinkedin, FaTelegramPlane, FaInstagram } from "react-icons/fa";




type Props = {
  data: PortfolioData;
};


const SocialIcons: Record<string, React.ReactNode> = {
  Github: <FaGithub className="h-5 w-5" />,
  LinkedIn:  <FaLinkedin className="h-5 w-5" />,
  Telegram: <FaTelegramPlane className="h-5 w-5" />,
  Instagram: <FaInstagram className="h-5 w-5" />,
};

export function Footer({ data }: Props) {
  return (
    <footer className="border-t border-border pt-6 pb-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between ">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {data.person.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-1">
          {data.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label} 
              className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 ease-[var(--ease-subtle)] hover:bg-secondary hover:text-foreground"
            >
              {SocialIcons[social.label] || social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
