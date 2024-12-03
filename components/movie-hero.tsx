import Image from "next/image";
import { Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import dynamic from "next/dynamic";
const TeraboxPopup = dynamic(() => import("./terabox-popup"), { ssr: false });

interface MovieHeroProps {
  title: string;
  description?: string;
  image: string;
}

export default function MovieHero({ title, description, image }: MovieHeroProps) {
  const [isPopupOpen, setIsPopupOpen] = useState(false)
  const [videoLink, setVideoLink] = useState("");
  useEffect(() => {
    const fetchVideoLink = async () => {
      try {
        const moviesRef = collection(db, "movies"); // Assuming "movies" is the collection name
        const q = query(moviesRef, where("title", "==", title));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          setVideoLink(doc.data().customLink); // Ensure the document has a field 'videoLink'
        }
      } catch (error) {
        console.error("Error fetching video link:", error);
      }
    };

    fetchVideoLink();
  }, [title]);



  return (
    <div className="relative h-[90vh] min-h-[600px] w-full">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover"
        loading="lazy"

      />
      {/* Gradient Overlay */}
      <div className="absolute  inset-0 bg-gradient-to-t from-black via-black/70 to-transparent z-10" />

      <div className="absolute bottom-0 left-0 right-0  p-6 md:p-12 z-20">
        <div className="container">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{title}</h1>
          {description && (
            <p className="max-w-2xl text-lg text-muted-foreground mb-6">
              {description}
            </p>
          )}
          <div className="flex  gap-4">
            <Button className="bg-[#E50914] rounded-2xl font-extrabold" onClick={() => setIsPopupOpen(true)} >
              <Play className="mr-2 h-5 w-5 " /> Play Now
            </Button>
            <Button className="border rounded-xl">
              <Info className="mr-2 h-5 w-5" /> More Info
            </Button>
          </div>
        </div>
      </div>

      <TeraboxPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        link={videoLink ? videoLink : "Not available"}
      />
    </div>
  );
}
