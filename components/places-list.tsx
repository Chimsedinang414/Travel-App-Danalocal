"use client"

import { useState, useEffect } from "react"
import useSWR from "swr"
import { SearchBar } from "./search-bar"
import { TagFilter } from "./tag-filter"
import { PlaceCard } from "./place-card"
import { PremiumPlaceCard } from "./premium-place-card"
import { Loader2, MapPin } from "lucide-react"
import type { Place } from "@/lib/data"

const AVAILABLE_TAGS = ["biển", "ẩm thực", "checkin", "chill", "gia đình", "văn hóa", "giải trí", "thể thao"]

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function PlacesList() {
  const [search, setSearch] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [debouncedSearch, setDebouncedSearch] = useState("")

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300)
    return () => clearTimeout(timer)
  }, [search])

  // Build query params
  const params = new URLSearchParams()
  if (debouncedSearch) params.set("search", debouncedSearch)
  if (selectedTags.length > 0) params.set("tags", selectedTags.join(","))
  const queryString = params.toString()
  const url = `/api/places${queryString ? `?${queryString}` : ""}`

  const { data: places, isLoading, error } = useSWR<Place[]>(url, fetcher)

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Khám phá Đà Nẵng</h1>
        <p className="text-muted-foreground">Tìm những địa điểm tuyệt vời nhất tại thành phố đáng sống</p>
      </div>

      {/* Search */}
      <SearchBar value={search} onChange={setSearch} placeholder="Tìm kiếm: biển, cafe, check-in, gia đình..." />

      {/* Filter Tags */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Lọc theo sở thích</h3>
        <TagFilter tags={AVAILABLE_TAGS} selectedTags={selectedTags} onTagToggle={handleTagToggle} />
      </div>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            Địa điểm nổi bật
          </h2>
          {places && <span className="text-sm text-muted-foreground">{places.length} kết quả</span>}
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-12">
            <p className="text-destructive">Có lỗi xảy ra khi tải dữ liệu</p>
          </div>
        )}

        {places && places.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground">Không tìm thấy địa điểm phù hợp</p>
          </div>
        )}

        {places && places.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {places.map((place) =>
              place.pro ? (
                <PremiumPlaceCard key={place.id} place={place} />
              ) : (
                <PlaceCard key={place.id} place={place} />
              ),
            )}
          </div>
        )}
      </div>
    </div>
  )
}
