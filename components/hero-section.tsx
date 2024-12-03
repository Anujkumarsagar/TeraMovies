import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center text-center py-32">
      <div className=" rounded-xl  max-h-[70%]  overflow-hidden mt-10">
        <Image
          src="https://i.pinimg.com/736x/5c/f7/11/5cf711f815da2871c3d46c5cba313fda.jpg"
          alt="Hero background"
          fill
          className="object-cover rounded-xl "
          priority
        />
      </div>
      <div className=" bg-grid-pattern  opacity-10 z-10 " />
      <div className="  bg-gradient-to bg-black from-background to-background/60 z-20" />
      <div className=" bg-[#0a2d0a44] scale-90 bottom-0 border p-4 rounded-2xl  px-4 md:px-6 z-30">
        <h1 className="text-3xl sm:text-5xl  md:text-6xl font-bold tracking-tight mb-8">
          The Best Streaming Experience
        </h1>
        <p className="max-w-[600px] text-muted-foreground  mx-auto mb-8">
          StreamVibe is the best streaming experience for watching your favorite movies and shows on-demand, anytime, anywhere. With
          StreamVibe, you get a wide selection of content, including the latest blockbusters, classic movies, popular TV shows, and more.
        </p>
        <Button  className="bg-[#E50914] text-xl rounded-xl hover:bg-red-700 bottom-0">
          Start Watching Now
        </Button>
      </div>
    </section>
  )
}

