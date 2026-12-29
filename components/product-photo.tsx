import Image from "next/image";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/cn";

/**
 * Product photograph. Every listing has an image — no placeholder panels.
 * Optimised photos are only a few KB each, so they load eagerly: a catalogue
 * card must never sit as an empty grey box waiting for an intersection.
 */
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
      loading="eager"
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}
