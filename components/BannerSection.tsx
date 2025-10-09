import Image from "next/image";
import { AnimatedSection } from "./AnimatedSection";

export function BannerSection() {
 return (
   <section className="">
     <AnimatedSection delay={0.2}>
       <figure className="relative">
         <Image src="/images/sectionbanner.svg" alt="Seasonal highlights banner" className="block w-full h-auto" 
         width={1000}
         height={1000}
         />
         
       </figure>
     </AnimatedSection>
   </section>
 )
}
