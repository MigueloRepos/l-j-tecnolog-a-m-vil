import heroImg from "@/assets/hero-phones.jpg";
import { trustItems } from "@/data/site";
import { Check } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { Container } from "./Section";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-ice">
      <Container className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr]">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-background px-3 py-1 text-xs font-semibold text-navy">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" /> Smartphones y accesorios
          </p>
          <h1 id="hero-title" className="mt-6 text-4xl font-extrabold leading-[1.05] text-navy sm:text-5xl lg:text-6xl">
            La tecnología que buscas. <span className="text-graphite/70">La experiencia que mereces.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            En L&amp;J te ayudamos a encontrar el smartphone o accesorio ideal, con asesoría directa por WhatsApp y orientación para clientes en distintos países.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#catalogo" className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              Explorar productos
            </a>
            <WhatsAppButton variant="primary" className="px-6">Consultar por WhatsApp</WhatsAppButton>
          </div>
        </div>
        <div className="relative animate-rise [animation-delay:120ms]">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-cyan" aria-hidden="true" />
          <img
            src={heroImg}
            alt="Dos smartphones de gama alta sobre un fondo azul claro"
            width={1448}
            height={1086}
            fetchPriority="high"
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft"
          />
        </div>
      </Container>
      <div className="border-t border-border bg-background">
        <Container>
          <ul aria-label="Por qué elegirnos" className="grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((t) => (
              <li key={t.title} className="flex gap-3">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-cyan text-navy" aria-hidden="true"><Check className="size-4" /></span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-navy">{t.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
