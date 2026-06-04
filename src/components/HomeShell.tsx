"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroCard } from "@/components/HeroCard";
import { Navbar, type PortfolioTab } from "@/components/Navbar";
import { ProductsSection } from "@/components/ProductsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/ui/Card";
import type { PortfolioData } from "@/types/portfolio";

type Props = {
  data: PortfolioData;
};

export function HomeShell({ data }: Props) {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("home");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(data.person.email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Could not copy email");
    }
  }

  const content = useMemo(() => {
    // if (activeTab === "projects") {
    //   return (
    //     <div className="animate-in fade-in duration-300">
    //       <ProjectsSection projects={data.projects} />
    //     </div>
    //   );
    // }

    // if (activeTab === "products") {
    //   return (
    //     <div className="animate-in fade-in duration-300">
    //       <ProductsSection products={data.products} />
    //     </div>
    //   );
    // }

    if (activeTab === "about") {
      return (
        <div className="space-y-4 animate-in fade-in duration-300 sm:space-y-5">
          <AboutSection data={data} />
          {/* <ContactSection data={data} /> */}
        </div>
      );
    }

    return (
      <div className="space-y-4 animate-in fade-in duration-300 sm:space-y-5">
        <section>
          <SectionHeader label="Overview"/>

          <Card className="p-5 sm:p-6">
            <p className="max-w-[640px] text-[14px] leading-7 text-muted-foreground sm:text-[15px]">
              {data.home.about}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[1rem] bg-secondary p-4">
                <p className="text-[22px] font-semibold tracking-[-0.05em]">
                  {data.home.experience}
                </p>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Years experience
                </p>
              </div>

              <div className="rounded-[1rem] bg-secondary p-4">
                <p className="text-[22px] font-semibold tracking-[-0.05em]">
                  {data.home.deliveredProject}
                </p>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Delivered projects
                </p>
              </div>

              <div className="rounded-[1rem] bg-secondary p-4">
                <p className="text-[22px] font-semibold tracking-[-0.05em]">
                  {data.home.productFocused}
                </p>
                <p className="mt-1 text-[13px] text-muted-foreground">
                  Product focused
                </p>
              </div>
            </div>
          </Card>
        </section>

        <ContactSection data={data} />
      </div>
    );
  }, [activeTab, data]);

  return (
    <main className="min-h-screen">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onHireClick={copyEmail}
      />

      <div
        className="
          mx-auto grid w-full max-w-[1080px] gap-4 px-4 pb-5
          sm:gap-5 sm:px-6 sm:pb-8
          lg:grid-cols-[370px_1fr] lg:gap-5 lg:px-8
        "
      >
        <aside>
          <HeroCard data={data} />
        </aside>

        <div className="min-w-0 space-y-4 sm:space-y-5 ">
          {content}
          <Footer data={data} />
        </div>
      </div>
    </main>
  );
}
