import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="shell flex min-h-[60vh] flex-col justify-center py-20">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-display-lg text-ink">That page isn&apos;t here.</h1>
        <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-500">
          The link may be old or the product may have sold. Try the catalogue, or ask us directly and
          we will point you to what you need.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/products" className="btn-primary">
            Browse products
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-ghost">
            Contact the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
