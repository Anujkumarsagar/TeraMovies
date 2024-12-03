"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore'
import { auth, db } from '@/lib/firebase'
import Image from 'next/image'

interface Movie {
  id: string;
  title: string;
  customLink: string;
}

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [customLink, setCustomLink] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user)
      } else {
        router.push('/admin/login')
      }
    })

    return () => unsubscribe()
  }, [router])

  useEffect(() => {
    const q = query(collection(db, 'movies'), orderBy('title'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const moviesData: Movie[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Movie))
      setMovies(moviesData)
    })

    return () => unsubscribe()
  }, [])

  const searchMovies = async () => {
    if (!searchQuery.trim()) return

    const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchQuery)}&include_adult=false&language=en-US&page=1`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA`
      }
    };
  
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`Error: ${response.status}`);
      const data = await response.json();
      setSearchResults(data.results.filter((movie: any) => movie.poster_path));
    } catch (error) {
      console.error('API request failed:', error);
    }
  };

  const addMovie = async (movie: any) => {
    if (!customLink.trim()) {
      alert('Please enter a custom link')
      return
    }

    try {
      const movieData = {
        title: movie.title,
        tmdbId: movie.id,
        customLink: customLink,
        posterPath: movie.poster_path,
        releaseDate: movie.release_date
      }

      await addDoc(collection(db, 'movies'), movieData)
      setCustomLink('')
      setSearchResults([])
      setSearchQuery('')
    } catch (error) {
      console.error("Error adding movie: ", error)
      alert('Failed to add movie')
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>
      
      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h2 className="text-lg font-medium text-gray-900">Search Movies</h2>
          <div className="mt-2 max-w-xl text-sm text-gray-500">
            <p>Search for movies using the TMDB API and add custom links.</p>
          </div>
          <form className="mt-5 sm:flex sm:items-center" onSubmit={(e) => { e.preventDefault(); searchMovies(); }}>
            <div className="w-full sm:max-w-xs">
              <label htmlFor="search" className="sr-only">
                Search movies
              </label>
              <input
                type="text"
                name="search"
                id="search"
                className="shadow-sm focus:ring-red-500 focus:border-red-500 block w-full sm:text-sm border-gray-300 rounded-md"
                placeholder="Search movies"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="mt-3 w-full inline-flex items-center justify-center px-4 py-2 border border-transparent shadow-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {searchResults.length > 0 && (
        <div className="bg-white shadow sm:rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h2 className="text-lg font-medium text-gray-900">Search Results</h2>
            <ul className="mt-3 divide-y divide-gray-200">
              {searchResults.map((movie: any) => (
                <li key={movie.id} className="py-4 flex items-center justify-between">
                  <div className="flex items-center">
                    {movie.poster_path && (
                      <Image 
                        src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                        alt={movie.title}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                    )}
                    <p className="ml-4 text-sm font-medium text-gray-900">{movie.title}</p>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="text"
                      placeholder="Custom link"
                      className="shadow-sm focus:ring-red-500 focus:border-red-500 block w-full sm:text-sm border-gray-300 rounded-md mr-2"
                      value={customLink}
                      onChange={(e) => setCustomLink(e.target.value)}
                    />
                    <button
                      onClick={() => addMovie(movie)}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      Add
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 w-fit">
          <h2 className="text-lg font-medium text-gray-900">Added Movies</h2>
          <ul className="mt-3 divide-y divide-gray-200">
            {movies.map((movie) => (
              <li key={movie.id} className="py-4 flex-wrap flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900">{movie.title}</p>
                <p className="text-sm text-gray-500">{movie.customLink}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
