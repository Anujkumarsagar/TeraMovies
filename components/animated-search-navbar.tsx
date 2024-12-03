'use client'

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'

// Use environment variable for API key
const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || ''

interface Movie {
    id: number
    title: string
    release_date: string
    poster_path: string
}

export function AnimatedSearchNavbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState<Movie[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)
    const router = useRouter()

    // Memoize router push to prevent unnecessary re-renders
    const navigateToMovie = useCallback((movieId: number) => {
        router.push(`/movies/${movieId}`)
        setIsOpen(false)
    }, [router])

    // Optimize focus effect
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus()
        }
    }, [isOpen])

    // Debounced search with loading state and error handling
    const fetchSearchResults = useCallback(async () => {
        if (!searchQuery.trim()) {
            setSearchResults([])
            return
        }

        setIsLoading(true)
        try {
            const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchQuery)}&include_adult=false&language=en-US&page=1`
            const options = {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: `Bearer ${TMDB_API_KEY}`
                }
            }

            const response = await fetch(url, options)
            if (!response.ok) {
                throw new Error('Failed to fetch search results')
            }
            const data = await response.json()
            setSearchResults(data.results || [])
        } catch (error) {
            console.error('Error fetching search results:', error)
            setSearchResults([])
        } finally {
            setIsLoading(false)
        }
    }, [searchQuery])

    // Debounce search with useEffect
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchSearchResults()
        }, 300)

        return () => clearTimeout(delayDebounceFn)
    }, [fetchSearchResults])

    // Memoize search results rendering to prevent unnecessary re-renders
    const renderedSearchResults = useMemo(() => {
        return searchResults.map((movie) => (
            <Card
                key={movie.id}
                className="bg-card/50 backdrop-blur-sm bg-black border-[--Red] border-2 cursor-pointer hover:bg-card/70 transition-colors"
                onClick={() => navigateToMovie(movie.id)}
            >
                <CardContent className="p-4 flex items-center space-x-4">
                    {movie.poster_path ? (
                        <Image
                            src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                            alt={`${movie.title} poster`}
                            width={64}
                            height={96}
                            className="object-cover rounded"
                            priority={false}
                            loading="lazy"
                        />
                    ) : (
                        <div className="w-16 h-24 bg-gray-700 rounded flex items-center justify-center">
                            No Image
                        </div>
                    )}
                    <div>
                        <h3 className="font-semibold line-clamp-2">{movie.title}</h3>
                        <p className="text-sm text-muted-foreground">
                            {new Date(movie.release_date).getFullYear()}
                        </p>
                    </div>
                </CardContent>
            </Card>
        ))
    }, [searchResults, navigateToMovie])

    return (
        <div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(true)}>
                <Search className="h-5 w-5" />
                <span className="sr-only">Open search</span>
            </Button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50"
                    >
                        <div className="container mx-auto px-4 py-8 backdrop-blur-3xl bg-[#E50914]/70 h-[100vh]">
                            <div className="flex items-center justify-between mb-4">
                                <Input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Search for movies..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="flex-grow mr-4 rounded-xl bg-black"
                                />
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className='bg-black text-white p-2 font-bold rounded-full' 
                                    onClick={() => setIsOpen(false)}
                                >
                                    <X className="h-5 w-5" />
                                    <span className="sr-only">Close search</span>
                                </Button>
                            </div>
                            {isLoading ? (
                                <div className="flex justify-center items-center h-[90%]">
                                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-white"></div>
                                </div>
                            ) : searchResults.length > 0 ? (
                                <div className="grid bg-black p-3 h-[90%] overflow-y-scroll rounded-xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {renderedSearchResults}
                                </div>
                            ) : searchQuery.trim() ? (
                                <div className="flex justify-center items-center h-[90%] text-white">
                                    No results found
                                </div>
                            ) : null}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}