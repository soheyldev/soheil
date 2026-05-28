"use client";

import Image from "next/image";
import { Copy, MapPin, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { PortfolioData } from "@/types/portfolio";

type Props = {
  data: PortfolioData;
};

export function HeroCard({ data }: Props) {
  const { person, intro } = data;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Could not copy email");
    }
  }
async function getInTouch() {
  const telegramUsername = "soheyldev";

  const appUrl = `tg://resolve?domain=${telegramUsername}`;
  const webUrl = `https://t.me/${telegramUsername}`;

  try {
    window.location.href = appUrl;

    setTimeout(() => {
      window.open(webUrl, "_blank", "noreferrer");
    }, 400);
  } catch {
    window.open(webUrl, "_blank", "noreferrer");
  }
}


  return (
    <Card className="overflow-hidden p-5 lg:sticky lg:top-[86px]">
      <div className="flex items-center gap-4">
        <div className="relative h-[64px] w-[64px] overflow-hidden rounded-full border border-border bg-muted">
          <Image
            src={person.avatar}
            alt={person.name}
            fill
            sizes="64px"
            className="object-cover"
            priority
          />
        </div>

        <div className="min-w-0">
          <h1 className="text-[25px] font-semibold leading-none tracking-[-0.06em] sm:text-[29px]">
            {person.name}
          </h1>

          <p className="mt-2 text-[13px] text-muted-foreground sm:text-sm">
            {person.title}
          </p>
        </div>
      </div>

      <div className="mt-7 space-y-3">
        <div className="flex items-center gap-2 text-[13px] text-muted-foreground sm:text-sm">
          <MapPin className="h-4 w-4" />
          <span>{person.location}</span>
        </div>

        <div className="flex items-center gap-2 text-[13px] text-muted-foreground sm:text-sm">
          <Sparkles className="h-4 w-4" />
          <span>Currently at {person.currentCompany}</span>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {intro.eyebrow}
        </p>

        {/* <h2 className="mt-3 max-w-[360px] text-[30px] font-semibold leading-[1.02] tracking-[-0.075em] sm:text-[36px] lg:text-[36px]">
          {intro.headline}
        </h2> 
        <p className="mt-5 max-w-[360px] text-[14px] leading-7 text-muted-foreground">
          {intro.description}
        </p> */ }

        <h2 className="mt-3 max-w-[360px] md:max-w-[500px] text-[30px] font-semibold leading-[1.02] tracking-[-0.075em] sm:text-[36px] lg:text-[36px]">
          {intro.headline}
        </h2>

        <p className="mt-5 max-w-[360px] md:max-w-[500px] text-[14px] leading-7 text-muted-foreground">
          {intro.description}
        </p>

      </div>

      {/* <div className="mt-4 grid grid-cols-2 gap-3">
        <Button variant="primary" onClick={getInTouch} className="h-10 gap-2 text-[13px]">
          <Send className="h-4 w-4" />
          Hire Me
        </Button>

        <Button
          variant="secondary"
          onClick={copyEmail}
          className="h-10 gap-2 text-[13px]"
        >
          <Copy className="h-4 w-4" />
          Copy Email
        </Button>
      </div> */}
      <div className="mt-4 grid grid-cols-2 gap-3 md:max-w-[360px]">
        <Button variant="primary" onClick={getInTouch} className="h-10 gap-2 text-[13px]">
          <Send className="h-4 w-4" />
          Hire Me
        </Button>

        <Button
          variant="secondary"
          onClick={copyEmail}
          className="h-10 gap-2 text-[13px]"
        >
          <Copy className="h-4 w-4" />
          Copy Email
        </Button>
      </div>


    </Card>
  );
}
