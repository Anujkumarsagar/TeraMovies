import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

interface CastMemberProps {
  name: string
  image: string
  role?: string
}

export function CastMember({ name, image, role }: CastMemberProps) {
  return (
    <Card className="bg-card/50   bg-[#E50914] border-0">
      <CardContent className="p-1 ">
       
        <div className="text-center">
          <h4 className="text-sm font-medium">{name}</h4>
          {/* {role && <p className="text-xs text-muted-foreground">{role}</p>} */}
        </div>
      </CardContent>
    </Card>
  )
}

