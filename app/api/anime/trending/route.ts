import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category") || "top"

    console.log(`[v0] Fetching ${category} anime from Jikan API`)

    let endpoint = "https://api.jikan.moe/v4/top/anime"

    // Map categories to Jikan API endpoints
    switch (category) {
      case "top":
        endpoint = "https://api.jikan.moe/v4/top/anime?limit=24"
        break
      case "airing":
        endpoint = "https://api.jikan.moe/v4/seasons/now?limit=24"
        break
      case "upcoming":
        endpoint = "https://api.jikan.moe/v4/seasons/upcoming?limit=24"
        break
      case "bypopularity":
        endpoint = "https://api.jikan.moe/v4/top/anime?type=tv&filter=bypopularity&limit=24"
        break
      default:
        endpoint = "https://api.jikan.moe/v4/top/anime?limit=24"
    }

    const response = await fetch(endpoint, {
      headers: {
        "User-Agent": "AnimeAI-Recommender/1.0",
      },
    })

    if (!response.ok) {
      throw new Error(`Jikan API error: ${response.status}`)
    }

    const data = await response.json()

    // Transform to our format and add similarity scores
    const animeList = data.data.map((anime: any, index: number) => ({
      id: anime.mal_id,
      title: anime.title,
      description: anime.synopsis || "No description available",
      genre: anime.genres.map((g: any) => g.name),
      studio: anime.studios.length > 0 ? anime.studios[0].name : "Unknown",
      year: anime.year || new Date().getFullYear(),
      rating: anime.score || 0,
      similarity: Math.max(0.7, 1 - index * 0.02), // Simulate similarity scores
      image: anime.images.jpg.large_image_url || anime.images.jpg.image_url,
      type: anime.type,
      status: anime.status,
      episodes: anime.episodes,
      members: anime.members,
    }))

    console.log(`[v0] Successfully fetched ${animeList.length} ${category} anime`)

    return NextResponse.json({
      success: true,
      data: animeList,
    })
  } catch (error) {
    console.error("[v0] Trending anime API error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch trending anime",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
