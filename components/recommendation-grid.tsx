"use client"

import { useState, useEffect } from "react"
import { TrendingUp, Star, Calendar, Heart, ExternalLink, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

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
}

export function RecommendationGrid() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [trendingAnime, setTrendingAnime] = useState<Anime[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchTrendingAnime()
  }, [])

  const fetchTrendingAnime = async () => {
    setIsLoading(true)

    try {
      console.log("[v0] Fetching trending anime")

      const response = await fetch("/api/anime/trending")
      const data = await response.json()

      if (data.success) {
        setTrendingAnime(data.data)
        console.log("[v0] Loaded", data.data.length, "trending anime")
      } else {
        console.error("[v0] Failed to fetch trending anime:", data.error)
      }
    } catch (error) {
      console.error("[v0] Trending anime fetch error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const toggleFavorite = (animeId: number) => {
    setFavorites((prev) => (prev.includes(animeId) ? prev.filter((id) => id !== animeId) : [...prev, animeId]))
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              Trending Recommendations
            </h2>
            <p className="text-muted-foreground">Loading popular anime from live data...</p>
          </div>
        </div>

        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            Trending Recommendations
          </h2>
          <p className="text-muted-foreground">Popular anime based on live data and AI analysis</p>
        </div>
        <Button variant="outline" onClick={fetchTrendingAnime}>
          Refresh
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {trendingAnime.map((anime) => (
          <Card key={anime.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden rounded-t-lg">
                <img
                  src={anime.image || "/placeholder.svg?height=400&width=300&query=anime poster"}
                  alt={anime.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Similarity Score */}
              <div className="absolute top-2 right-2">
                <Badge className="bg-primary/90 text-primary-foreground">
                  {Math.round(anime.similarity * 100)}% match
                </Badge>
              </div>

              {/* Favorite Button */}
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-2 left-2 h-8 w-8 p-0 bg-background/80 hover:bg-background"
                onClick={() => toggleFavorite(anime.id)}
              >
                <Heart
                  className={`h-4 w-4 ${
                    favorites.includes(anime.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"
                  }`}
                />
              </Button>
            </div>

            <CardContent className="p-3 space-y-2">
              <div>
                <h3 className="font-semibold text-sm line-clamp-1" title={anime.title}>
                  {anime.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{anime.description}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{anime.year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  <span>{anime.rating.toFixed(1)}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {anime.genre.slice(0, 2).map((g) => (
                  <Badge key={g} variant="outline" className="text-xs px-1 py-0">
                    {g}
                  </Badge>
                ))}
              </div>

              <Button size="sm" className="w-full text-xs h-7">
                <ExternalLink className="mr-1 h-3 w-3" />
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={fetchTrendingAnime}>
          Load More Recommendations
        </Button>
      </div>
    </div>
  )
}
