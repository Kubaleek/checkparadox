type IndexingEnvironment = Readonly<{
  nodeEnv?: string;
  vercelEnv?: string;
}>;

export function isSearchIndexingAllowed({
  nodeEnv = process.env.NODE_ENV,
  vercelEnv = process.env.VERCEL_ENV,
}: IndexingEnvironment = {}): boolean {
  return nodeEnv === "production" && vercelEnv !== "preview";
}

export function shouldDisallowCrawlerAccess(nodeEnv = process.env.NODE_ENV): boolean {
  return nodeEnv !== "production";
}
