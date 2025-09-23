import { type NextRequest, NextResponse } from "next/server"

interface JikanAnime {
  mal_id: number
  title: string
  synopsis: string
  genres: Array<{ name: string }>
  studios: Array<{ name: string }>
  year: number
  score: number
  images: {
    jpg: {
      image_url: string
      large_image_url: string
    }
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q")
  const genre = searchParams.get("genre")
  const year = searchParams.get("year")
  const limit = searchParams.get("limit") || "20"

  try {
    // Build Jikan API URL
    let apiUrl = `https://api.jikan.moe/v4/anime?limit=${limit}`

    if (query) {
      apiUrl += `&q=${encodeURIComponent(query)}`
    }

    if (genre && genre !== "all") {
      // Map genre names to Jikan genre IDs
      const genreMap: Record<string, number> = {
        Action: 1,
        Adventure: 2,
        Comedy: 4,
        Drama: 8,
        Fantasy: 10,
        Romance: 22,
        Thriller: 41,
        Supernatural: 37,
        School: 23,
        Historical: 13,
      }

      if (genreMap[genre]) {
        apiUrl += `&genres=${genreMap[genre]}`
      }
    }

    if (year && year !== "all") {
      apiUrl += `&start_date=${year}-01-01&end_date=${year}-12-31`
    }

    console.log("[v0] Fetching from Jikan API:", apiUrl)

    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent": "AnimeAI-Recommender/1.0",
      },
    })

    if (!response.ok) {
      throw new Error(`Jikan API error: ${response.status}`)
    }

    const data = await response.json()

    // Transform Jikan data to our format
    const transformedAnime = data.data.map((anime: JikanAnime) => ({
      id: anime.mal_id,
      title: anime.title,
      description: anime.synopsis || "No description available",
      genre: anime.genres.map((g) => g.name),
      studio: anime.studios.length > 0 ? anime.studios[0].name : "Unknown",
      year: anime.year || new Date().getFullYear(),
      rating: anime.score || 0,
      image: anime.images.jpg.large_image_url || anime.images.jpg.image_url,
    }))

    console.log("[v0] Successfully transformed", transformedAnime.length, "anime results")

    return NextResponse.json({
      success: true,
      data: transformedAnime,
      total: data.pagination?.items?.total || transformedAnime.length,
    })
  } catch (error) {
    console.error("[v0] Anime search API error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch anime data",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
