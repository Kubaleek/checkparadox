import { describe, expect, it } from "vitest";
import { isSearchIndexingAllowed, shouldDisallowCrawlerAccess } from "./indexing";

describe("search indexing policy", () => {
  it("allows indexing on production deployments", () => {
    expect(isSearchIndexingAllowed({ nodeEnv: "production", vercelEnv: "production" })).toBe(true);
    expect(shouldDisallowCrawlerAccess("production")).toBe(false);
  });

  it("adds noindex to production-mode Vercel previews without blocking crawlers", () => {
    expect(isSearchIndexingAllowed({ nodeEnv: "production", vercelEnv: "preview" })).toBe(false);
    expect(shouldDisallowCrawlerAccess("production")).toBe(false);
  });

  it("blocks crawlers in local and non-production environments", () => {
    expect(isSearchIndexingAllowed({ nodeEnv: "development", vercelEnv: "development" })).toBe(false);
    expect(shouldDisallowCrawlerAccess("development")).toBe(true);
  });
});
