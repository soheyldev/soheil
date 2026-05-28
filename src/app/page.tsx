import { portfolioData } from "@/data/portfolio";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroCard } from "@/components/HeroCard";
import { ProductsSection } from "@/components/ProductsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <ThemeToggle />

      <div className="mx-auto grid w-full max-w-[1180px] gap-5 px-4 py-5 sm:px-6 sm:py-8 lg:grid-cols-[420px_1fr] lg:gap-6 lg:px-8">
        <aside>
          <HeroCard data={portfolioData} />
        </aside>

        <div className="space-y-5">
          <ProjectsSection projects={portfolioData.projects} />
          <ProductsSection products={portfolioData.products} />
          <AboutSection data={portfolioData} />
          <ContactSection data={portfolioData} />
          <Footer data={portfolioData} />
        </div>
      </div>
    </main>
  );
}
