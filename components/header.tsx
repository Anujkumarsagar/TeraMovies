"use client"

import Link from "next/link"
import { Search } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Menu, X } from 'lucide-react'


import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { AnimatedSearchNavbar } from "./animated-search-navbar"


export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0  w-full z-50  px-6 bg-black/70 backdrop-blur-sm border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center ">
          <span className="  bg-opacity-0 text-[--Red] bg-transparent font-bold text-2xl">TeraMovies</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="text-foreground/60 hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/movies" className="text-foreground/60 hover:text-foreground transition-colors">
            Movies & Shows
          </Link>
          <Link href="/support" className="text-foreground/60 hover:text-foreground transition-colors">
            Support
          </Link>
         
        </nav>
        <div className="flex items-center  space-x-4">
          <AnimatedSearchNavbar />
          <Link href="/signin" className="hidden md:inline-flex">
            <Button variant="outline">Sign In</Button>
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-8 text-white">
                <Link href="/" className="text-lg font-medium">
                  <div className="h-23 w-full bg-black " />
                  Home
                </Link>
                <Link href="/movies" className="text-lg font-medium">
                  Movies & Shows
                </Link>
                <Link href="/support" className="text-lg font-medium">
                  Support
                </Link>
               
                <Link href="/signin">
                  <Button className="w-full bg-[#E50914]  font-lg rounded-full hover:bg-[#b72930]">Sign In</Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

