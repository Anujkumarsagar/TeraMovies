import { Star } from 'lucide-react'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Image from "next/image"

interface ReviewCardProps {
  author: string
  rating: number
  content: string
  location: string
  avatar: string
}

export function ReviewCard({ author, rating, content, avatar }: ReviewCardProps) {
  return (
    <Card className="bg-card/50 bg-gray-400">
      <CardHeader className="flex flex-row items-center gap-4">
        <Image
          src={avatar}
          alt={author}
          width={40}
          height={40}
          className="rounded-full"
        />
        <div>
          <h4 className="font-medium">{author}</h4>
        
        </div>
        <div className="ml-auto flex items-center">
          {Array.from({ length: rating }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < rating ? "fill-primary text-primary" : "fill-muted text-muted-foreground"}`}
            />
          ))}
          <span className="ml-2 text-sm">{rating}</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{content}</p>
      </CardContent>
    </Card>
  )
}

