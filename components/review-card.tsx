import { Star } from 'lucide-react'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Image from "next/image"



interface ReviewCardProps {
  review: {
    avatar: string;
    author: string;
    rating: number ;
    content: string;
    review: string
  };
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <Card className="bg-card/50  bg-gray-400">
      <CardHeader className="flex scale-75 flex-row items-center gap-4">
        <Image
          src={review.avatar}
          alt={review.author}
          width={40}
          height={40}
          className="rounded-full"
        />
        <div>
          <h4 className="font-medium">{review.author}</h4>
        
        </div>
        <div className="mx-auto flex items-center">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${i < review.rating ? "fill-primary text-primary" : "fill-muted text-muted-foreground"}`}
            />
          ))}
          <span className="ml-2 text-sm">{review.rating}</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm w-[70%] text-muted-foreground">{review.content}</p>
      </CardContent>
    </Card>
  )
}
