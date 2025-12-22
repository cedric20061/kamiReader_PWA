// src/utils/mapScraperManga.ts
import { CatalogManga } from "@/types/dbSchema";

export const mapScraperManga = (
  raw: Record<string, any>,
  platform: string
): CatalogManga => ({
  id: raw.url ?? crypto.randomUUID(),
  title: raw.title ?? "",
  cover: raw.image ?? "",
  genres: raw.genres ?? [],
  sourceUrl: raw.url ?? "",
  platform,
});
