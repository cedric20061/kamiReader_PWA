"use client"

import { useLocale } from "@/lib/LocalContent"
import { getTranslations } from "@/lib/i18n"
import { TrendingUp } from "lucide-react"
import { MangaCard } from "./MangaCard"

const popularMangas = [
  {
    id: "1",
    title: "Tokyo Shadows",
    author: "Akira Tanaka",
    coverUrl: "/tokyo-cyberpunk-manga-cover.jpg",
    genres: ["action", "sciFi"],
    rating: 4.8,
    chapters: 156,
    views: "2.3M",
    likes: "145K",
    status: "ongoing",
  },
  {
    id: "2",
    title: "Love in Seoul",
    author: "Min-ji Park",
    coverUrl: "/romantic-seoul-webtoon-cover.jpg",
    genres: ["romance", "sliceOfLife"],
    rating: 4.6,
    chapters: 89,
    views: "1.8M",
    likes: "98K",
    status: "ongoing",
  },
  {
    id: "3",
    title: "Dragon's Legacy",
    author: "Yuki Matsumoto",
    coverUrl: "/dragon-fantasy-manga-cover.jpg",
    genres: ["fantasy", "action"],
    rating: 4.9,
    chapters: 234,
    views: "5.1M",
    likes: "287K",
    status: "ongoing",
  },
  {
    id: "4",
    title: "Mystery Café",
    author: "Sophie Laurent",
    coverUrl: "/cozy-mystery-cafe-manga-cover.jpg",
    genres: ["mystery", "comedy"],
    rating: 4.5,
    chapters: 67,
    views: "980K",
    likes: "67K",
    status: "ongoing",
  },
  {
    id: "5",
    title: "Shadow Hunter",
    author: "Ryu Nakamura",
    coverUrl: "/dark-hunter-action-manga-cover.jpg",
    genres: ["action", "horror"],
    rating: 4.7,
    chapters: 189,
    views: "3.2M",
    likes: "189K",
    status: "ongoing",
  },
  {
    id: "6",
    title: "School Days",
    author: "Hana Suzuki",
    coverUrl: "/school-life-manga-cover.jpg",
    genres: ["sliceOfLife", "comedy"],
    rating: 4.4,
    chapters: 45,
    views: "750K",
    likes: "54K",
    status: "ongoing",
  },
]

export function PopularSeries() {
  const { locale } = useLocale()
  const t = getTranslations(locale)

  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="h-6 w-6 text-accent" />
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">{t.popularSeries}</h2>
          <p className="text-sm text-muted-foreground mt-1">{t.popularSeriesDescription}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {popularMangas.map((manga) => (
          <MangaCard key={manga.id} manga={manga} />
        ))}
      </div>
    </section>
  )
}
