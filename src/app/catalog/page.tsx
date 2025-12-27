import { Suspense } from "react"
import { CatalogHeader } from "@/components/catalog/CatalogHeader"
import { CatalogFilters } from "@/components/catalog/CatalogFilter"
import { CatalogGrid } from "@/components/catalog/CatalogGrid"
import { CatalogSkeleton } from "@/components/catalog/CatalogSckeleton"
import { GenreList } from "@/components/catalog/GenreList"
import { PopularSeries } from "@/components/catalog/PopularSeries"

export const metadata = {
  title: "Catalog - Discover Manga & Webtoons | Kami Reader",
  description: "Explore our collection of manga and webtoons. Join thousands of fans to read and discuss.",
}

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-background">
      <CatalogHeader />

      <main className="container mx-auto px-4 py-6 md:py-8 space-y-10">
        <GenreList />

        <PopularSeries />

        <section>
          <div className="mb-6 md:mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-balance">All Series</h2>
            <p className="text-muted-foreground text-balance">Browse our complete collection</p>
          </div>

          <CatalogFilters />

          <Suspense fallback={<CatalogSkeleton />}>
            <CatalogGrid />
          </Suspense>
        </section>
      </main>
    </div>
  )
}
