import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, getCategory, type Product } from "@/lib/products";
import { cn } from "@/lib/cn";
import { ProductPhoto } from "@/components/product-photo";

export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col border border-ink-100 bg-white transition-colors duration-500 ease-smooth hover:border-ink-300",
        className,
      )}
    >
      <div className="relative overflow-hidden bg-[#f1f2f0]">
        <div className="relative aspect-[4/3]">
          <ProductPhoto
            product={product}
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.035]"
          />
        </div>

        {product.condition === "Refurbished (Ex-UK)" && (
          <span className="absolute left-3 top-3 bg-white/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500">
            Ex-UK
          </span>
        )}
        {product.wasPrice && product.price && (
          <span className="absolute right-3 top-3 bg-ink px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
            Save {formatPrice(product.wasPrice - product.price)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-ink-400">
          <span>{product.brand}</span>
          <span aria-hidden="true" className="h-2.5 w-px bg-ink-200" />
          <span>{getCategory(product.category)?.shortName ?? product.category}</span>
        </div>

        <h3 className="mt-2.5 font-display text-[16.5px] font-medium leading-snug tracking-[-0.01em] text-ink">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-ink-400">{product.tagline}</p>

        <div className="mt-4 flex items-end justify-between gap-3 pt-1">
          <div>
            <p className="font-display text-[17px] font-semibold tracking-[-0.01em] text-ink">
              {formatPrice(product.price)}
            </p>
            {product.wasPrice && (
              <p className="mt-0.5 text-[11.5px] text-ink-300 line-through">
                {formatPrice(product.wasPrice)}
              </p>
            )}
          </div>
          <span className="flex items-center gap-1.5 pb-1 text-[11px] text-ink-400">
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                product.availability === "in-stock" ? "bg-emerald-500" : "bg-ink-300",
              )}
            />
            {product.availability === "in-stock" ? "In stock" : "Confirm availability"}
          </span>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 hidden h-8 w-8 items-center justify-center border border-ink-200 text-ink opacity-0 transition-all duration-500 ease-smooth group-hover:opacity-100 sm:flex"
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </article>
  );
}
