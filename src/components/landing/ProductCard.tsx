import { Smartphone } from "lucide-react";
import { categoryName, type Product } from "@/data/catalog";
import { productEnquiryMessage } from "@/config/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CategoryIcon } from "./CategoryIcon";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col rounded-3xl border border-border bg-card p-5 transition-shadow hover:shadow-soft">
      <div className="grid aspect-[4/3] place-items-center rounded-2xl bg-linear-to-br from-ice to-cyan text-navy" aria-hidden="true">
        {product.categoryId === "smartphones" ? (
          <Smartphone className="size-14 stroke-[1.25] transition-transform duration-500 group-hover:-translate-y-1" />
        ) : (
          <CategoryIcon icon={product.categoryId} className="size-14 stroke-[1.25] transition-transform duration-500 group-hover:-translate-y-1" />
        )}
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-navy/70">{product.brand} · {categoryName(product.categoryId)}</p>
      <h3 className="mt-1.5 text-lg font-bold text-navy">{product.name}</h3>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {product.highlights.map((h) => (
          <li key={h} className="rounded-full bg-ice px-2.5 py-1 text-xs text-graphite">{h}</li>
        ))}
      </ul>
      <p className="mt-4 text-sm font-semibold text-graphite">Consultar disponibilidad</p>
      <div className="mt-auto pt-4">
        <WhatsAppButton
          variant="outline"
          className="w-full"
          message={productEnquiryMessage(product.name)}
          ariaLabel={`Consultar ${product.name} por WhatsApp`}
        >
          Consultar
        </WhatsAppButton>
      </div>
    </article>
  );
}
