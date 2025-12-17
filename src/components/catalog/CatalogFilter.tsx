"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Filter } from "lucide-react"
import { useState } from "react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useLocale } from "@/lib/LocalContent"
import { getTranslations } from "@/lib/i18n"

export function CatalogFilters() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>(["action"])
  const [selectedSort, setSelectedSort] = useState("popular")
  const { locale } = useLocale()
  const t = getTranslations(locale)

  const genres = [
    { key: "action", label: t.action },
    { key: "romance", label: t.romance },
    { key: "comedy", label: t.comedy },
    { key: "drama", label: t.drama },
    { key: "fantasy", label: t.fantasy },
    { key: "horror", label: t.horror },
    { key: "mystery", label: t.mystery },
    { key: "sliceOfLife", label: t.sliceOfLife },
    { key: "sciFi", label: t.sciFi },
    { key: "adventure", label: t.adventure },
    { key: "psychological", label: t.psychological },
    { key: "supernatural", label: t.supernatural },
  ]

  const sortOptions = [
    { value: "popular", label: t.popular },
    { value: "recent", label: t.recent },
    { value: "trending", label: t.trending },
    { value: "rating", label: t.rating },
  ]

  const toggleGenre = (genreKey: string) => {
    setSelectedGenres((prev) => (prev.includes(genreKey) ? prev.filter((g) => g !== genreKey) : [...prev, genreKey]))
  }

  return (
    <div className="mb-8">
      {/* Mobile Filter Button */}
      <div className="flex items-center gap-3 mb-4 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="default" className="w-full bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              {t.filters}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>{t.filters}</SheetTitle>
              <SheetDescription>{t.refineSearch}</SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-6">
              <div>
                <Label className="text-base mb-3 block">{t.genres}</Label>
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <Badge
                      key={genre.key}
                      variant={selectedGenres.includes(genre.key) ? "default" : "outline"}
                      className="cursor-pointer px-4 py-2 text-sm"
                      onClick={() => toggleGenre(genre.key)}
                    >
                      {genre.label}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-base mb-3 block">{t.sortBy}</Label>
                <div className="space-y-2">
                  {sortOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.value}
                        checked={selectedSort === option.value}
                        onCheckedChange={() => setSelectedSort(option.value)}
                      />
                      <label
                        htmlFor={option.value}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {option.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop Filters - Wider and cleaner layout */}
      <div className="hidden md:block space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">{t.genres}</h3>
          <div className="flex flex-wrap gap-3">
            {genres.map((genre) => (
              <Badge
                key={genre.key}
                variant={selectedGenres.includes(genre.key) ? "default" : "outline"}
                className="cursor-pointer px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => toggleGenre(genre.key)}
              >
                {genre.label}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-6">
          <div className="flex items-center gap-2">
            {selectedGenres.length > 0 && (
              <>
                <span className="text-sm text-muted-foreground">
                  {selectedGenres.length} {t.activeFilters}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedGenres([])}
                  className="h-auto p-0 text-sm hover:text-primary"
                >
                  {t.clearAll}
                </Button>
              </>
            )}
          </div>

          <div className="flex gap-2">
            <span className="text-sm font-medium text-muted-foreground mr-2 flex items-center">{t.sortBy}:</span>
            {sortOptions.map((option) => (
              <Button
                key={option.value}
                variant={selectedSort === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSort(option.value)}
                className="min-w-25"
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
