import Image from "next/image";
import { AnimatedSection } from "./AnimatedSection";

export function Hero() {
 return (
   <section className="">
     <AnimatedSection>
       <div className="mx-auto w-full">
         <figure className="relative">
       
           <Image src="/images/p3.jpeg" alt="Editorial campaign banner" 
           className="w-full h-auto" 
           width={1000}
           height={1000}
           />
            {/* <Image src="/images/p6.jpeg" alt="Editorial campaign banner" 
           className="w-full h-auto" 
           width={1000}
           height={1000}
           /> */}
{/* 
<Image src="/images/Hero.svg" alt="Editorial campaign banner" 
           className="w-full h-auto" 
           width={1000}
           height={1000}
           /> */}
        
         </figure>
       </div>
     </AnimatedSection>
   </section>
 )
}
