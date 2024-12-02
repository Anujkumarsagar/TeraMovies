import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t bg-background/50 backdrop-blur-sm">
      <div className="container px-4 md:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <span className="text-red-600 font-bold text-2xl">TeraMovies</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your ultimate streaming destination for entertainment.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-4">Movies</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/movies">Genres</Link></li>
              <li><Link href="/movies">Trending</Link></li>
              <li><Link href="/movies">New Release</Link></li>
              <li><Link href="/movies">Popular</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#contactus">Contact Us</Link></li>
     
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <Link href="https://www.facebook.com/profile.php?id=100017022510939" className="text-muted-foreground hover:text-foreground">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="https://www.linkedin.com/in/anuj-kumar-57a416277/" className="text-muted-foreground hover:text-foreground">
                <Linkedin className="h-5 w-5"/>
                <span className="sr-only">Linkdin</span>
              </Link>
              <Link href="https://www.instagram.com/2_._anuj_._2/" className="text-muted-foreground hover:text-foreground">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2024 StreamVibe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

