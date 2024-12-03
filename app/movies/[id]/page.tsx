"use client"

import { useState, useEffect, lazy } from 'react'
import { Info, Play, Plus, Share2, Spline, Volume2, VolumeX } from 'lucide-react'
import dynamic from 'next/dynamic';
 
const Footer = lazy(() => import('@/components/footer'));
import { Button } from "@/components/ui/button"
import { CastMember } from "@/components/cast-member-card"
const ReviewCard = lazy(() => import('@/components/review-card'));
import { MovieMetadata } from "@/components/movie-metadata"
import { useParams, useRouter } from 'next/navigation'
const ScrollSection = lazy(() => import('@/components/scroll-section'));
const MovieCard = lazy(() => import('@/components/movie-card'));
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
const TeraboxPopup = lazy(() => import('@/components/terabox-popup'));
import Image from 'next/image'
import Header from '@/components/header';
import { LoadingSpinner } from '@/components/LoadinSpinner';

interface Movie {
  id: string;
  title: string;
  release_date: string;
  overview: string;
  backdrop_path: string;
  vote_average: string;
  poster_path: string;
  tagline: string;
  spoken_languages: Array<{english_name: string}>;
  genres: Array<{name: string}>;
}

interface Review {
  results: Array<{
    id: string;
    author: string;
    content: string;
    created_at: string;
    author_details: {
      avatar_path: string;
      rating: number;
    };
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

export default function MovieDetails() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [videoLink, setVideoLink] = useState("")
  const [movie, setMovie] = useState<Movie | null>(null)
  const [review, setReview] = useState<Review>({results: []})
  const [recommand, setRecommand] = useState<Recommendation>({results: []})

  const params = useParams<{ movies: string; id: string }>()
  const id = params.id

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA'
    }
  }

  const fetchMovieDetails = async (movieId: string) => {
    try {
      await fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US`, options)
        .then(res => res.json())
        .then(res => setMovie(res))
    } catch (error) {
      console.error('Error fetching movie details:', error)
    }
  }

  const fetchingReview = async (moveiid: string) => {
    try {
      await fetch(`https://api.themoviedb.org/3/movie/${moveiid}/reviews?language=en-US&page=1`, {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA'
        }
      })
        .then(res => res.json())
        .then(res => setReview(res))
    } catch (error) {
      console.error('Error fetching movie details:', error)
    }
  }

  const Recommand = async (moveiid :string) => {
    try {
      await fetch(`https://api.themoviedb.org/3/movie/${moveiid}/recommendations?language=en-US&page=1`, {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA'
        }
      })
        .then(res => res.json())
        .then(res => setRecommand(res))
    } catch (error) {
      console.error('Error fetching movie details:', error)
    }
  }

  const fetchVideoLink = async (title :string) => {
    try {
      const moviesRef = collection(db, "movies");
      const q = query(moviesRef, where("title", "==", title));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        setVideoLink(doc?.data().customLink || "No Link Found");
      }
    } catch (error) {
      console.error("Error fetching video link:", error);
    }
  };

  useEffect(() => {
    if (id) {
      fetchMovieDetails(id);
      fetchingReview(id);
      Recommand(id);
    }
  }, [id, fetchMovieDetails]);

  useEffect(() => {
    if (movie?.title) {
      fetchVideoLink(movie.title);
    }
  }, [movie]);

  if (!movie || !review || !recommand) {
    return <LoadingSpinner/> // Display loading state if movie data is not available
  }

 

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative container m-auto h-[90vh]">
          <div className="absolute mt-8 rounded-xl overflow-hidden inset-0">
            <Image
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              width={500}
              height={750}
              className="w-full h-full object-cover"
            />
            <div className="absolute bg-gradient-to bg-black from-background to-background/60 z-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </div>

          <div className="absolute md:max-w-[50%] bottom-0 left-0 right-0 p-3 md:p-12">
            <div className="container rounded-xl bg-gradient-to-tr from-black to-black/30 p-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{movie.title}</h1>
              <p className="max-w-2xl text-lg mb-6">{movie.tagline}</p>

              <div className="flex items-center gap-4">
                <Button className="bg-[#E50914] rounded-2xl hover:outline font-extrabold" onClick={() => setIsPopupOpen(true)} >
                  <Play className="" /> Get Now
                </Button>
                <Button className="border rounded-xl">
                  <Info className="" /> More Info
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto container px-4 md:px-6 py-12">
          <div className="gap-12">
            <div className="w-full m-auto space-y-12 overflow-hidden">
              {/* Languages */}
              <section className="flex gap-3 m-3">
                {movie.spoken_languages?.map((data, index) => (
                  <h2 className="outline p-2 rounded-xl w-fit" key={index}>{data.english_name}</h2>
                ))}
                <h2 className="outline p-2 rounded-xl w-fit">Hindi</h2>
              </section>

              {/* Description */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Description</h2>
                <p className="text-muted-foreground">{movie.overview}</p>
              </section>

              {/* Release Date */}
              <div>
                <h2 className="text-2xl font-semibold mb-4">Release Date</h2>
                <p>{movie.release_date}</p>
              </div>

              {/* Genres */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Genres</h2>
                <div className="flex gap-2">
                  {movie.genres.map((genre, index) => (
                    <h2 key={index} className="bg-[#424242] p-2 rounded-xl">{genre.name}</h2>
                  ))}
                </div>
              </section>
            </div>

            {/* Reviews */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Reviews</h2>
                <div className="space-y-12">
                  {review.results?.map((rev, index) => (
                    <ReviewCard
                      key={index}
                      review={{
                        avatar: rev.author_details.avatar_path,
                        author: rev.author,
                        rating: rev.author_details.rating,
                        content: rev.content
                      }}
                    />
                  ))}
                </div>
              </section>


            {/* Recommended Movies */}
            <section>
                <h2 className="text-2xl font-semibold mb-4">Recommended Movies</h2>
                <ScrollSection title="Recommendations">
                  {recommand.results?.map((data) => (
                    <div key={data.id} className="w-[180px] flex-none">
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
        </div>
      </main>

      {/* Popup for Video Link */}
      <TeraboxPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        link={videoLink || "Link not found"}
      />

      <Footer />
    </div>
  )
}
