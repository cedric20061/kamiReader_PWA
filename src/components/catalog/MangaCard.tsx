"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Star, Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/lib/LocalContent"
import { getTranslations } from "@/lib/i18n"

interface MangaCardProps {
  manga: {
    id: string
    title: string
    author: string
    coverUrl: string
    genres: string[]
    rating: number
    chapters: number
    views: string
    likes?: string
    status: string
  }
}

export function MangaCard({ manga }: MangaCardProps) {
  const { locale } = useLocale()
  const t = getTranslations(locale)

  const genreLabels = manga.genres.map((genreKey) => {
    const key = genreKey as keyof typeof t
    return t[key] || genreKey
  })

  const statusLabel = manga.status === "ongoing" ? (locale === "fr" ? "En cours" : "Ongoing") : manga.status

  return (
    <Link href={`/manga/${manga.id}`} className="group">
      <Card className="overflow-hidden border-0 bg-transparent cursor-pointer">
        <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-muted">
          <Image
            src={manga.coverUrl || "/placeholder.svg"}
            alt={manga.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Overlay on hover - Updated with accent color highlights */}
          <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-3 space-y-2">
              <div className="flex items-center gap-3 text-xs text-white">
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span className="font-medium">{manga.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  <span>{manga.views}</span>
                </div>
                {manga.likes && (
                  <div className="flex items-center gap-1">
                    <Heart className="h-3 w-3 fill-accent text-accent" />
                    <span>{manga.likes}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {genreLabels.slice(0, 2).map((genre, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-xs py-0 h-5 bg-accent/20 text-accent border-accent/30"
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Status badge - Updated with accent color */}
          <div className="absolute top-2 right-2">
            <Badge variant="default" className="text-xs bg-accent text-accent-foreground">
              {statusLabel}
            </Badge>
          </div>
        </div>

        <div className="pt-3 space-y-1">
          <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-accent transition-colors text-pretty">
            {manga.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1">{manga.author}</p>
          <p className="text-xs text-muted-foreground">
            {manga.chapters} {t.chapters}
          </p>
        </div>
      </Card>
    </Link>
  )
}
