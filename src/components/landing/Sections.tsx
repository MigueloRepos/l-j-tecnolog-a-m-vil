import { ArrowRight, Search } from "lucide-react";
import accessoriesImg from "@/assets/accessories.jpg";
import { brands, categories, filterProducts, products, type CategoryId } from "@/data/catalog";
import { faqs, valuePoints } from "@/data/site";
import { categoryEnquiryMessage, isWhatsAppConfigured } from "@/config/whatsapp";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "./Section";
import { ProductCard } from "./ProductCard";
import { CategoryIcon } from "./CategoryIcon";
import { WhatsAppButton } from "./WhatsAppButton";
import { Logo } from "./Logo";
import { navLinks } from "@/data/site";

export function Categories({ onSelect }: { onSelect: (id: CategoryId) => void }) {
  return (
    <section aria-labelledby="cat-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="cat-title" eyebrow="Categorías" title="Todo para tu móvil, en un solo lugar" text="Elige una categoría para ver ejemplos de nuestro catálogo." />
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect(c.id)}
                className="group flex h-full w-full items-start gap-4 rounded-3xl border border-border bg-card p-6 text-left transition-all hover:border-brand/50 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyan text-navy"><CategoryIcon icon={c.id} className="size-6" /></span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 font-display text-lg font-bold text-navy">
                    {c.name}
                    <ArrowRight className="size-4 shrink-0 text-navy/50 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{c.description}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function FeaturedPhones() {
  const featured = products.filter((p) => p.featured);
  return (
    <section id="smartphones" aria-labelledby="phones-title" className="bg-ice py-20 md:py-28">
      <Container>
        <SectionHeading id="phones-title" eyebrow="Smartphones destacados" title="Las marcas que más se buscan" text="Ejemplos ilustrativos. Modelos, precios y disponibilidad se confirman por WhatsApp." />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Container>
    </section>
  );
}

export function Catalogue({ category, setCategory, query, setQuery }: { category: CategoryId | "all"; setCategory: (c: CategoryId | "all") => void; query: string; setQuery: (q: string) => void }) {
  const results = filterProducts(products, category, query);
  const chips: { id: CategoryId | "all"; name: string }[] = [{ id: "all", name: "Todos" }, ...categories];
  return (
    <section id="catalogo" aria-labelledby="catalog-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="catalog-title" eyebrow="Catálogo de muestra" title="Encuentra lo que necesitas" />
        <div className="mt-10 flex flex-col gap-4">
          <label className="relative block max-w-md">
            <span className="sr-only">Buscar productos</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por producto o marca…"
              className="h-12 w-full rounded-full border border-input bg-background pl-11 pr-4 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </label>
          <div role="group" aria-label="Filtrar por categoría" className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={category === c.id}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                  category === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-graphite hover:border-primary/40",
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">{results.length} {results.length === 1 ? "resultado" : "resultados"}</p>
        {results.length ? (
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="mt-4 rounded-3xl border border-dashed border-border p-10 text-center">
            <p className="font-display text-lg font-bold text-navy">No encontramos ese producto en el catálogo de muestra</p>
            <p className="mt-2 text-sm text-muted-foreground">Pregúntanos directamente: es posible que podamos ayudarte.</p>
            <WhatsAppButton className="mt-5" message={`Hola L&J, busco: ${query}. ¿Lo tienen disponible?`}>Preguntar por WhatsApp</WhatsAppButton>
          </div>
        )}
      </Container>
    </section>
  );
}

export function AccessoriesShowcase() {
  const items = ["Audífonos y bocinas", "Cargadores y cables", "Smartwatches", "Fundas y micas", "Power banks y soportes"];
  return (
    <section id="accesorios" aria-labelledby="acc-title" className="bg-navy py-20 text-primary-foreground md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <img src={accessoriesImg} alt="Audífonos inalámbricos, cable, cargador, smartwatch y funda sobre fondo azul claro" width={1448} height={1086} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Accesorios</p>
          <h2 id="acc-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">Complementa tu equipo</h2>
          <p className="mt-4 leading-relaxed text-primary-foreground/80">Accesorios para proteger, cargar y aprovechar al máximo tu smartphone. Dinos tu modelo y te recomendamos opciones compatibles.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {items.map((i) => (
              <li key={i} className="flex items-center gap-3 rounded-2xl border border-primary-foreground/15 px-4 py-3 text-sm font-medium">
                <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />{i}
              </li>
            ))}
          </ul>
          <WhatsAppButton variant="brand" className="mt-8" message={categoryEnquiryMessage("accesorios compatibles con mi equipo")}>Consultar accesorios</WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}

export function BrandStrip() {
  return (
    <section id="marcas" aria-labelledby="brands-title" className="border-b border-border py-16">
      <Container>
        <h2 id="brands-title" className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Marcas que puedes consultar</h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brands.map((b) => <li key={b} className="font-display text-xl font-extrabold text-navy/70 sm:text-2xl">{b}</li>)}
        </ul>
        <p className="mt-6 text-center text-xs text-muted-foreground">Las marcas mencionadas pertenecen a sus respectivos titulares.</p>
      </Container>
    </section>
  );
}

export function ValueProposition() {
  return (
    <section id="nosotros" aria-labelledby="value-title" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading id="value-title" eyebrow="Nosotros" title="Expertos en telefonía celular, cerca de ti por WhatsApp" text="En L&J creemos que comprar tecnología debe ser simple. Por eso cada consulta se atiende de forma personal, con información clara antes de cualquier decisión." />
        <div className="grid gap-4 sm:grid-cols-2">
          {valuePoints.map((v, i) => (
            <div key={v.title} className="rounded-3xl bg-ice p-6">
              <p className="font-display text-sm font-bold text-navy/60">0{i + 1}</p>
              <h3 className="mt-3 text-lg font-bold text-navy">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ice py-20 md:py-28">
      <Container className="max-w-3xl">
        <SectionHeading id="faq-title" center eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" text="Destinos, envíos, métodos de pago, garantía y devoluciones se confirman contigo de forma individual antes de cada pedido." />
        <Accordion type="single" collapsible className="mt-10 rounded-3xl bg-background px-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`}>
              <AccordionTrigger className="text-left font-display text-base font-bold text-navy">{f.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}

export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className="py-20 md:py-28">
      <Container>
        <div className="rounded-[2.5rem] bg-linear-to-br from-navy to-graphite px-6 py-14 text-center text-primary-foreground sm:px-12 md:py-20">
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-extrabold sm:text-5xl">¿Listo para encontrar tu próximo equipo?</h2>
          <p className="mx-auto mt-5 max-w-xl text-primary-foreground/80">Escríbenos por WhatsApp, cuéntanos qué buscas y desde dónde nos escribes. Te orientamos sin compromiso.</p>
          <WhatsAppButton variant="brand" className="mt-8 px-7">Consultar por WhatsApp</WhatsAppButton>
          {!isWhatsAppConfigured() && <p className="mt-4 text-xs text-primary-foreground/70">Número de WhatsApp pendiente de configurar.</p>}
        </div>
      </Container>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background pb-24 pt-14 sm:pb-14">
      <Container className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">Smartphones y accesorios con asesoría personalizada por WhatsApp para clientes internacionales.</p>
        </div>
        <nav aria-label="Pie de página">
          <p className="font-display text-sm font-bold text-navy">Navegación</p>
          <ul className="mt-3 space-y-2">
            {navLinks.map((l) => <li key={l.href}><a href={l.href} className="text-sm text-muted-foreground hover:text-navy">{l.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-display text-sm font-bold text-navy">Contacto</p>
          <WhatsAppButton variant="outline" className="mt-3">WhatsApp</WhatsAppButton>
        </div>
      </Container>
      <Container className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} L&amp;J Expertos en Telefonía Celular. Productos mostrados con fines ilustrativos.
      </Container>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <WhatsAppButton
      ariaLabel="Consultar por WhatsApp"
      variant="primary"
      className="fixed bottom-4 right-4 z-30 size-14 px-0 shadow-soft sm:size-auto sm:px-5"
    >
      <span className="hidden sm:inline">Consultar</span>
    </WhatsAppButton>
  );
}
