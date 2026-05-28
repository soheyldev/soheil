import { HomeShell } from "@/components/HomeShell";
import { portfolioData } from "@/data/portfolio";

export default function Page() {
  return <HomeShell data={portfolioData} />;
}