'use client'

import React, { memo } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { AnimatedSearchNavbar } from "./animated-search-navbar"

// Type for Navigation Item
type NavItem = {
  href: string
  label: string
  className?: string
}

// Navigation items for DRY principle and easier maintenance
const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies & Shows" },
  { href: "/support", label: "Support" }
]

// Props type for NavLinks
type NavLinksProps = {
  isMobile?: boolean
  className?: string
}

// Memoized navigation links to prevent unnecessary re-renders
const NavLinks: React.FC<NavLinksProps> = memo(({ 
  isMobile = false, 
  className 
}) => {
  const getLinkClassName = (item: NavItem) => {
    const baseClasses = isMobile 
      ? "text-lg font-medium py-2 hover:bg-[--Red] rounded-full transition-colors block" 
      : "text-foreground/60 hover:text-foreground transition-colors"
    
    return `${baseClasses} ${item.className || ''} ${className || ''}`
  }

  return (
    <>
      {NAV_ITEMS.map((item) => (
        <Link 
          key={item.href}
          href={item.href}
          className={getLinkClassName(item)}
        >
          {item.label}
        </Link>
      ))}
    </>
  )
})

// Explicitly name the component for better debugging
NavLinks.displayName = 'NavLinks'

// Header component with explicit typing
export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 w-full z-50 px-6 bg-black/70 backdrop-blur-sm ">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo with improved accessibility and performance */}
        <Link 
          href="/" 
          className="flex items-center "
          aria-label="TeraMovies Home"
        >
          <span className="text-[--Red] bg-transparent font-bold text-2xl">
            TeraMovies
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <NavLinks />
        </nav>

        {/* Right side actions */}
        <div className="flex items-center space-x-4">
          {/* Search component */}
          <AnimatedSearchNavbar />

          {/* Sign In Button */}
          <Link 
            href="/signin" 
            className="hidden md:inline-flex"
            aria-label="Sign In"
          >
            <Button className="rounded-full border bg-[--Red]">Sign In</Button>
          </Link>

          {/* Mobile Menu Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden"
                aria-label="Open Menu"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-black">
              <nav className="flex flex-col space-y-4 mt-8 text-white">
                <NavLinks 
                  isMobile={true} 
                  className="w-full text-center"
                />
                
                <Link 
                  href="/signin" 
                  className="mt-4"
                  aria-label="Sign In"
                >
                  <Button 
                    className="w-full bg-[#E50914] font-lg rounded-full hover:bg-[#b72930]"
                  >
                    Sign In
                  </Button>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}