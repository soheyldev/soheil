import type { Product } from "@/types/portfolio";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";

type Props = {
  products: Product[];
};

export function ProductsSection({ products }: Props) {
  return (
    <section id="products">
      <SectionHeader label="Digital Products" />
      <div className="grid gap-4 sm:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.title} product={product} />
        ))}
      </div>
    </section>
  );
}
