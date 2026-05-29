import type { Experience } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";

type Props = {
  experience: Experience;
};

export function ExperienceCard ({ experience }: Props) {
  return (
    // <Card className="p-5 ">
    //   <div className="flex items-start justify-between gap-4">
    //     <div>
    //       <div className="flex gap-2 justify-around">
    //         <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-muted-foreground">
    //           {experience.from}
    //         </span>
            
    //         <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-muted-foreground">
    //           {experience.to}
    //         </span>
    //       </div>
    //       <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.03em]">
    //         {experience.title}
    //       </h3>

    //       <p className="mt-2 text-sm leading-6 text-muted-foreground">
    //         {experience.company}
    //       </p>
    //     </div>
    //   </div>
    // </Card>
<Card className="px-4 pt-2 pb-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="mt-3 text-[18px] font-semibold tracking-[-0.03em]">
            {experience.title}
          </h3>
          <p className="mt-2 text-sm leading-6">
            {experience.company}
          </p>

          <p className="mt-2 text-sm leading-4 text-muted-foreground">
            {experience.detail}
          </p>
          <div className="mt-5 flex flex-row justify-between text-[13px] text-muted-foreground mx-5">
            <span>{experience.from}</span>
            <span>•</span>
            <span>{experience.to}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
