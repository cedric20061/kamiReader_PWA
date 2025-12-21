export type Locale = "en" | "fr"

export const translations = {
  en: {
    // Header
    search: "Search manga, author...",
    notifications: "Notifications",
    profile: "Profile",

    // Catalog
    catalog: "Catalog",
    catalogDescription: "Discover thousands of manga and webtoons",
    filters: "Filters",
    refineSearch: "Refine your manga search",
    genres: "Genres",
    sortBy: "Sort by",
    activeFilters: "active filter(s)",
    clearAll: "Clear all",

    // Popular Series
    popularSeries: "Popular Series",
    popularSeriesDescription: "Trending manga and webtoons loved by the community",

    // Sort options
    popular: "Popular",
    recent: "Recent",
    trending: "Trending",
    rating: "Top Rated",

    // Genres
    action: "Action",
    romance: "Romance",
    comedy: "Comedy",
    drama: "Drama",
    fantasy: "Fantasy",
    horror: "Horror",
    mystery: "Mystery",
    sliceOfLife: "Slice of Life",
    sciFi: "Sci-Fi",
    adventure: "Adventure",
    psychological: "Psychological",
    supernatural: "Supernatural",

    // Stats
    chapters: "chapters",
    views: "views",
    likes: "likes",
  },
  fr: {
    // Header
    search: "Rechercher un manga, auteur...",
    notifications: "Notifications",
    profile: "Profil",

    // Catalog
    catalog: "Catalogue",
    catalogDescription: "Découvrez des milliers de mangas et webtoons",
    filters: "Filtres",
    refineSearch: "Affinez votre recherche de mangas",
    genres: "Genres",
    sortBy: "Trier par",
    activeFilters: "filtre(s) actif(s)",
    clearAll: "Effacer tout",

    // Popular Series
    popularSeries: "Séries Populaires",
    popularSeriesDescription: "Les mangas et webtoons tendances aimés par la communauté",

    // Sort options
    popular: "Populaire",
    recent: "Récent",
    trending: "Tendance",
    rating: "Mieux notés",

    // Genres
    action: "Action",
    romance: "Romance",
    comedy: "Comédie",
    drama: "Drame",
    fantasy: "Fantasy",
    horror: "Horreur",
    mystery: "Mystère",
    sliceOfLife: "Slice of Life",
    sciFi: "Sci-Fi",
    adventure: "Aventure",
    psychological: "Psychologique",
    supernatural: "Surnaturel",

    // Stats
    chapters: "chapitres",
    views: "vues",
    likes: "j'aime",
  },
}

export function getTranslations(locale: Locale) {
  return translations[locale] || translations.en
}
