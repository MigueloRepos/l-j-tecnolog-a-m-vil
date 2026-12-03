import { describe, expect, it } from "vitest";
import { buildWhatsAppLink, isWhatsAppConfigured } from "@/config/whatsapp";

describe("WhatsApp links", () => {
  it("rejects the placeholder and numbers with + or spaces", () => {
    expect(isWhatsAppConfigured("REPLACE_WITH_COUNTRY_CODE_AND_NUMBER")).toBe(false);
    expect(isWhatsAppConfigured("+52 55 1234 5678")).toBe(false);
    expect(isWhatsAppConfigured("5215512345678")).toBe(true);
  });
  it("uses the number and URL-encodes the message", () => {
    expect(buildWhatsAppLink("Hola & adiós", "5215512345678")).toBe(
      "https://wa.me/5215512345678?text=Hola%20%26%20adi%C3%B3s",
    );
  });
  it("never invents a number while unconfigured", () => {
    expect(buildWhatsAppLink("Hola", "REPLACE_WITH_COUNTRY_CODE_AND_NUMBER")).toBe(
      "https://wa.me/?text=Hola",
    );
  });
});
