"use client"

import Link from "next/link"
import { Search } from "lucide-react"
import { ShoppingCart } from "lucide-react"
import { useState, useEffect } from "react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed w-full top-0 z-50  transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60' 
        : 'bg-transparent'
    }`}>
      <div className="mx-auto flex w-full items-center justify-between px-4 py-2 md:px-6">
        {/* Brand */}
        <Link href="/" className="lg:text-lg text-base font-semibold tracking-widest" aria-label="Homepage">
          {/* <span className="select-none uppercase font-normal tracking-tight">dolcee & Farniente</span> */}
          <span className="select-none uppercase font-normal text-black  tracking-tight">D&F</span>
        </Link>

        {/* Nav */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8  lg:text-lg text-base tracking-widest text-black">
            <li>
              <Link className="hover:opacity-70 transition-opacity" href="#">
                WOMEN
              </Link>
            </li>
            <li>
              <Link className="hover:opacity-70 transition-opacity" href="#">
                MEN
              </Link>
            </li>
            <li>
              <Link className="hover:opacity-70 transition-opacity" href="#">
                JEWELRY
              </Link>
            </li>
            <li>
              <Link className="hover:opacity-70 transition-opacity" href="#">
                GIFTS
              </Link>
            </li>
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Search className="lg:w-6 lg:h-6 w-4 h-4 md:w-5 md:h-5 text-black" />
          <button
            className="hidden text-sm tracking-widest hover:opacity-70 transition-opacity md:inline"
            aria-label="Search"
          >
          
          </button>
          <ShoppingCart className="lg:w-6 lg:h-6 w-4 h-4 md:w-5 md:h-5 text-black" />
          <button className="text-sm tracking-widest hover:opacity-70 transition-opacity" aria-label="Cart">
         
          </button>
        </div>
      </div>
    </header>
  )
}
