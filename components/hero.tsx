"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollPosition = window.scrollY
        const opacity = 1 - scrollPosition * 0.003
        heroRef.current.style.opacity = Math.max(opacity, 0).toString()
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div id="home" ref={heroRef} className="relative h-screen w-full overflow-hidden">
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/25 z-10"></div>

      {/* Darken the right side behind the text; keep the artwork visible. */}
      <div className="absolute inset-0 bg-black/20 lg:bg-transparent lg:bg-gradient-to-l lg:from-black/60 lg:via-black/15 lg:to-transparent z-10"></div>

      <Image
        src="/hero-image.jpg"
        alt=""
        fill
        priority
        className="object-cover scale-001"
        style={{ objectPosition: "100% 15%" }}
      />

      <div className="absolute inset-0 z-20 flex items-center justify-center lg:justify-end px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="w-full max-w-2xl lg:max-w-[44%] text-center lg:text-right">
          <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-3 leading-tight">
            Almene De Meran Meguimtsop
          </h1>

          <p className="text-base sm:text-lg xl:text-xl 2xl:text-2xl text-white mb-6 sm:mb-8 leading-relaxed">
            AI Safety & Alignment • Interpretability • AI Control
          </p>

          <div className="flex flex-row flex-wrap justify-center lg:justify-end gap-2 sm:gap-4">
            <a
              href="/Almene_Meguimtsop_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors text-center text-xs sm:text-sm md:text-base whitespace-nowrap"
            >
              CV
            </a>

            <a
              href="https://www.linkedin.com/in/almene-de-meran-meguimtsop-2355bb231/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors text-center text-xs sm:text-sm md:text-base whitespace-nowrap"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Almene08"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 bg-white text-gray-900 rounded-full hover:bg-gray-100 transition-colors text-center text-xs sm:text-sm md:text-base whitespace-nowrap"
            >
              GitHub
            </a>

            <a
              href="#contact"
              className="px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 border-2 border-white text-white rounded-full hover:bg-white hover:text-gray-900 transition-colors text-center text-xs sm:text-sm md:text-base whitespace-nowrap"
              onClick={(e) => {
                e.preventDefault()
                const contactSection = document.getElementById("contact")
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: "smooth" })
                }
              }}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
