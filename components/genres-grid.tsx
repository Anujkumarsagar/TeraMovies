"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export function GenresGrid() {
  const [genres, setGenres] = useState([]);
  const [moviesByGenre, setMoviesByGenre] = useState({});
  const [error, setError] = useState(null);

  const genreUrl = `https://api.themoviedb.org/3/genre/movie/list?language=en`;
  const movieByGenreUrl = `https://api.themoviedb.org/3/discover/movie`;
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA",
    },
  };

  const fetchGenres = async () => {
    try {
      const response = await fetch(genreUrl, options);
      const data = await response.json();
      setGenres(data.genres);
    } catch (error) {
      setError(error.message);
    }
  };

  const fetchMoviesByGenre = async (genreId) => {
    try {
      const response = await fetch(
        `${movieByGenreUrl}?with_genres=${genreId}`,
        options
      );
      const data = await response.json();
      const filteredMovies = data.results
        .filter((movie) => movie.poster_path)
        .slice(0, 4); // Limit to 4 movies
      setMoviesByGenre((prev) => ({ ...prev, [genreId]: filteredMovies }));
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  useEffect(() => {
    genres.forEach((genre) => {
      fetchMoviesByGenre(genre.id);
    });
  }, [genres]);

  return (
    <section className="py-8">
      <h2 className="text-3xl font-semibold mb-4 ">Our Genres</h2>
      <div className=" gap-3 flex overflow-scroll p-2 scrollbar-hide">
        {genres.map((genre) => (
          <Card key={genre.id} className="w-fit outline  ">
            <CardContent>
              <h3 className="text-xl  font-semibold mb-4 p-2 flex justify-between">{genre.name} <span><ArrowRight/></span></h3>
              <div className="grid grid-cols-2 flex overflow-hidden  gap-4">
                {moviesByGenre[genre.id]?.map((movie) => (
                  <div key={movie.id} className="relative">
                    <Image
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                      width={100}
                      height={100}
                      className="rounded-xl"
                    />
                    {/* <p className="text-sm text-center mt-2">{movie.title}</p> */}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {error && <p className="text-red-500">{error}</p>}
    </section>
  );
}
