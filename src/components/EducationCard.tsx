import type { Education } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";

type Props = {
  education: Education;
};

export function EducationCard({ education }: Props) {
  return (
    <Card className="px-4 pt-2 pb-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          {/* <div className="flex gap-2 justify-around">
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-muted-foreground">
              {education.degree}
            </span>
            
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-muted-foreground">
              {education.year}
            </span>
            
            <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-muted-foreground">
              {education.average}
            </span>
          </div> */}
          <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.03em]">
            {education.title}
          </h3>
          <p className="mt-2 text-sm leading-6">
            {education.university}
          </p>

          <p className="mt-2 text-sm leading-4 text-muted-foreground">
            {education.description}
          </p>
          <div className="mt-5 flex justify-between text-[13px] text-muted-foreground mx-3">
            <span>{education.degree}</span>
            <span>•</span>
            <span>{education.year}</span>
            <span>•</span>
            <span>{education.average}</span>
          </div>
        </div>
      </div>
    </Card>

  );
}
