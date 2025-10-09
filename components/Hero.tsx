import Image from "next/image";
import { AnimatedSection } from "./AnimatedSection";

export function Hero() {
 return (
   <section className="">
     <AnimatedSection>
       <div className="mx-auto w-full">
         <figure className="relative">
           <Image src="/images/homebanner.svg" alt="Editorial campaign banner" 
           className="w-full h-auto" 
           width={1000}
           height={1000}
           />
        
         </figure>
       </div>
     </AnimatedSection>
   </section>
 )
}
