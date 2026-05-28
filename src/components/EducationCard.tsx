import type { Education } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";

type Props = {
  education: Education;
};

export function EducationCard({ education }: Props) {
  return (
    <Card className="p-5 ">
      <div className="flex items-start justify-between gap-4">
        <div>
          {education.badge ? (
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-muted-foreground">
              {education.badge}
            </span>
          ) : null}

          <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.03em]">
            {education.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {education.description}
          </p>
        </div>
      </div>
    </Card>

  );
}
