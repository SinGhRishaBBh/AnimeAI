"use client"

import { useState } from "react"
import { Search, Sparkles, Star, Play, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimeSearch } from "@/components/anime-search"
import { TrendingAnime } from "@/components/trending-anime"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("discover")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-balance">AnimeAI</h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search anime..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              Discover Your Next
              <span className="text-primary"> Favorite Anime</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
              Powered by advanced machine learning, our AI analyzes genres, descriptions, studios, and more to find
              anime perfectly matched to your taste.
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <Button size="lg" className="text-lg px-8" onClick={() => setActiveTab("discover")}>
              <Play className="mr-2 h-5 w-5" />
              Start Discovering
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 bg-transparent"
              onClick={() => setActiveTab("trending")}
            >
              <TrendingUp className="mr-2 h-5 w-5" />
              View Trending
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container pb-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="discover" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Discover
            </TabsTrigger>
            <TabsTrigger value="trending" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Trending
            </TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-8">
            <AnimeSearch />
          </TabsContent>

          <TabsContent value="trending" className="space-y-8">
            <TrendingAnime />
          </TabsContent>
        </Tabs>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/50">
        <div className="container py-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">How Our AI Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our recommendation system uses cutting-edge machine learning techniques to understand anime content and
              your preferences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Content Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  TF-IDF vectorization analyzes anime descriptions, while one-hot encoding processes genres and studios
                  for comprehensive content understanding.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Live Data Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Real-time anime data from MyAnimeList API provides up-to-date information on trending shows, ratings,
                  and metadata for accurate recommendations.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Smart Matching
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Cosine similarity matching finds anime with similar characteristics, while weighted scoring considers
                  genres, studios, ratings, and release years for personalized recommendations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
