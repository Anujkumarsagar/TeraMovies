'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'

interface Movie {
    id: number
    title: string
    release_date: string
    poster_path: string
}

export default function AnimatedSearchNavbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [searchResults, setSearchResults] = useState<Movie[]>([])
    const inputRef = useRef<HTMLInputElement>(null)
    const router = useRouter()

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus()
        }
    }, [isOpen])

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchQuery) {
                fetchSearchResults()
            } else {
                setSearchResults([])
            }
        }, 300)

        return () => clearTimeout(delayDebounceFn)
    }, [searchQuery])

    const fetchSearchResults = async () => {
        const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchQuery)}&include_adult=false&language=en-US&page=1`
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA'
            }
        }

        try {
            const response = await fetch(url, options)
            const data = await response.json()
            setSearchResults(data.results)
        } catch (error) {
            console.error('Error fetching search results:', error)
        }
    }

    const handleMovieClick = (movieId: number) => {
        router.push(`/movies/${movieId}`)
        setIsOpen(false)
    }

    return (
        <div className=''>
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
                        className="fixed inset-0   z-50"
                    >
                        <div className="container mx-auto px-4 py-8 backdrop-blur-3xl bg-[#E50914]/70  h-[100vh]">
                            <div className="flex items-center justify-between mb-4">
                                <Input
                                    ref={inputRef}
                                    type="text"
                                    placeholder="Search for movies..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="flex-grow mr-4 rounded-xl  bg-black"
                                />
                                <Button variant="ghost" size="icon" className=' bg-black text-white p-2 font-bold rounded-full' onClick={() => setIsOpen(false)}>
                                    <X className="h-5 w-5  " />
                                    <span className="sr-only">Close search</span>
                                </Button>
                            </div>
                            {searchResults.length > 0 && (
                                <div className="grid bg-black p-3 h-[90%] overflow-y-scroll rounded-xl grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">
                                    {searchResults.map((movie) => (
                                        <Card
                                            key={movie.id}
                                            className="bg-card/50 backdrop-blur-sm bg-black border-[--Red] border-2 cursor-pointer hover:bg-card/70 transition-colors"
                                            onClick={() => handleMovieClick(movie.id)}
                                        >
                                            <CardContent className="p-4 flex items-center space-x-4">
                                                <Image
                                                    src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                                                    alt={`${movie.title} poster`}
                                                    width={64}
                                                    height={96}
                                                    className="object-cover rounded"
                                                />
                                                <div>
                                                    <h3 className="font-semibold">{movie.title}</h3>
                                                    <p className="text-sm text-muted-foreground">
                                                        {new Date(movie.release_date).getFullYear()}
                                                    </p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
