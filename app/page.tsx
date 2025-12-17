"use client"

import { useState, useEffect } from "react"
import { Search, Sparkles, Star, Play, TrendingUp } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AnimeSearch } from "@/components/anime-search"
import { TrendingAnime } from "@/components/trending-anime"
import { ScrollToTop } from "@/components/scroll-to-top"
import { ThemeToggle } from "@/components/theme-toggle"
import { LoadingBar } from "@/components/loading-bar"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("discover")
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [0.95, 1])
  const heroY = useTransform(scrollY, [0, 300], [0, -50])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.5])

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Loading bar */}
      <LoadingBar />

      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/2 -left-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-1/2 -right-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Header */}
      <motion.header
        className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        style={{ opacity: headerOpacity }}
      >
        <div className="container flex h-16 items-center justify-between">
          <motion.div
            className="flex items-center space-x-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </motion.div>
            <h1 className="text-xl font-bold text-balance">AnimeAI</h1>
          </motion.div>

          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search anime..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10"
              />
            </div>
            <ThemeToggle />
          </motion.div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        className="container py-12"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <motion.h2
              className="text-4xl font-bold tracking-tight text-balance sm:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Discover Your Next
              <motion.span
                className="text-primary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                {" "}
                Favorite Anime
              </motion.span>
            </motion.h2>
            <motion.p
              className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Powered by advanced machine learning, our AI analyzes genres, descriptions, studios, and more to find
              anime perfectly matched to your taste.
            </motion.p>
          </div>

          <motion.div
            className="flex justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="text-lg px-8" onClick={() => setActiveTab("discover")}>
                <Play className="mr-2 h-5 w-5" />
                Start Discovering
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent"
                onClick={() => setActiveTab("trending")}
              >
                <TrendingUp className="mr-2 h-5 w-5" />
                View Trending
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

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
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-3xl font-bold mb-4">How Our AI Works</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our recommendation system uses cutting-edge machine learning techniques to understand anime content and
              your preferences.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Search,
                title: "Content Analysis",
                description:
                  "TF-IDF vectorization analyzes anime descriptions, while one-hot encoding processes genres and studios for comprehensive content understanding.",
                delay: 0,
              },
              {
                icon: Sparkles,
                title: "Live Data Integration",
                description:
                  "Real-time anime data from MyAnimeList API provides up-to-date information on trending shows, ratings, and metadata for accurate recommendations.",
                delay: 0.1,
              },
              {
                icon: Star,
                title: "Smart Matching",
                description:
                  "Cosine similarity matching finds anime with similar characteristics, while weighted scoring considers genres, studios, ratings, and release years for personalized recommendations.",
                delay: 0.2,
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: feature.delay }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <feature.icon className="h-5 w-5 text-primary" />
                      </motion.div>
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll to top button */}
      <ScrollToTop />
    </div>
  )
}
