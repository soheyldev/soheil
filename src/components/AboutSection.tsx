import Image from "next/image";
import type { PortfolioData } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/SectionHeader";

type Props = {
  data: PortfolioData;
};

export function AboutSection({ data }: Props) {
  return (
    <section id="about">
      <SectionHeader label="About Me" />

      <Card className="overflow-hidden">
        <div className="relative aspect-[16/10] bg-muted sm:aspect-[16/8]">
          <Image
            src={data.person.profileImage}
            alt={data.person.name}
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className="object-cover"
          />
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {data.about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[15px] leading-7 text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Card>
    </section>
  );
}
