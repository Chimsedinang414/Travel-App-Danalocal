"use client"

import type React from "react"

import { useState, useEffect, useCallback, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface Slide {
  id: number
  title: string
  subtitle: string
  image: string
  partnerName: string
  ctaText: string
  ctaLink: string
  bgColor: string
}

const slides: Slide[] = [
  {
    id: 1,
    title: "Đặt xe với Grab",
    subtitle: "Di chuyển dễ dàng khắp Đà Nẵng với ưu đãi lên đến 30%",
    image: "/grab-car-ride-sharing-danang-city.jpg",
    partnerName: "Grab",
    ctaText: "Đặt xe ngay",
    ctaLink: "https://grab.com/vn",
    bgColor: "from-green-500 to-green-600",
  },
  {
    id: 2,
    title: "Tour Hội An - Vinpearl",
    subtitle: "Khám phá phố cổ Hội An cùng Vinpearl với combo ưu đãi đặc biệt",
    image: "/hoi-an-ancient-town-lanterns-night-vietnam.jpg",
    partnerName: "Vinpearl",
    ctaText: "Xem tour",
    ctaLink: "https://vinpearl.com",
    bgColor: "from-amber-500 to-orange-500",
  },
  {
    id: 3,
    title: " Khám phá Núi Thần Tài",
    subtitle: "Khu du lịch suối khoáng nóng - Tắm bùn - Công viên nước",
    image: "/than-tai-hot-spring-mountain-resort-danang.jpg",
    partnerName: "Núi Thần Tài",
    ctaText: "Đặt vé",
    ctaLink: "https://nuithantai.vn",
    bgColor: "from-cyan-500 to-blue-500",
  },
  {
    id: 4,
    title: "  HoiAn Town",
    subtitle: "Chèo thuyền thúng - Khám phá rừng dừa nước Hội An",
    image: "/thuyenthung.jpg",
    partnerName: "Rừng Dừa Bảy Mẫu",
    ctaText: "Đặt tour",
    ctaLink: "https://booking.com",
    bgColor: "from-emerald-500 to-teal-500",
  },
  {
    id: 5,
    title: " Khu du lịch Thánh địa Mỹ Sơn",
    subtitle: "Di sản văn hóa thế giới - Tháp Chăm cổ kính ngàn năm",
    image: "/myson.jpg",
    partnerName: "Tháp Champa",
    ctaText: "Khám phá",
    ctaLink: "https://disanvanhoamyson.vn/",
    bgColor: "from-rose-500 to-red-500",
  },
]

export function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isAnimating, setIsAnimating] = useState(false)

  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const nextSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  const prevSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return
    setIsAnimating(true)
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setTimeout(() => {
      setIsAnimating(false)
      setIsAutoPlaying(true)
    }, 5000)
  }

  const pauseAutoPlay = () => {
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    const swipeThreshold = 50
    const diff = touchStartX.current - touchEndX.current

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swipe left -> next slide
        nextSlide()
      } else {
        // Swipe right -> prev slide
        prevSlide()
      }
      pauseAutoPlay()
    }
  }

  // Auto-play slideshow
  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-2xl shadow-lg touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className={`relative min-w-full h-[220px] sm:h-[280px] md:h-[320px] bg-gradient-to-r ${slide.bgColor}`}
          >
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                className="object-cover opacity-40"
                priority={slide.id <= 2}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center h-full px-5 sm:px-10 md:px-12">
              {/* Partner Badge */}
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 w-fit mb-2 sm:mb-3">
                <span className="text-white text-[10px] sm:text-xs font-medium">Hợp tác</span>
                <span className="text-white text-[10px] sm:text-xs font-bold">{slide.partnerName}</span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2 text-balance">
                {slide.title}
              </h2>

              {/* Subtitle */}
              <p className="text-white/90 text-xs sm:text-base md:text-lg mb-3 sm:mb-4 max-w-md text-pretty line-clamp-2">
                {slide.subtitle}
              </p>

              {/* CTA Button */}
              <a
                href={slide.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 bg-white text-gray-900 font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full w-fit hover:bg-white/90 active:scale-95 transition-all shadow-lg text-xs sm:text-sm md:text-base"
              >
                {slide.ctaText}
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows - Hidden on small mobile, visible on larger screens */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 active:bg-white/50 text-white rounded-full backdrop-blur-sm z-20 h-8 w-8 sm:h-10 sm:w-10 hidden sm:flex"
        onClick={() => {
          prevSlide()
          pauseAutoPlay()
        }}
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 active:bg-white/50 text-white rounded-full backdrop-blur-sm z-20 h-8 w-8 sm:h-10 sm:w-10 hidden sm:flex"
        onClick={() => {
          nextSlide()
          pauseAutoPlay()
        }}
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </Button>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-1 text-white/60 text-[10px] z-20 sm:hidden">
        <ChevronLeft className="w-3 h-3 animate-pulse" />
        <span>Vuốt để xem thêm</span>
        <ChevronRight className="w-3 h-3 animate-pulse" />
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-5 sm:w-6 bg-white"
                : "w-1.5 sm:w-2 bg-white/50 hover:bg-white/70 active:bg-white/80"
            }`}
            aria-label={`Đi đến slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm text-white text-[10px] sm:text-xs px-2 py-1 rounded-full z-20">
        {currentSlide + 1} / {slides.length}
      </div>
    </div>
  )
}
