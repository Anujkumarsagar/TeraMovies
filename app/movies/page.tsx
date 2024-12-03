"use client"

import { MovieHero } from "@/components/movie-hero"
import { GenresGrid } from "@/components/genres-grid"
import { ScrollSection } from "@/components/scroll-section"
import { MovieCard } from "@/components/movie-card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import React, { useEffect, useState, Suspense } from "react"
import { LoadingSpinner } from "@/components/LoadingSpinner"
import { useRouter } from "next/navigation"

// Enhanced and more precise TypeScript interfaces
interface Movie {
  id: string
  title: string
  original_title: string
  name: string
  poster_path: string
  release_date?: string
  first_air_date?: string
  vote_average: number
}

interface FetchOptions {
  method: string
  headers: {
    accept: string
    Authorization: string
  }
}

export default function MoviesAndShows() {
  const router = useRouter()

  // Centralized API configuration
  const API_BASE_URL = 'https://api.themoviedb.org/3'
  const API_TOKEN = "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA"

  const options: FetchOptions = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}` ,
    }
  }

  // Centralized URLs with better type safety
  const URLS = {
    trending: `${API_BASE_URL}/trending/movie/day?language=en-US`,
    popular: (minDate: string, maxDate: string) => 
      `${API_BASE_URL}/discover/movie?include_adult=true&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_release_type=2|3&release_date.gte=${minDate}&release_date.lte=${maxDate}`,
    topRated: `${API_BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=vote_average.desc&without_genres=99,10755&vote_count.gte=200`,
    recentSeries: (minDate: string, maxDate: string) => 
      `${API_BASE_URL}/discover/tv?include_adult=true&language=en-US&page=1&sort_by=popularity.desc&air_date.lte=${maxDate}&air_date.gte=${minDate}`,
    topRatedSeries: `${API_BASE_URL}/discover/tv?include_adult=true&language=en-US&page=2&sort_by=vote_average.desc&vote_count.gte=200`
  }

  // State management with more precise types
  const [movies, setMovies] = useState<Movie[]>([])
  const [topRated, setToprated] = useState<Movie[]>([])
  const [topRatedseries, setTopratedseries] = useState<Movie[]>([])
  const [popularMovies, setPopularMovies] = useState<Movie[]>([])
  const [recentSeries, setRecentSeries] = useState<Movie[]>([])
  const [error, setError] = useState<string | null>(null)
  const [min_date, setMinDate] = useState('2022-01-01')
  const [max_date, setMaxDate] = useState('2022-12-31')

  // Centralized error handling fetch function
  const safeFetch = async (url: string, setter: React.Dispatch<React.SetStateAction<Movie[]>>) => {
    try {
      const res = await fetch(url, options)
      const json = await res.json()
      setter(json.results || [])
    } catch (error) {
      setError((error as Error).message)
      console.error(error)
    }
  }

  // Fetch functions with improved error handling
  const fetchData = async () => {
    try {
      // Parallel fetching using Promise.all for better performance
      await Promise.all([
        safeFetch(URLS.trending, setMovies),
        safeFetch(URLS.popular(min_date, max_date), setPopularMovies),
        safeFetch(URLS.topRated, setToprated),
        safeFetch(URLS.topRatedSeries, setTopratedseries),
        safeFetch(URLS.recentSeries(min_date, max_date), setRecentSeries)
      ])
    } catch (error) {
      setError((error as Error).message)
    }
  }

  // Initialize date range and fetch data
  useEffect(() => {
    const minDate = new Date().toISOString().split('T')[0]
    const maxDate = "2020-12-31"
    setMinDate(minDate)
    setMaxDate(maxDate)
    fetchData()
  }, []) 

  // Render loading state
  if (error) return <div className="text-red-500 p-4">{error}</div>

  // Loading spinner while data is being fetched
  if (!movies.length || !popularMovies.length || !topRated.length || !topRatedseries.length || !recentSeries.length) {
    return <Suspense fallback={<LoadingSpinner />}> 
      <div className="bg-[#141414] h-full">
        <div className="min-h-screen py-16 mx-auto bg-[#141414] text-white">
          <Header />
          <LoadingSpinner />
          <Footer />
        </div>
      </div>
    </Suspense>
  }

  return (
    <div className="bg-[#141414] h-full">
      <div className="min-h-screen py-16 mx-auto bg-[#141414] text-white">
        <Header />
        <main className="mx-auto">
          <MovieHero
            title="Avengers: Endgame"
            description="After Thanos, an intergalactic warlord, disintegrates half of the universe, the Avengers must reunite and assemble again to reinvigorate their trounced allies and restore balance."
            image="https://i.pinimg.com/736x/dc/fb/3b/dcfb3be2d8cf5f9a73b6e4545d08a7ab.jpg"
          />

          <div className="container mx-auto px-4 md:px-6">
            <GenresGrid />

            <ScrollSection title="Most Popular">
              {popularMovies.map((movie) => (
                <div key={movie.id} onClick={() => router.push(`/movies/${movie.id}`)} className="w-[180px] flex-none">
                  <MovieCard
                    id={movie.id}
                    title={movie.original_title || 'Untitled'}
                    image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    year={movie.release_date}
                    rating={movie.vote_average}
                  />
                </div>
              ))}
            </ScrollSection>
            
            <ScrollSection title="Popular Top 10 in Genres">
            {topRated.map((movie) => (
                <div key={movie.id} onClick={() => router.push(`/movies/${movie.id}`)} className="w-[180px] flex-none">
                  <MovieCard
                    id={movie.id}
                    title={movie.title || 'Untitled'}
                    image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    year={movie.release_date}
                    rating={movie.vote_average}
                  />
                </div>
              ))}
            </ScrollSection>

            <ScrollSection title="Trending Now">
              {movies.map((movie) => (
                <div key={movie.id} onClick={() => router.push(`/movies/${movie.id}`)} className="w-[180px] flex-none">
                  <MovieCard
                    id={movie.id}
                    title={movie.title || 'Untitled'}
                    image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    year={movie.release_date}
                    rating={movie.vote_average}
                  />
                </div>
              ))}
            </ScrollSection>

            <ScrollSection title="TopRated Series">
            {topRatedseries.map((movie) => (
                <div key={movie.id} onClick={() => router.push(`/movies/${movie.id}`)} className="w-[180px] flex-none">
                  <MovieCard
                    id={movie.id}
                    title={movie.name || 'Untitled'}
                    image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    year={movie.first_air_date}
                    rating={movie.vote_average}
                  />
                </div>
              ))}
            </ScrollSection>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}