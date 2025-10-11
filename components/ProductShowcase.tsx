"use client"

import Image from "next/image"
import { AnimatedSection } from "./AnimatedSection"

export function ProductShowcase() {
  const products = [
    { id: 1, alt: "Look 1", src: "/images/p3.jpeg" , price: "$100" , name: "Black dress" },
    { id: 2, alt: "Look 2", src: "/images/p8.jpeg" , price: "$130" , name: "Red dress" },
    { id: 3, alt: "Look 3", src: "/images/p4.jpeg" , price: "$140" , name: "Black dress" },
 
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

          <div className="grid grid-cols-2  md:grid-cols-3 cursor-pointer md:gap-4">
            {products.map((p) => (
              <figure key={p.id} className="w-full py-2">
                <div className=" w-full overflow-hidden">
                  <Image src={p.src || "/placeholder.svg"} alt={p.alt} className="h-full w-full object-contain" 
                  width={500}
                  height={500}
                  
                  />
              {/* <div className="flex  flex-col w-full">
              <h3 className="text-sm invert pt-2 border-b border-gray-400 text-black md:text-lg uppercase font-normal tracking-normal px-2">
                {p.name}
               </h3>
               <h4 className="text-sm  md:text-lg   uppercase font-normal tracking-widest px-2">
                {p.price}
               </h4>
              </div> */}
                </div>
              </figure>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  )
}
