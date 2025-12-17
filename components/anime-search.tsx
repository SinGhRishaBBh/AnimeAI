"use client"

import { useState, useEffect } from "react"
import { Search, Star, Calendar, Play, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AnimeCardSkeletonGrid } from "@/components/anime-card-skeleton"

interface Anime {
  id: number
  title: string
  description: string
  genre: string[]
  studio: string
  year: number
  rating: number
  image: string
}

export function AnimeSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [searchResults, setSearchResults] = useState<Anime[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isGettingRecommendations, setIsGettingRecommendations] = useState<number | null>(null)

  useEffect(() => {
    handleSearch()
  }, [])

  const handleSearch = async () => {
    setIsSearching(true)

    try {
      console.log("[v0] Searching anime with query:", searchQuery)

      const params = new URLSearchParams()
      if (searchQuery) params.append("q", searchQuery)
      if (selectedGenre !== "all") params.append("genre", selectedGenre)
      if (selectedYear !== "all") params.append("year", selectedYear)
      params.append("limit", "20")

      const response = await fetch(`/api/anime/search?${params}`)
      const data = await response.json()

      if (data.success) {
        setSearchResults(data.data)
        console.log("[v0] Search completed, found", data.data.length, "results")
      } else {
        console.error("[v0] Search failed:", data.error)
        setSearchResults([])
      }
    } catch (error) {
      console.error("[v0] Search error:", error)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }

  const getRecommendations = async (animeTitle: string, animeId: number) => {
    setIsGettingRecommendations(animeId)

    try {
      console.log("[v0] Getting recommendations for:", animeTitle)

      const response = await fetch("/api/model/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          animeTitle,
          userId: "demo-user",
        }),
      })

      const data = await response.json()

      if (data.success) {
        console.log("[v0] Got", data.recommendations.length, "recommendations")
        // Update search results to show recommendations
        setSearchResults(data.recommendations)
      } else {
        console.error("[v0] Recommendations failed:", data.error)
        alert(`Failed to get recommendations: ${data.error}`)
      }
    } catch (error) {
      console.error("[v0] Recommendations error:", error)
      alert("Failed to get recommendations. Please try again.")
    } finally {
      setIsGettingRecommendations(null)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Anime
            </CardTitle>
            <CardDescription>Find anime by title, description, or use filters to narrow down results</CardDescription>
          </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
            <Button onClick={handleSearch} disabled={isSearching}>
              {isSearching ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                "Search"
              )}
            </Button>
          </div>

          <div className="flex gap-4">
            <Select value={selectedGenre} onValueChange={setSelectedGenre}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by genre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genres</SelectItem>
                <SelectItem value="Action">Action</SelectItem>
                <SelectItem value="Adventure">Adventure</SelectItem>
                <SelectItem value="Comedy">Comedy</SelectItem>
                <SelectItem value="Drama">Drama</SelectItem>
                <SelectItem value="Fantasy">Fantasy</SelectItem>
                <SelectItem value="Romance">Romance</SelectItem>
                <SelectItem value="Thriller">Thriller</SelectItem>
                <SelectItem value="Horror">Horror</SelectItem>
                <SelectItem value="Mystery">Mystery</SelectItem>
                <SelectItem value="Supernatural">Supernatural</SelectItem>
                <SelectItem value="School">School</SelectItem>
                <SelectItem value="Historical">Historical</SelectItem>
                <SelectItem value="Sci-Fi">Sci-Fi</SelectItem>
                <SelectItem value="Slice of Life">Slice of Life</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
                <SelectItem value="Music">Music</SelectItem>
                <SelectItem value="Mecha">Mecha</SelectItem>
                <SelectItem value="Military">Military</SelectItem>
                <SelectItem value="Police">Police</SelectItem>
                <SelectItem value="Psychological">Psychological</SelectItem>
                <SelectItem value="Seinen">Seinen</SelectItem>
                <SelectItem value="Shoujo">Shoujo</SelectItem>
                <SelectItem value="Shounen">Shounen</SelectItem>
                <SelectItem value="Josei">Josei</SelectItem>
                <SelectItem value="Kids">Kids</SelectItem>
                <SelectItem value="Dementia">Dementia</SelectItem>
                <SelectItem value="Demons">Demons</SelectItem>
                <SelectItem value="Magic">Magic</SelectItem>
                <SelectItem value="Martial Arts">Martial Arts</SelectItem>
                <SelectItem value="Samurai">Samurai</SelectItem>
                <SelectItem value="Space">Space</SelectItem>
                <SelectItem value="Super Power">Super Power</SelectItem>
                <SelectItem value="Vampire">Vampire</SelectItem>
                <SelectItem value="Cars">Cars</SelectItem>
                <SelectItem value="Game">Game</SelectItem>
                <SelectItem value="Parody">Parody</SelectItem>
                <SelectItem value="Harem">Harem</SelectItem>
                <SelectItem value="Ecchi">Ecchi</SelectItem>
                <SelectItem value="Yaoi">Yaoi</SelectItem>
                <SelectItem value="Yuri">Yuri</SelectItem>
                <SelectItem value="Hentai">Hentai</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
                <SelectItem value="2021">2021</SelectItem>
                <SelectItem value="2020">2020</SelectItem>
                <SelectItem value="2019">2019</SelectItem>
                <SelectItem value="2018">2018</SelectItem>
                <SelectItem value="2017">2017</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        </Card>
      </motion.div>

      {/* Search Results */}
      {isSearching ? (
        <AnimeCardSkeletonGrid count={8} />
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            layout
          >
            {searchResults.map((anime, index) => (
            <motion.div
              key={anime.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
            >
              <Card className="group h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/30">
                <div className="aspect-[2/3] overflow-hidden rounded-t-lg relative">
                  <motion.img
                    src={anime.image || "/placeholder.svg?height=400&width=300&query=anime poster"}
                    alt={anime.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                </div>
            <CardContent className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-lg line-clamp-1">{anime.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{anime.description}</p>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{anime.year}</span>
                <Star className="h-4 w-4 ml-2" />
                <span>{anime.rating.toFixed(1)}</span>
              </div>

              <div className="flex flex-wrap gap-1">
                {anime.genre.slice(0, 2).map((g) => (
                  <Badge key={g} variant="secondary" className="text-xs">
                    {g}
                  </Badge>
                ))}
                {anime.genre.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{anime.genre.length - 2}
                  </Badge>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  onClick={() => getRecommendations(anime.title, anime.id)}
                  disabled={isGettingRecommendations === anime.id}
                >
                  {isGettingRecommendations === anime.id ? (
                    <>
                      <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                      Getting...
                    </>
                  ) : (
                    <>
                      <Play className="mr-1 h-3 w-3" />
                      Get Similar
                    </>
                  )}
                </Button>
              </div>
                </CardContent>
              </Card>
            </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {searchResults.length === 0 && !isSearching && (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-muted-foreground">No anime found matching your search criteria.</p>
          <Button
            variant="outline"
            className="mt-4 bg-transparent"
            onClick={() => {
              setSearchQuery("")
              setSelectedGenre("all")
              setSelectedYear("all")
              handleSearch()
            }}
          >
            Clear Filters
          </Button>
        </motion.div>
      )}
    </div>
  )
}
