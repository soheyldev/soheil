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

  return (
    <Card className="overflow-hidden p-5 sm:p-6 lg:sticky lg:top-8">
      <div className="flex items-center gap-4">
        <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full border border-border bg-muted">
          <Image
            src={person.avatar}
            alt={person.name}
            fill
            sizes="72px"
            className="object-cover"
            priority
          />
        </div>

        <div className="min-w-0">
          <h1 className="text-[28px] font-semibold leading-none tracking-[-0.06em] sm:text-[34px]">
            {person.name}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {person.title}
          </p>
        </div>
      </div>

      <div className="mt-7 space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{person.location}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Sparkles className="h-4 w-4" />
          <span>Currently at {person.currentCompany}</span>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {intro.eyebrow}
        </p>

        <h2 className="mt-3 max-w-[420px] text-[30px] font-semibold leading-[1.04] tracking-[-0.065em] sm:text-[40px] lg:text-[42px]">
          {intro.headline}
        </h2>

        <p className="mt-4 max-w-[460px] text-[15px] leading-7 text-muted-foreground">
          {intro.description}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <Button variant="primary" onClick={copyEmail} className="gap-2">
          <Send className="h-4 w-4" />
          Hire Me
        </Button>

        <Button variant="secondary" onClick={copyEmail} className="gap-2">
          <Copy className="h-4 w-4" />
          Copy Email
        </Button>
      </div>

      <div className="mt-5 rounded-[1rem] bg-secondary px-4 py-3">
        <p className="text-sm text-muted-foreground">
          {person.availability}
        </p>
      </div>
    </Card>
  );
}
