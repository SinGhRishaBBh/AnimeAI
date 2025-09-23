import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { animeTitle, userId } = await request.json()

    console.log("[v0] Getting recommendations for:", animeTitle)

    // First, find the exact anime match using fuzzy search
    const searchResponse = await fetch(`https://api.jikan.moe/v4/anime?q=${encodeURIComponent(animeTitle)}&limit=5`, {
      headers: {
        "User-Agent": "AnimeAI-Recommender/1.0",
      },
    })

    if (!searchResponse.ok) {
      throw new Error("Failed to find anime")
    }

    const searchData = await searchResponse.json()

    if (searchData.data.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Anime not found",
        },
        { status: 404 },
      )
    }

    // Find best match using fuzzy matching logic
    const sourceAnime =
      searchData.data.find(
        (anime: any) =>
          anime.title.toLowerCase().includes(animeTitle.toLowerCase()) ||
          animeTitle.toLowerCase().includes(anime.title.toLowerCase()),
      ) || searchData.data[0]

    const genres = sourceAnime.genres.map((g: any) => g.name)
    const studios = sourceAnime.studios.map((s: any) => s.name)

    // Get recommendations based on multiple factors: genres, studios, year, rating
    const recommendations = []

    // Genre-based recommendations
    if (sourceAnime.genres.length > 0) {
      const genreResponse = await fetch(
        `https://api.jikan.moe/v4/anime?genres=${sourceAnime.genres[0]?.mal_id}&limit=15&order_by=score&sort=desc`,
        {
          headers: {
            "User-Agent": "AnimeAI-Recommender/1.0",
          },
        },
      )

      if (genreResponse.ok) {
        const genreData = await genreResponse.json()
        recommendations.push(...genreData.data.filter((anime: any) => anime.mal_id !== sourceAnime.mal_id))
      }
    }

    // Studio-based recommendations
    if (sourceAnime.studios.length > 0) {
      const studioResponse = await fetch(
        `https://api.jikan.moe/v4/anime?producers=${sourceAnime.studios[0]?.mal_id}&limit=10&order_by=score&sort=desc`,
        {
          headers: {
            "User-Agent": "AnimeAI-Recommender/1.0",
          },
        },
      )

      if (studioResponse.ok) {
        const studioData = await studioResponse.json()
        recommendations.push(...studioData.data.filter((anime: any) => anime.mal_id !== sourceAnime.mal_id))
      }
    }

    // Remove duplicates and calculate similarity scores
    const uniqueRecs = recommendations.reduce((acc: any[], anime: any) => {
      if (!acc.find((a) => a.mal_id === anime.mal_id)) {
        acc.push(anime)
      }
      return acc
    }, [])

    const processedRecommendations = uniqueRecs
      .slice(0, 8)
      .map((anime: any, index: number) => {
        // Calculate similarity based on multiple factors
        let similarity = 0.5 // Base similarity

        // Genre similarity (weight: 3.5)
        const genreOverlap = anime.genres.filter((g: any) =>
          sourceAnime.genres.some((sg: any) => sg.mal_id === g.mal_id),
        ).length
        const genreSimilarity = genreOverlap / Math.max(anime.genres.length, sourceAnime.genres.length, 1)
        similarity += genreSimilarity * 0.35

        // Studio similarity (weight: 0.8)
        const studioMatch = anime.studios.some((s: any) =>
          sourceAnime.studios.some((ss: any) => ss.mal_id === s.mal_id),
        )
        if (studioMatch) similarity += 0.08

        // Year similarity (weight: 1.2)
        const yearDiff = Math.abs((anime.year || 2000) - (sourceAnime.year || 2000))
        const yearSimilarity = Math.max(0, 1 - yearDiff / 20) // Normalize by 20 years
        similarity += yearSimilarity * 0.12

        // Rating boost (20% influence)
        const ratingBoost = ((anime.score || 5.0) / 10.0) * 0.2
        similarity = similarity * (1 + ratingBoost)

        // Ensure similarity is between 0.6 and 0.95
        similarity = Math.min(0.95, Math.max(0.6, similarity))

        return {
          id: anime.mal_id,
          title: anime.title,
          description: anime.synopsis || "No description available",
          genre: anime.genres.map((g: any) => g.name),
          studio: anime.studios.length > 0 ? anime.studios[0].name : "Unknown",
          year: anime.year || new Date().getFullYear(),
          rating: anime.score || 0,
          similarity: Number.parseFloat(similarity.toFixed(3)),
          image: anime.images.jpg.large_image_url || anime.images.jpg.image_url,
        }
      })
      .sort((a, b) => b.similarity - a.similarity) // Sort by similarity score
      .slice(0, 6)

    console.log("[v0] Generated", processedRecommendations.length, "recommendations for", animeTitle)

    return NextResponse.json({
      success: true,
      sourceAnime: {
        id: sourceAnime.mal_id,
        title: sourceAnime.title,
        description: sourceAnime.synopsis || "No description available",
        genre: genres,
        studio: sourceAnime.studios.length > 0 ? sourceAnime.studios[0].name : "Unknown",
        year: sourceAnime.year || new Date().getFullYear(),
        rating: sourceAnime.score || 0,
        image: sourceAnime.images.jpg.large_image_url || sourceAnime.images.jpg.image_url,
      },
      recommendations: processedRecommendations,
    })
  } catch (error) {
    console.error("[v0] Recommendation API error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate recommendations",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
