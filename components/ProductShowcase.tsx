"use client"

import Image from "next/image"
import { AnimatedSection } from "./AnimatedSection"

export function ProductShowcase() {
  const products = [
    { id: 1, alt: "Look 1", src: "/images/1.jpg" , price: "$100" , name: "Black dress" },
    { id: 2, alt: "Look 2", src: "/images/2.jpg" , price: "$130" , name: "Red dress" },
    { id: 3, alt: "Look 3", src: "/images/3.jpg" , price: "$140" , name: "Black dress" },
    { id: 4, alt: "Look 4", src: "/images/4.jpg" , price: "$150" , name: "Red dress" },
    { id: 5, alt: "Look 5", src: "/images/5.jpg" , price: "$160" , name: "Red dress" },
    { id: 6, alt: "Look 6", src: "/images/6.jpg" , price: "$120" , name: "Red dress" },
    { id: 7, alt: "Look 7", src: "/images/1.jpg" , price: "$90" , name: "Black dress" },
    { id: 8, alt: "Look 8", src: "/images/2.jpg" , price: "$110" , name: "Red dress" },
  ]

  return (
    <section aria-labelledby="latest-collection-heading" className="py-12 md:py-16">
      <AnimatedSection>
        <div className="mx-auto w-full px-4 md:px-6">
          <header className="mb-8 md:mb-10">
            <h2 id="latest-collection-heading" className="text-4xl uppercase md:text-6xl font-light tracking-tight text-balance">
              Latest Collection
            </h2>
            <p className="mt-6 text-base md:text-xl font-normal leading-relaxed text-pretty">
              A poetic blend of light, movement, and ethereal silhouettes – explore the new collection.
            </p>
          </header>

          <div className="grid grid-cols-2  md:grid-cols-4 md:gap-4">
            {products.map((p) => (
              <figure key={p.id} className="w-full py-2">
                <div className=" w-full overflow-hidden">
                  <Image src={p.src || "/placeholder.svg"} alt={p.alt} className="h-full w-full object-contain" 
                  width={500}
                  height={500}
                  
                  />
              <div className="flex  flex-col w-full">
              <h3 className="text-sm invert pt-2 border-b border-gray-400 text-black md:text-lg uppercase font-normal tracking-normal px-2">
                {p.name}
               </h3>
               <h4 className="text-sm  md:text-lg   uppercase font-normal tracking-widest px-2">
                {p.price}
               </h4>
              </div>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  )
}
