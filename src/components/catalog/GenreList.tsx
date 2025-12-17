"use client"
import { useLocale } from "@/lib/LocalContent"
import { getTranslations } from "@/lib/i18n"
import { Sparkles } from "lucide-react"

export function GenreList() {
  const { locale } = useLocale()
  const t = getTranslations(locale)

  const genres = [
    { key: "action", label: t.action, count: 1234 },
    { key: "romance", label: t.romance, count: 987 },
    { key: "comedy", label: t.comedy, count: 756 },
    { key: "drama", label: t.drama, count: 654 },
    { key: "fantasy", label: t.fantasy, count: 1432 },
    { key: "horror", label: t.horror, count: 432 },
    { key: "mystery", label: t.mystery, count: 543 },
    { key: "sliceOfLife", label: t.sliceOfLife, count: 678 },
    { key: "sciFi", label: t.sciFi, count: 876 },
    { key: "adventure", label: t.adventure, count: 965 },
    { key: "psychological", label: t.psychological, count: 345 },
    { key: "supernatural", label: t.supernatural, count: 789 },
  ]

  return (
    <section>
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="h-6 w-6 text-accent" />
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">{t.genres}</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {genres.map((genre) => (
          <button
            key={genre.key}
            className="group relative overflow-hidden rounded-lg border border-border bg-card hover:bg-accent/10 hover:border-accent transition-all duration-300 p-4"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="font-semibold text-foreground group-hover:text-accent transition-colors">
                {genre.label}
              </span>
              <span className="text-xs text-muted-foreground">{genre.count} series</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
