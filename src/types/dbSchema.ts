// src/types/catalogManga.ts
export interface CatalogManga {
  id: string;            // hash ou slug dérivé de l’URL
  title: string;
  cover: string;
  genres: string[];
  sourceUrl: string;
  platform: string;
}
