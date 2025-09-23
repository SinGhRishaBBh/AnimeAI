"use client"

import { useState, useEffect } from "react"
import { Star, Calendar, Users, Filter, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Anime {
  id: number
  title: string
  description: string
  genre: string[]
  studio: string
  year: number
  rating: number
  similarity: number
  image: string
  type?: string
  status?: string
  episodes?: number
  members?: number
}

export function TrendingAnime() {
  const [trendingAnime, setTrendingAnime] = useState<Anime[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedGenre, setSelectedGenre] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [activeCategory, setActiveCategory] = useState("top")

  const fetchTrendingAnime = async (endpoint: string) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/anime/trending?category=${endpoint}`)
      const data = await response.json()

      if (data.success) {
        setTrendingAnime(data.data)
      } else {
        setError(data.error || "Failed to fetch anime")
      }
    } catch (err) {
      setError("Network error occurred")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTrendingAnime(activeCategory)
  }, [activeCategory])

  const filteredAnime = trendingAnime.filter((anime) => {
    const genreMatch =
      selectedGenre === "all" || anime.genre.some((g) => g.toLowerCase().includes(selectedGenre.toLowerCase()))
    const typeMatch = selectedType === "all" || anime.type?.toLowerCase() === selectedType.toLowerCase()
    return genreMatch && typeMatch
  })

  const allGenres = Array.from(new Set(trendingAnime.flatMap((anime) => anime.genre))).sort()

  const animeTypes = ["TV", "Movie", "OVA", "ONA", "Special", "Music"]

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg">Loading trending anime...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <Button onClick={() => fetchTrendingAnime(activeCategory)}>Try Again</Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Trending Anime</h2>
        <p className="text-muted-foreground">Discover the most popular anime across all genres and types</p>
      </div>

      {/* Category Tabs */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="top">Top Rated</TabsTrigger>
          <TabsTrigger value="airing">Currently Airing</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="bypopularity">Most Popular</TabsTrigger>
        </TabsList>

        <TabsContent value={activeCategory} className="space-y-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>

            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Genres" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genres</SelectItem>
                {allGenres.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {animeTypes.map((type) => (
                  <SelectItem key={type} value={type.toLowerCase()}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="text-sm text-muted-foreground">
              Showing {filteredAnime.length} of {trendingAnime.length} anime
            </div>
          </div>

          {/* Anime Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAnime.map((anime) => (
              <Card key={anime.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={anime.image || "/placeholder.svg"}
                    alt={anime.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `/placeholder.svg?height=400&width=300&query=${encodeURIComponent(anime.title + " anime poster")}`
                    }}
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="bg-black/70 text-white">
                      <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {anime.rating.toFixed(1)}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                      {anime.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <Calendar className="h-3 w-3" />
                      <span>{anime.year}</span>
                      {anime.episodes && (
                        <>
                          <span>•</span>
                          <span>{anime.episodes} eps</span>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-3">{anime.description}</p>

                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {anime.genre.slice(0, 3).map((genre) => (
                        <Badge key={genre} variant="outline" className="text-xs px-2 py-0">
                          {genre}
                        </Badge>
                      ))}
                      {anime.genre.length > 3 && (
                        <Badge variant="outline" className="text-xs px-2 py-0">
                          +{anime.genre.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="truncate">{anime.studio}</span>
                      {anime.members && (
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          <span>{(anime.members / 1000).toFixed(0)}k</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredAnime.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No anime found matching your filters.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedGenre("all")
                  setSelectedType("all")
                }}
                className="mt-4"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
