"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"

const sliderImages = [
  "/images/1.png",
  "/images/2.png",
  "/images/3.png",
  "/images/4.png",
  "/images/5.png",
  "/images/6.png",
  "/images/7.png",
  "/images/8.png",
  "/images/9.png",
  "/images/10.png",
  "/images/11.png",
  "/images/12.png",
  "/images/33.png",
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { t, isRTL } = useLanguage()

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [nextSlide])

  // Define brand order based on language
  // English: Président -> Lactel -> Delis -> Pav
  // Arabic: Pav -> Delis -> Lactel -> Président
  const brands = isRTL 
    ? ["Pav", "Delis", "Lactel", "Président"] 
    : ["Président", "Lactel", "Delis", "Pav"]

  return (
    <section id="hero" className="min-h-[75vh] bg-background pt-40">
      {/* Increased to pt-40 for more space */}
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(75vh-5rem)] py-8">
          {/* Text Content - Always Order 1 (Start) */}
          <div className="space-y-8 order-1 text-start">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-[1.1] tracking-tight text-balance">
              {t("hero.title")}
            </h1>
            
            <p className="text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed">
              {t("hero.subtitle")}
            </p>

            {/* Brands - Changed to text-xl font-semibold to match About Section subtitles */}
            <div>
              <p className="text-xl font-semibold text-black mb-6 text-center">
                {t("hero.brands_label")}
              </p>
              <div className="flex flex-wrap items-center gap-8 justify-center">
                {brands.map((brand) => (
                  <span key={brand} className="text-xl font-semibold text-[#FD820A]">
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Buttons - Moved DOWN */}
            <div className="flex flex-wrap gap-4 pt-4 justify-center">
              <Button asChild size="lg" className="rounded-full px-8 h-12">
                <Link href="#products">
                  {t("hero.cta_primary")}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 h-12 bg-transparent">
                <Link href="#contact">
                  {t("hero.cta_secondary")}
                </Link>
              </Button>
            </div>
          </div>

          {/* Image Slider - Always Order 2 (End) */}
          <div className="relative order-2">
            <div className="relative aspect-[4/3] max-w-md mx-auto">
              {/* Image Container */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-muted">
                {sliderImages.map((src, index) => {
                  // Determine animation direction based on RTL
                  let translateClass = "translate-x-0";
                  if (index === currentSlide) {
                    translateClass = "translate-x-0";
                  } else if (index < currentSlide) {
                    // Previous slide moves to the Start direction
                    translateClass = isRTL ? "translate-x-full" : "-translate-x-full";
                  } else {
                    // Next slide comes from the End direction
                    translateClass = isRTL ? "-translate-x-full" : "translate-x-full";
                  }

                  return (
                    <div
                      key={src}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${
                        index === currentSlide ? "opacity-100" : "opacity-0"
                      } ${translateClass}`}
                    >
                      <img
                        src={src || "/placeholder.svg"}
                        alt={`Product ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}