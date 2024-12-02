import { Star } from 'lucide-react'
import { Badge } from "@/components/ui/badge"

interface MovieMetadataProps {
  year: string
  languages: string[]
  imdbRating: number
  streamRating: number
  genres: string[]
}

export function MovieMetadata({ year, languages, genres }: MovieMetadataProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-2">Released Year</h3>
        <p>{year}</p>
      </div>
      
      <div>
        <h3 className="text-sm font-medium mb-2">Available Languages</h3>
        <div className="flex flex-wrap gap-2">
          {languages}
        </div>
      </div>

      
      <div>
        <h3 className="text-sm font-medium mb-2">Genres</h3>
        <div className="flex flex-wrap gap-2">
          {genres.map(genre => (
            <Badge key={genre} variant="outline">{genre}</Badge>
          ))}
        </div>
      </div>
    </div>
  )
}

