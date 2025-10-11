import { Hero } from "@/components/Hero";
import { BannerSection } from "@/components/BannerSection";
import { Navbar } from "@/components/Navbar";
import { ProductShowcase } from "@/components/ProductShowcase";
import { SectionProduct } from "@/components/SectionProduct";
import { AnimatedSection } from "@/components/AnimatedSection";
import Photo from "@/components/Photo";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Photo />
        <ProductShowcase />
        <BannerSection />
        {/* <SectionProduct /> */}
        <AnimatedSection delay={0.3}>
          <section className="mx-auto w-full px-4 py-10 md:px-6 md:py-16">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <article className="border p-6">
                <h2 className="text-base tracking-widest">EDITORIAL</h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Discover the season&apos;s highlights curated by our studio.
                </p>
                <a href="#" className="mt-4 inline-block text-sm tracking-widest underline underline-offset-4">
                  READ MORE
                </a>
              </article>

              <article className="border p-6">
                <h2 className="text-base tracking-widest">ATELIER</h2>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  Hand-finished details and premium materials for everyday luxury.
                </p>
                <a href="#" className="mt-4 inline-block text-sm tracking-widest underline underline-offset-4">
                  EXPLORE
                </a>
              </article>
            </div>
          </section>
        </AnimatedSection>
        
      <footer className="border-t px-4 md:px-10">
        <div className="mx-auto w-full py-3 md:py-8 ">
          <p className="text-sm md:text-base tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Dolcee&Farniente.All rights reserved.
          </p>
        </div>
      </footer>
      </main>

    </>
  )
}
