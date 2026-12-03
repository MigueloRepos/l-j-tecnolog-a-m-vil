/**
 * LOGO PLACEHOLDER — replace with the official L&J logo.
 * Upload the logo, then render it here as <img src={logo.url} alt="L&J Expertos en Telefonía Celular" />
 * without recoloring or distorting it (keep its original aspect ratio).
 */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="L&J Expertos en Telefonía Celular">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl border-2 border-dashed border-brand font-display text-sm font-extrabold text-brand"
        title="Espacio para el logotipo oficial"
      >
        L&amp;J
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-base font-extrabold ${inverted ? "text-primary-foreground" : "text-navy"}`}>L&amp;J</span>
        <span className={`block text-[11px] font-medium ${inverted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
          Expertos en Telefonía Celular
        </span>
      </span>
    </span>
  );
}
