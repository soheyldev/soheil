import Image from "next/image";
import type { PortfolioData } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { EducationCard } from "./EducationCard";
import { ExperienceCard } from "./ExperienceCard";



type Props = {
  data: PortfolioData;
};

export function AboutSection({ data }: Props) {
  return (
    <div className="space-y-4 animate-in fade-in duration-300 sm:space-y-5">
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
      {/* <section  id="skills">
          <SectionHeader label="Skills"/>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, index) => (
            <span
              key={index}
              className="rounded-full bg-secondary px-3 py-1 text-[13px] text-muted-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </section> */}
      
      <section  id="skills">
        <SectionHeader label="Skills"/>
        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-full border border-border bg-secondary px-3 py-1 text-[13px] text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </Card>
      </section>



      <section id="experiences">
        <SectionHeader label="Experience" />
        <div className="grid gap-4 sm:grid-cols-2">
          {data.experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </section>


      <section id="educations">
        <SectionHeader label="Education" />
        <div className="grid gap-4 sm:grid-cols-2">
          {data.educations.map((education) => (
            <EducationCard key={education.title} education={education} />
          ))}
        </div>
      </section>


      <section  id="hobbies">
          <SectionHeader label="Hobbies"/>
        <div className="flex flex-wrap gap-2">
          {data.hobbies.map((hobby, index) => (
            <span
              key={index}
              className="rounded-full bg-secondary px-3 py-1 text-[13px] text-muted-foreground"
            >
              {hobby}
            </span>
          ))}
        </div>
      </section>

      {/* ToDo: Add certificate section */}
      {/* ToDo: Add work experience section */}

    </div>
    
  );
}
