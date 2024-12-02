"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useRouter } from "next/navigation"

const movieThumbnails = Array(12).fill("/placeholder.svg")

const faqs = [
  {
    question: "What is StreamVibe?",
    answer: "StreamVibe is a streaming service that allows you to watch movies and shows on demand."
  },
  {
    question: "How much does StreamVibe cost?",
    answer: "StreamVibe offers different subscription plans starting from $9.99 per month."
  },
  {
    question: "What content is available on StreamVibe?",
    answer: "StreamVibe offers a wide variety of movies, TV shows, documentaries, and original content."
  },
  {
    question: "How can I watch StreamVibe?",
    answer: "You can watch StreamVibe on any device through our website or mobile apps."
  },
  {
    question: "How do I sign up for StreamVibe?",
    answer: "You can sign up for StreamVibe by visiting our website and clicking the 'Start Free Trial' button."
  },
  {
    question: "What is the StreamVibe free trial?",
    answer: "StreamVibe offers a 30-day free trial for new users to experience our service."
  },
  {
    question: "How do I contact StreamVibe customer support?",
    answer: "You can contact our support team through the contact form on this page or email us directly."
  },
  {
    question: "What are the StreamVibe payment methods?",
    answer: "We accept all major credit cards, PayPal, and other popular payment methods."
  }
]

export default function Support() {
  const router = useRouter();

  const moviethumbnails = `https://api.themoviedb.org/3/trending/movie/day?language=en-US`
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjZlMDRjZDgxYTAwOTdhNWMxNmE0ODU5NjQwNjU1MyIsIm5iZiI6MTczMjg2MjE4NC4yMTEsInN1YiI6IjY3NDk2MGU4MTBhYTAzMTk4NjdlMzJmMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.v9V6XGWPp5O8_jONbhOny4rUBSSHfzWn0SWOJy4HSoA",
    }
  }

  const [movieThumbnails, setmovieThumbnails] = useState([{}])
  const [error, setError] = useState(null);


  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    agreed: false
  })

  //fetch thumbnails
  const thumbnails = async () => {
    await fetch(moviethumbnails, options)
      .then((res) => res.json())
      .then((json) => setmovieThumbnails(json.results)) // Assuming the movies are in the 'results' field
      .catch((error) => setError(error));
  }


  useEffect(() => {
    thumbnails()
  }, [])

  console.log("thumbnail", movieThumbnails)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  return (
    <div className="min-h-screen bg-black  text-white">
      <Header />
      
      <main className="container m-auto px-4 md:px-6 py-12 pt-16 ">
        <div className="grid md:grid-cols-2 gap-12 items-start ">
          {/* Left Column */}
          <div>
            <h1 className="text-4xl font-bold mb-4">Welcome to our support page!</h1>
            <p className="text-muted-foreground mb-8">
              We're here to help you with any problems you may be having with our product.
            </p>
            
            <div className="grid grid-cols-4 gap-4 m-auto">
              {movieThumbnails.slice(0,12).map((movie, i) => (
                <div key={movie.id} className="aspect-[2/3] rounded-xl relative rounded-lg overflow-hidden" onClick={() => router.push(`/movies/${movie.id}`)}>
                  <Image
                    src={ `https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={`${movie.title}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <form id="contactus" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm">First Name</label>
                <Input
                  id="firstName"
                  placeholder="Enter First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="bg-card/50 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm">Last Name</label>
                <Input
                  id="lastName"
                  placeholder="Enter Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="bg-card/50 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm">Email</label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-card/50 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm">Phone Number</label>
              <div className="flex gap-4">
                <Select>
                  <SelectTrigger className="w-[100px] bg-card/50">
                    <SelectValue placeholder="🇮🇳 +91" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in">🇮🇳 +91</SelectItem>
                    <SelectItem value="us">🇺🇸 +1</SelectItem>
                    <SelectItem value="uk">🇬🇧 +44</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="flex-1 bg-card/50 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm">Message</label>
              <Textarea
                id="message"
                placeholder="Enter your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="min-h-[120px] bg-card/50 rounded-xl"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={formData.agreed}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, agreed: checked as boolean })
                }
              />
              <label
                htmlFor="terms"
                className="text-sm text-muted-foreground"
              >
                I agree with Terms of Use and Privacy Policy
              </label>
            </div>

            <Button type="submit" className="w-full rounded-xl bg-red-600 hover:bg-red-700">
              Send Message
            </Button>
          </form>
        </div>

        {/* FAQ Section */}
        <section className="mt-24">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
            <Button className="outline rounded-xl">Ask a Question</Button>
          </div>
          <p className="text-muted-foreground mb-12">
            Got questions? We've got answers! Check out our FAQ section to find answers to the most common questions about StreamVibe.
          </p>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card/50 px-6 rounded-lg border border-border"
              >
                <AccordionTrigger className="text-lg py-6 rounded-xl">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 rounded-xl">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* CTA Section */}
        <section className="mt-24 relative overflow-hidden rounded-lg">
          <div className="m-auto">
            <div className="p-12">
              <h2 className="text-3xl font-bold mb-4">Start your free trial today!</h2>
              <p className="text-muted-foreground mb-8">
                This is a clear and concise call to action that encourages users to sign up for a free trial of StreamVibe.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 rounded-xl">Start a Free Trial</Button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {movieThumbnails.slice(6,12).map((movie, i) => (
                <div key={i} className="aspect-video relative">
                   <Image
                    src={ `https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={`${movie.title}`}
                    fill
                    className="object-cover  rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

