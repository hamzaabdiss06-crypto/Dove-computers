import Image from "next/image";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/cn";

/** Product photograph. Every listing has an image — no placeholder panels. */
export function ProductPhoto({
  product,
  priority = false,
  sizes,
  className,
}: {
  product: Product;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={product.image}
      alt={product.imageAlt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}
