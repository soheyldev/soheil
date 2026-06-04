"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/SectionHeader";
import type { PortfolioData } from "@/types/portfolio";

type Props = {
  data: PortfolioData;
};

export function ContactSection({ data }: Props) {
  const [loading, setLoading] = useState(false);

  // function handleSubmit(event: FormEvent<HTMLFormElement>) {
  //   event.preventDefault();
  //   setLoading(true);

  //   setTimeout(() => {
  //     setLoading(false);
  //     toast.success("Inquiry sent successfully");
  //     // event.currentTarget.reset();
  //     (event.currentTarget as HTMLFormElement).reset();
  //   }, 800);
  // }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;

  setLoading(true);

  await new Promise((r) => setTimeout(r, 800));

  setLoading(false);
  toast.success("Inquiry sent successfully");
  form.reset();
}

  return (
    <section id="contact">
      <SectionHeader label="Contact" />

      <Card className="p-5 sm:p-6">
        <h2 className="text-[26px] font-semibold tracking-[-0.05em]">
          {data.contact.title}
        </h2>

        <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
          {data.contact.description}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              name="name"
              placeholder="Your name"
              className="h-12 rounded-[1rem] border border-border bg-secondary px-4 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-foreground/30 focus:bg-card"
            />

            <input
              required
              type="email"
              name="email"
              placeholder="Email address"
              className="h-12 rounded-[1rem] border border-border bg-secondary px-4 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-foreground/30 focus:bg-card"
            />
          </div>

          <textarea
            required
            name="message"
            placeholder="Tell me about your project"
            rows={5}
            className="w-full resize-none rounded-[1rem] border border-border bg-secondary px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-foreground/30 focus:bg-card"
          />

          <Button
            type="submit"
            variant="primary"
            className="w-full gap-2 sm:w-auto"
            disabled={loading}
          >
            <Send className="h-4 w-4" />
            {loading ? "Sending..." : "Send Inquiry"}
          </Button>
        </form>
      </Card>
    </section>
  );
}
