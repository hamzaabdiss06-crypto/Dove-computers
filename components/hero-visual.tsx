import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, getProduct } from "@/lib/products";

/**
 * Hero product spotlight: a real photograph of stock the shop carries, linking
 * straight through to that product. No WebGL, no placeholder illustration.
 */
export function HeroVisual() {
  const product = getProduct("hp-elitebook-640-g10-core-i5");

  if (!product) return null;

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -bottom-10 h-40 bg-[radial-gradient(ellipse_at_center,rgba(31,94,255,0.20),rgba(31,94,255,0)_70%)]"
      />

      <Link
        href={`/products/${product.slug}`}
        className="group relative block border border-white/12 bg-[#f2f3f1] p-5 sm:p-7"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 92vw, 560px"
            className="object-contain transition-transform duration-700 ease-smooth group-hover:scale-[1.035]"
          />
        </div>
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-ink text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </Link>

      <div className="flex items-center justify-between gap-4 border border-t-0 border-white/12 px-4 py-3.5">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] font-medium text-white/85">{product.name}</p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-white/35">
            In the shop · Nairobi CBD
          </p>
        </div>
        <p className="shrink-0 font-display text-[15px] font-semibold text-white">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
}
