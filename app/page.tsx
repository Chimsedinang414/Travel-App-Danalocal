"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { NavigationBar } from "@/components/navigation-bar"
import { HeroSlideshow } from "@/components/hero-slideshow"
import { SearchBar } from "@/components/search-bar"
import { TagFilter } from "@/components/tag-filter"
import { PlacesList } from "@/components/places-list"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import useSWR from "swr"
import { PopularPlacesSidebar } from "@/components/popular-places-sidebar"
import { DemoChatbot } from "@/components/demo-chatbot"
import { FeedContainer } from "@/components/feed-container" // Import FeedContainer

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function HomePage() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [activeView, setActiveView] = useState<"feed" | "favorites">("feed")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const { data: places, isLoading } = useSWR("/api/places", fetcher)

  useEffect(() => {
    const stored = localStorage.getItem("favorites")
    if (stored) {
      setFavorites(JSON.parse(stored))
    }
  }, [])

  const handleToggleFavorite = (placeId: number) => {
    setFavorites((prev) => {
      const updated = prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]
      localStorage.setItem("favorites", JSON.stringify(updated))
      return updated
    })
  }

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <Header />

      <div className="flex flex-col md:flex-row gap-6 max-w-7xl mx-auto px-4 py-6">
        <main className="flex-1 md:max-w-2xl">
          {/* Hero Slideshow */}
          <section className="mb-8">
            <HeroSlideshow />
          </section>

       

          {/* View Toggles */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={activeView === "feed" ? "default" : "outline"}
              onClick={() => setActiveView("feed")}
              className="flex-1"
            >
              Khám phá
            </Button>
            <Button
              variant={activeView === "favorites" ? "default" : "outline"}
              onClick={() => setActiveView("favorites")}
              className="flex-1 gap-2"
            >
              <Heart className="w-4 h-4" />
              Yêu thích ({favorites.length})
            </Button>
          </div>

          {/* Feed */}
          {activeView === "feed" ? (
            <PlacesList
              searchQuery={searchQuery}
              selectedTags={selectedTags}
              onFavorite={handleToggleFavorite}
              favorites={favorites}
            />
          ) : (
            <div className="space-y-6">
              {places &&
                places
                  .filter((p: any) => favorites.includes(p.id))
                  .map((place: any) => (
                    <div key={place.id}>
                      <FeedContainer places={[place]} onLike={handleToggleFavorite} favorites={favorites} />
                    </div>
                  ))}
              {favorites.length === 0 && (
                <div className="text-center py-12">
                  <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">Bạn chưa lưu địa điểm yêu thích nào</p>
                </div>
              )}
            </div>
          )}
        </main>

        {/* Sidebar */}
        <aside className="hidden md:block md:w-80 space-y-6">
          <div className="sticky top-6 space-y-6">
            <PopularPlacesSidebar />

            <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
              <h3 className="font-bold text-lg mb-4">Gợi ý cho bạn</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                  <span className="text-lg">🏖️</span> Bãi biển đẹp
                </li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                  <span className="text-lg">🍜</span> Ăn đặc sản
                </li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                  <span className="text-lg">🎒</span> Tour du lịch
                </li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                  <span className="text-lg">☕</span> Cafe check-in
                </li>
                <li className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                  <span className="text-lg">🌿</span> Thiên nhiên
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Demo Chatbot */}
      <DemoChatbot />
    </div>
  )
}
