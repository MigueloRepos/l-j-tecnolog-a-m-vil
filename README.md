# L&J Tecnología Móvil

Create a polished responsive Spanish-language landing page for L&J Expertos en Telefonía Celular, an international mobile-phone and accessories seller whose primary sales channel is WhatsApp.

Brand identity: electric blue #00A7E7, deep navy #093E62, white #FFFFFF, ice blue #F2F8FC, pale cyan #D9F1FC, graphite blue #172B3A. Use premium minimal technology-commerce art direction, Manrope/Inter typography, generous whitespace, crisp editorial headings, restrained shadows, refined rounded cards, subtle motion, excellent accessibility and contrast. Original design inspired by the broad conversion principles of Acquisition.com (strong hero, clear value proposition, trust signals, category/product sections, objection handling and repeated CTAs), but do not copy its exact layout, text, assets or branding.

Use the supplied L&J logo asset if available in project attachments; preserve it faithfully without redrawing, distorting or recoloring it. If the asset is unavailable, create a clear logo placeholder and tell me where to replace it.

Sections: slim announcement strip; sticky responsive header with Inicio, Smartphones, Accesorios, Marcas, Nosotros, FAQ and WhatsApp CTA; hero headline "La tecnología que buscas. La experiencia que mereces." with short copy, CTAs "Explorar productos" and "Consultar por WhatsApp", premium smartphone imagery; trust strip (variedad, asesoría, consulta por WhatsApp, orientación internacional; no fake numbers); category tiles (Smartphones, Audio, Cargadores y cables, Smartwatches, Fundas y protección, Otros accesorios); featured sample product cards for iPhone, Samsung Galaxy, Xiaomi/Redmi, Google Pixel and OPPO; accessories showcase; brand strip; L&J value proposition; FAQ accordion; closing CTA; footer.

Products are illustrative samples only. Show price and availability as "Consultar disponibilidad"; do not invent stock, prices, testimonials, awards, guarantees, delivery terms, payment methods or business statistics. FAQ must explain that destinations, shipping, payment methods, warranty and returns are confirmed individually before order.

WhatsApp: central configurable constant WHATSAPP_NUMBER = "REPLACE_WITH_COUNTRY_CODE_AND_NUMBER" and helper generating wa.me links with URL-encoded contextual messages. Show placeholder until actual number is supplied; never fabricate one. Explain digits only, country code included, no plus sign or spaces. All CTAs and product enquiries use this helper.

Functionality: smooth anchor navigation; accessible mobile menu; working category filter/search for demo catalogue; contextual WhatsApp links on product cards; accessible FAQ accordion; floating WhatsApp CTA not obstructing mobile content; responsive desktop/tablet/mobile; semantic HTML, keyboard focus, alt text, reduced-motion support; SEO title, meta description and Open Graph; optimized images and lazy loading below fold; reusable React components and data separated from presentation.

Use Lovable's default React + TypeScript + Tailwind stack. Do not add database, backend, authentication, checkout, payments, Supabase or fake admin UI in this first phase. Structure catalogue data for future admin integration. All customer-facing text in Spanish. Implement complete first version, run build/type checks and fix issues.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/601085f7-5712-400f-9148-23f143eb1d0d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
