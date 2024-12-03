"use client"

import { useState, useEffect, useCallback, useMemo } from 'react'
import { Info, Play, Spline } from 'lucide-react'
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ReviewCard } from "@/components/review-card"
import { MovieCard } from '@/components/movie-card'
import { ScrollSection } from '@/components/scroll-section'
import { TeraboxPopup } from '@/components/terabox-popup'
import Image from 'next/image'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { LoadingSpinner } from '@/components/LoadingSpinner'

// Define interfaces for type safety
interface Movie {
  id: string;
  title: string;
  release_date: string;
  overview: string;
  backdrop_path: string;
  vote_average: string;
  poster_path: string;
  tagline: string;
  spoken_languages: Array<{ english_name: string }>;
  genres: Array<{ name: string }>;
}

interface Review {
  results: Array<{
    id: string;
    author: string;
    content: string;
    created_at: string;
    review: string;
    avatar: string; 
     rating: number; 
  }>;
}

interface Recommendation {
  results: Array<{
    id: string;
    title: string;
    poster_path: string;
    release_date: string;
    vote_average: string;
  }>;
}

// Memoized API options to prevent unnecessary re-creation
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA'
  }
}

export default function MovieDetails() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [videoLink, setVideoLink] = useState("")
  const [movie, setMovie] = useState<Movie | null>(null)
  const [review, setReview] = useState<Review>({ results: [] })
  const [recommand, setRecommand] = useState<Recommendation>({ results: [] })
  const [isLoading, setIsLoading] = useState(true)

  // Fetch movie details with error handling and loading state
  const fetchMovieDetails = useCallback(async (movieId: string) => {
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US`, API_OPTIONS)
      const data = await response.json()
      setMovie(data)
    } catch (error) {
      console.error('Error fetching movie details:', error)
    }
  }, [])

  // Fetch reviews with error handling
  const fetchingReview = useCallback(async (movieId: string) => {
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/reviews?language=en-US&page=1`, API_OPTIONS)
      const data = await response.json()
      setReview(data)
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
  }, [])

  // Fetch recommendations with error handling
  const fetchRecommendations = useCallback(async (movieId: string) => {
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/recommendations?language=en-US&page=1`, API_OPTIONS)
      const data = await response.json()
      setRecommand(data)
    } catch (error) {
      console.error('Error fetching recommendations:', error)
    }
  }, [])

  // Fetch video link from Firestore
  const fetchVideoLink = useCallback(async (title: string) => {
    try {
      const moviesRef = collection(db, "movies")
      const q = query(moviesRef, where("title", "==", title))
      const querySnapshot = await getDocs(q)

      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0]
        setVideoLink(doc.data().customLink || "No Link Found")
      }
    } catch (error) {
      console.error("Error fetching video link:", error)
    }
  }, [])

  // Parallel data fetching with loading state management
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        const movieId = window.location.pathname.split('/').pop()
        if (movieId) {
          // Use Promise.all for parallel fetching
          await Promise.all([
            fetchMovieDetails(movieId),
            fetchingReview(movieId),
            fetchRecommendations(movieId)
          ])
        }
      } catch (error) {
        console.error('Error in data fetching:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [fetchMovieDetails, fetchingReview, fetchRecommendations])

  // Fetch video link when movie title is available
  useEffect(() => {
    if (movie?.title) {
      fetchVideoLink(movie.title)
    }
  }, [movie, fetchVideoLink])

  // Memoize movie languages for performance
  const movieLanguages = useMemo(() =>
    movie?.spoken_languages?.map((data, index) => (
      <h2 key={index} className="outline p-2 rounded-xl w-fit">{data.english_name}</h2>
    )), [movie?.spoken_languages])

  // Memoize genres for performance
  const movieGenres = useMemo(() =>
    movie?.genres?.map((genre, index) => (
      <h2 key={index} className="bg-[#424242] p-2 rounded-xl">{genre.name}</h2>
    )), [movie?.genres])

  // Show loader while fetching data
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <LoadingSpinner />
      </div>
    )
  }

  // Return null or error page if no movie data
  if (!movie) {
    return null // or an error page component
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        {/* Hero Section - Optimized for Responsive Design */}
        <section className="relative container mx-auto h-[95vh]  md:h-[95vh]">
          <div className="absolute inset-0 rounded-xl overflow-hidden">
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top "
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-12">
            <div className="bg-black/40 backdrop-blur-sm rounded-xl p-4 md:p-6">
              <h1 className="text-3xl md:text-5xl font-bold mb-2 md:mb-4">{movie.title}</h1>
              <p className="text-sm md:text-lg mb-4 line-clamp-2">{movie.tagline}</p>

              <div className="flex items-center gap-2 md:gap-4">
                <Button
                  className="bg-[#E50914] rounded-xl hover:bg-red-700 transition-colors"
                  onClick={() => setIsPopupOpen(true)}
                >
                  <Play className="mr-2 size-4 md:size-5" /> Get Now
                </Button>
                <Button variant="outline" className="rounded-xl">
                  <Info className="mr-2 size-4 md:size-5" /> More Info
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content - Responsive Layout */}
        <div className="container mx-auto px-4 py-8 space-y-12">
          {/* Languages */}
          <section className="flex flex-wrap gap-2">
            {movieLanguages}
            <h2 className="outline p-2 rounded-xl w-fit">Hindi</h2>
          </section>

          {/* Description */}
          <section>
            <h2 className="text-xl md:text-2xl font-semibold mb-3">Description</h2>
            <p className="text-sm md:text-base text-gray-300">{movie.overview}</p>
          </section>

          {/* Release Date */}
          <section>
            <h2 className="text-xl md:text-2xl font-semibold mb-3">Release Date</h2>
            <p className="text-sm md:text-base">{movie.release_date}</p>
          </section>

          {/* Genres */}
          <section>
            <h2 className="text-xl md:text-2xl font-semibold mb-3">Genres</h2>
            <div className="flex flex-wrap gap-2">
              {movieGenres}
            </div>
          </section>

          {/* Reviews */}
          <section>
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Reviews</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {review.results?.slice(0, 6).map((rev, index) => (
                <ReviewCard key={index} review={rev} />

              ))}
            </div>
          </section>

          {/* Recommended Movies */}
          <section>
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Recommended Movies</h2>
            <ScrollSection title="Recommendations">
              {recommand.results.slice(0, 10).map((data) => (
                <div key={data.id} className="w-[150px] md:w-[180px] flex-none">
                  <MovieCard
                    id={`${data.id}`}
                    title={`${data.title}`}
                    image={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                    year={`${data.release_date}`}
                    rating={`${data.vote_average}`}
                  />
                </div>
              ))}
            </ScrollSection>
          </section>
        </div>
      </main>

      {/* Popup for Video Link */}
      <TeraboxPopup
        isOpen={isPopupOpen}
        videoLink={videoLink}
        setIsPopupOpen={setIsPopupOpen}
      />

      <Footer />
    </div>
  )
}