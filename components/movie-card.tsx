import { useRouter } from 'next/navigation'
import Image from "next/image"
import { Play } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface MovieCardProps {
  id: string
  title: string
  image: string
  year?: string
  rating?: string
}

interface StyleProps {
  className?: string
  onClick?: () => void
}

interface ImageProps {
  src: string
  alt: string
  fill?: boolean
  className?: string
}

interface ButtonProps {
  size?: "icon"
  className?: string
  children?: React.ReactNode
}

export function MovieCard({ id, title, image, year, rating }: MovieCardProps) {
  const router = useRouter()

  // Define a fallback image for when the image URL is invalid
  const fallbackImage = '/path/to/fallback-image.jpg'

  return (
    <Card  
      className="  bg-[#1414] group relative overflow-hidden rounded-xl  cursor-pointer"
      onClick={() => router.push(`/movies/${id}`)}
    >
      <CardContent className="p-0 rounded-xl overflow-hidden ">
        <div className="relative aspect-[2/3] overflow-hidden rounded-lg">
          <Image
            src={image || fallbackImage}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100" />
          <Button
            size="icon"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100"
          >
            <Play className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-2">
          <h3 className="font-medium leading-none">{title}</h3>
          {(year || rating) && (
            <p className="mt-1 text-sm text-muted-foreground">
              {year} {rating && `• ${rating}`}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
