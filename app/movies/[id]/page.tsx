"use client"

import { useState, useEffect } from 'react'
import { Info, Play, Plus, Share2, Spline, Volume2, VolumeX } from 'lucide-react'
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CastMember } from "@/components/cast-member-card"
import { ReviewCard } from "@/components/review-card"
import { MovieMetadata } from "@/components/movie-metadata"
import { useParams, useRouter } from 'next/navigation'
import { ScrollSection } from '@/components/scroll-section'
import { MovieCard } from '@/components/movie-card'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { title } from 'process'
import { TeraboxPopup } from '@/components/terabox-popup'

export default function MovieDetails() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [videoLink, setVideoLink] = useState("");
  const [isMuted, setIsMuted] = useState(true)
  const [movie, setMovie] = useState(null)
  const [review, setReview] = useState()
  const [recommand, setRecommand] = useState()

  const params = useParams<{ movies: string; id: string }>()
  // const router = useRouter()
  // console.log(router) : string
  // const { id } = route // Dynamically get the 'id' from the URL
  const id = params.id
  console.log(id)

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA'
    }
  }

  const fetchMovieDetails = async (movieId: string) => {
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US`, options).then(res => res.json())
        .then(res => setMovie(res))
    } catch (error) {
      console.error('Error fetching movie details:', error)
    }
  }
  const fetchingReview = async (moveiid: string) => {
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${moveiid}/reviews?language=en-US&page=1`, {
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
  const Recommand = async (moveiid) => {
    try {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${moveiid}/recommendations?language=en-US&page=1`, {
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


  const fetchVideoLink = async (title) => {
    try {
      const moviesRef = collection(db, "movies");
      const q = query(moviesRef, where("title", "==", title));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        setVideoLink(doc.data().customLink || "No Link Found");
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
  }, [id]);

  useEffect(() => {
    if (movie?.title) {
      fetchVideoLink(movie.title);
    }
  }, [movie]);


  if (!movie || !review || !recommand) {
    return <Spline /> // Display loading state if movie data is not available
  }




  console.log("Video Link", videoLink)








  console.log("Movie Details", movie)
  console.log("Review Details", review)
  console.log("Recommand Details", recommand)
  return (
    <div className="min-h-screen   bg-black text-white">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative container m-auto h-[90vh]">
          <div className="absolute mt-8 rounded-xl overflow-hidden inset-0 " >

            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
            <div className=" absolute   bg-gradient-to bg-black from-background to-background/60 z-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </div>

          <div className="absolute md:max-w-[50%] bottom-0 left-0 right-0 p-3 md:p-12">
            <div className="container rounded-xl bg-gradient-to-tr from-black to-black/30 p-4 ">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">{movie.title}</h1>
              <p className="max-w-2xl text-lg mb-6">{movie.tagline}</p>

              <div className="flex  items-center gap-4">
                <Button className="bg-[#E50914] rounded-2xl  hover:outline font-extrabold" onClick={() => setIsPopupOpen(true)} >
                  <Play className="  " /> Get Now
                </Button>
                <Button className="border rounded-xl">
                  <Info className="  " /> More Info
                </Button>

              </div>
            </div>
          </div>
        </section>

        <div className=" mx-auto container px-4 md:px-6 py-12">
          <div className="gap-12">
            <div className=" w-full  m-auto space-y-12 overflow-hidden">
              {/* languages */}
              <section className='flex gap-3 m-3'>
                {movie.spoken_languages?.map((data, index) => (
                  <h2 className='outline p-2 rounded-xl w-fit'>{data.english_name}</h2>
                ))}
                <h2 className='outline p-2 rounded-xl w-fit'>Hindi</h2>
              </section>
              {/* Description */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Description</h2>
                <p className="text-muted-foreground">{movie.overview}</p>
              </section>

              {/* //realse release_date */}

              <div>
                <h2 className="text-2xl font-semibold mb-4">Release Date</h2>
                <p>{movie.release_date}</p>
              </div>
              {/* Cast */}
              <section>
                <h2 className="text-2xl font-semibold mb-4">Genres</h2>
                <div className="flex gap-2">
                  {movie.genres.map((actor, i) => (
                    <CastMember
                      key={actor.id}
                      name={actor.name}
                    // image={actor.image || "/placeholder.svg"}
                    // role={actor.role}
                    />
                  ))}
                </div>
              </section>

              {/* recommendaiton */}

              <ScrollSection title="Recommondations " >
                {recommand.results.map((data) => (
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


              {/* Reviews */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold">Reviews</h2>
                  <Button variant="outline">Add Your Review</Button>
                </div>
                <div className="space-y-4">
                  {review.results.map((data, i) => (
                    <ReviewCard
                      key={i}
                      author={data.author_details.name}
                      rating={data.author_details.rating}
                      content={data.content}
                      avatar={`https://image.tmdb.org/t/p/w500${data.author_details.avatar_path}`}
                    />
                  ))}
                </div>
              </section>
            </div>

            {/* Metadata Sidebar */}
            {/* <div>
              <MovieMetadata
                year={movie.release_date}
                languages={movie.original_language}
                genres={movie.genres}
              />

              
            </div> */}
          </div>
        </div>
        {
          videoLink && <TeraboxPopup
            isOpen={isPopupOpen}
            onClose={() => setIsPopupOpen(false)}
            link={videoLink}
          />
        }
      </main>

      <Footer />
    </div >
  )
}
