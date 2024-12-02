"use client"

import { MovieHero } from "@/components/movie-hero"
import { GenresGrid } from "@/components/genres-grid"
import { ScrollSection } from "@/components/scroll-section"
import { MovieCard } from "@/components/movie-card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useEffect, useState } from "react"

interface Movie {
  id: string
  title: string
  original_title: string
  name: string
  poster_path: string
  release_date?: string
  first_air_date?: string
  vote_average: string
}

export default function MoviesAndShows() {

  const trendingurl = 'https://api.themoviedb.org/3/trending/movie/day?language=en-US';
  const popularityurl = `https://api.themoviedb.org/3/discover/movie?include_adult=true&include_video=false&language=en-US&page=1&sort_by=popularity.insc&with_release_type=2|3&release_date.gte={min_date}&release_date.lte={max_date}`
  const toprated = `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=vote_average.desc&without_genres=99,10755&vote_count.gte=200`

  const recenseries = `'https://api.themoviedb.org/3/discover/tv?include_adult=true&language=en-US&page=1&sort_by=popularity.desc&air_date.lte={max_date}&air_date.gte={min_date}`

  const topratedseries = `https://api.themoviedb.org/3/discover/tv?include_adult=true&language=en-US&page=2&sort_by=vote_average.desc&vote_count.gte=200`

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA",
    }
  }

  // fetch trending movies
  const [movies, setMovies] = useState<Movie[]>([]);
  //top Rated
  const [topRated, setToprated] = useState<Movie[]>([]);
  const [error, setError] = useState<string | null>(null);

  //top rated series
  const [topRatedseries, setTopratedseries] = useState<Movie[]>([]);

  //popular movies
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [min_date, setMinDate] = useState('2022-01-01');
  const [max_date, setMaxDate] = useState('2022-12-31');

  //recent series
  const [recentSeries, setRecentSeries] = useState<Movie[]>([]);

  useEffect(() => {
    const minDate = new Date().toISOString().split('T')[0];
    const maxDate = "2020-12-31";
    setMinDate(minDate);
    setMaxDate(maxDate);
  }, []); // Empty dependency array to set initial date range on component mount

  // fetch popular movies
  const findPopular = async () => {
    await fetch(popularityurl.replace('{min_date}', min_date).replace('{max_date}', max_date), options)
      .then((res) => res.json())
      .then((json) => setPopularMovies(json.results)) 

      console.log(new Date().toISOString().split('T')[0])

  }
  const SeriesRecent = async () => {
    await fetch(recenseries.replace('{min_date}', min_date).replace('{max_date}', max_date), options)
      .then((res) => res.json())
      .then((json) => setRecentSeries(json)) 

      console.log(new Date().toISOString().split('T')[0])

  }

  // fetch top rated movies
  const findTopRated = async () => {
    await fetch(toprated, options)
      .then((res) => res.json())
      .then((json) => setToprated(json.results)) // Assuming the movies are in the 'results' field
      .catch((error) => setError(error));
  }
  const findTopRatedSeries = async () => {
    await fetch(topratedseries, options)
      .then((res) => res.json())
      .then((json) => setTopratedseries(json.results)) // Assuming the movies are in the 'results' field
      .catch((error) => setError(error));
  }

  const findTrending = async () => {
    await fetch(trendingurl, options)
      .then((res) => res.json())
      .then((json) => setMovies(json.results)) // Assuming the movies are in the 'results' field
      .catch((error) => setError(error));
  }

  useEffect(() => {
    findPopular();
    SeriesRecent();
    findTopRatedSeries();
    findTopRated();
    findTrending();
  }, []); 

  console.log("Popular", popularMovies)
  console.log("Top Rated", topRated)
  console.log("Top Rated Series", topRatedseries)
  console.log("Recent Series", recentSeries)

  if (error) return <div>{error}</div>;
  if (!movies.length) return null;
  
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
                <div key={movie.id} className="w-[180px] flex-none">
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
                <div key={movie.id} className="w-[180px] flex-none">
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
                <div key={movie.id} className="w-[180px] flex-none">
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
                <div key={movie.id} className="w-[180px] flex-none">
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
