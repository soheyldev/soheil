import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  return (
    <a href={product.href} className="group block">
      <Card className="p-5 transition-all duration-300 ease-[var(--ease-subtle)] hover:-translate-y-1 hover:border-foreground/20">
        <div className="flex items-start justify-between gap-4">
          <div>
            {product.badge ? (
              <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-[12px] font-medium text-muted-foreground">
                {product.badge}
              </span>
            ) : null}

            <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.03em]">
              {product.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {product.description}
            </p>
          </div>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary transition-all duration-300 ease-[var(--ease-subtle)] group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
      </Card>
    </a>
  );
}
