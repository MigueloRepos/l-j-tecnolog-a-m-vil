import { Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/data/site";
import { isWhatsAppConfigured } from "@/config/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";
import { Container } from "./Section";

export function AnnouncementStrip() {
  return (
    <div className="bg-navy text-primary-foreground">
      <Container className="py-2 text-center text-xs font-medium sm:text-sm">
        Asesoría personalizada por WhatsApp · Consulta disponibilidad y opciones para tu país
        {!isWhatsAppConfigured() && <span className="ml-2 inline-block whitespace-nowrap rounded bg-brand px-1.5 py-0.5 text-[11px] text-brand-foreground">Número de WhatsApp pendiente</span>}
      </Container>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-4 py-3">
        <a href="#inicio" className="rounded-lg focus-visible:outline-2 focus-visible:outline-ring">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm font-medium text-graphite/80 transition-colors hover:text-navy">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <WhatsAppButton className="hidden sm:inline-flex" ariaLabel="Escribir por WhatsApp">WhatsApp</WhatsAppButton>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button className="grid min-h-11 min-w-11 place-items-center rounded-full border border-border text-navy lg:hidden" aria-label="Abrir menú">
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <SheetHeader><SheetTitle className="text-left text-navy">Menú</SheetTitle></SheetHeader>
              <nav aria-label="Móvil" className="px-4">
                <ul className="flex flex-col">
                  {navLinks.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-border py-3.5 text-base font-medium text-graphite">{l.label}</a>
                    </li>
                  ))}
                </ul>
                <WhatsAppButton className="mt-6 w-full">Consultar por WhatsApp</WhatsAppButton>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
