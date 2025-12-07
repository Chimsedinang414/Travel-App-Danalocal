"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"

interface ViewedPlace {
  id: number
  name: string
  image: string
  viewedAt: number
}

export function RecentlyViewed() {
  const [viewed, setViewed] = useState<ViewedPlace[]>([])

  // Function để load dữ liệu từ localStorage
  const loadViewed = () => {
    const stored = localStorage.getItem("recentlyViewed")
    if (stored) {
      try {
        setViewed(JSON.parse(stored))
      } catch (error) {
        console.error("Error parsing recentlyViewed:", error)
        localStorage.removeItem("recentlyViewed")
        setViewed([])
      }
    }
  }

  useEffect(() => {
    // Load lần đầu
    loadViewed()

    // Lắng nghe sự kiện storage change
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "recentlyViewed") {
        loadViewed()
      }
    }

    // Lắng nghe custom event (cho cùng tab)
    const handleCustomEvent = () => {
      loadViewed()
    }

    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("recentlyViewedUpdated", handleCustomEvent)

    // Polling backup (check mỗi 2 giây) - để đảm bảo luôn sync
    const interval = setInterval(() => {
      loadViewed()
    }, 2000)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("recentlyViewedUpdated", handleCustomEvent)
      clearInterval(interval)
    }
  }, [])

  const clearHistory = () => {
    localStorage.removeItem("recentlyViewed")
    setViewed([])
    
    // Dispatch event để các component khác biết
    window.dispatchEvent(new Event("recentlyViewedUpdated"))
  }

  if (viewed.length === 0) return null

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">Lịch sử xem</h3>
        <button
          onClick={clearHistory}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Xóa tất cả
        </button>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-2 gap-3">
        {viewed.slice(0, 6).map((place) => (
          <Link key={place.id} href={`/place/${place.id}`}>
            <div className="relative h-24 md:h-20 rounded-lg overflow-hidden group cursor-pointer">
              <Image
                src={place.image || "/placeholder.svg"}
                alt={place.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <p className="absolute inset-0 flex items-center justify-center text-white text-xs text-center font-medium bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity px-1">
                {place.name}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}