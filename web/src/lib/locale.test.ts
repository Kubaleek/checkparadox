import { describe, expect, it } from "vitest";
import { resolveLocale } from "@/lib/locale";

describe("resolveLocale", () => {
  it("prioritizes explicit query locale, then saved cookie", () => {
    expect(resolveLocale("en", "pl", "en-US")).toBe("pl");
    expect(resolveLocale("pl", "en", "pl-PL")).toBe("en");
    expect(resolveLocale("pl", null, "en-US")).toBe("pl");
  });

  it("detects supported locales from Accept-Language preferences", () => {
    expect(resolveLocale(null, null, "pl-PL,pl;q=0.9,en-US;q=0.8")).toBe("pl");
    expect(resolveLocale(null, null, "fr-FR, en-GB;q=0.9")).toBe("en");
    expect(resolveLocale(null, null, "de-DE, pl;q=0.7")).toBe("pl");
  });

  it("respects quality weights and ignores zero quality languages", () => {
    expect(resolveLocale(null, null, "en;q=0.5, pl;q=0.9")).toBe("pl");
    expect(resolveLocale(null, null, "pl;q=0, en;q=0.8")).toBe("en");
  });

  it("defaults to English for unsupported or missing preferences", () => {
    expect(resolveLocale(null, null, "fr-FR,de-DE")).toBe("en");
    expect(resolveLocale(null, null, null)).toBe("en");
  });
});
