import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { CategoryId } from "@/data/catalog";
import { AnnouncementStrip, Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import {
  AccessoriesShowcase, BrandStrip, Catalogue, Categories, ClosingCta, Faq, FeaturedPhones, FloatingWhatsApp, Footer, ValueProposition,
} from "@/components/landing/Sections";

const title = "L&J Expertos en Telefonía Celular | Smartphones y accesorios";
const description = "Smartphones y accesorios de las marcas líderes con asesoría personalizada por WhatsApp y orientación para clientes internacionales.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const selectCategory = (id: CategoryId) => {
    setCategory(id);
    setQuery("");
    document.getElementById("catalogo")?.scrollIntoView({ block: "start" });
  };
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">Saltar al contenido</a>
      <AnnouncementStrip />
      <Header />
      <main id="contenido">
        <Hero />
        <Categories onSelect={selectCategory} />
        <FeaturedPhones />
        <Catalogue category={category} setCategory={setCategory} query={query} setQuery={setQuery} />
        <AccessoriesShowcase />
        <BrandStrip />
        <ValueProposition />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
