"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Clock, Trash2, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ViewedPlace {
  id: number
  name: string
  image: string
  viewedAt: number
  rating?: number
  tags?: string[]
}

export default function HistoryPage() {
  const [viewed, setViewed] = useState<ViewedPlace[]>([])
  const [mounted, setMounted] = useState(false)

  const loadViewed = () => {
    if (typeof window === 'undefined') return // Server-side check
    
    const stored = localStorage.getItem("recentlyViewed")
    console.log("Loading viewed from localStorage:", stored) // Debug log
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        console.log("Parsed data:", parsed, "Length:", parsed.length) // Debug log
        setViewed(parsed)
      } catch (error) {
        console.error("Error parsing recentlyViewed:", error)
        localStorage.removeItem("recentlyViewed")
        setViewed([])
      }
    } else {
      console.log("No recentlyViewed data in localStorage") // Debug log
      setViewed([])
    }
  }

  useEffect(() => {
    setMounted(true)
    // Load ngay khi mount
    loadViewed()

    // Polling để đảm bảo luôn sync (mỗi 1 giây)
    const interval = setInterval(() => {
      loadViewed()
    }, 1000)

    const handleUpdate = () => {
      loadViewed()
    }

    window.addEventListener("recentlyViewedUpdated", handleUpdate)
    
    return () => {
      window.removeEventListener("recentlyViewedUpdated", handleUpdate)
      clearInterval(interval)
    }
  }, [])

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-6">
          <div className="text-center py-16">
            <p className="text-muted-foreground">Đang tải...</p>
          </div>
        </main>
      </div>
    )
  }

  const clearHistory = () => {
    if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử?")) {
      localStorage.removeItem("recentlyViewed")
      setViewed([])
      window.dispatchEvent(new Event("recentlyViewedUpdated"))
    }
  }

  const removeItem = (id: number) => {
    const updated = viewed.filter((v) => v.id !== id)
    localStorage.setItem("recentlyViewed", JSON.stringify(updated))
    setViewed(updated)
    window.dispatchEvent(new Event("recentlyViewedUpdated"))
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Vừa xem"
    if (minutes < 60) return `${minutes} phút trước`
    if (hours < 24) return `${hours} giờ trước`
    if (days < 7) return `${days} ngày trước`
    
    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Clock className="w-6 h-6 text-primary" />
                Lịch sử xem
              </h1>
              <p className="text-sm text-muted-foreground">
                {viewed.length} địa điểm đã xem
              </p>
            </div>
          </div>

          {viewed.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearHistory}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Xóa tất cả
            </Button>
          )}
        </div>

        {/* Content */}
        {viewed.length === 0 ? (
          <div className="text-center py-16">
            <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Chưa có lịch sử
            </h2>
            <p className="text-muted-foreground mb-6">
              Các địa điểm bạn xem sẽ xuất hiện ở đây
            </p>
            <Link href="/">
              <Button>
                Khám phá địa điểm
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {viewed.map((place) => (
              <div
                key={`${place.id}-${place.viewedAt}`}
                className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex gap-4 p-3">
                  {/* Image */}
                  <Link href={`/place/${place.id}`} className="flex-shrink-0">
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                      <Image
                        src={place.image || "/placeholder.svg"}
                        alt={place.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/place/${place.id}`}>
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1">
                        {place.name}
                      </h3>
                    </Link>
                    
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Clock className="w-3 h-3" />
                      <span>{formatDate(place.viewedAt)}</span>
                    </div>

                    {place.tags && place.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {place.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => removeItem(place.id)}
                    className="flex-shrink-0 w-8 h-8 rounded-full hover:bg-destructive/10 flex items-center justify-center transition-colors text-muted-foreground hover:text-destructive"
                    title="Xóa khỏi lịch sử"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}