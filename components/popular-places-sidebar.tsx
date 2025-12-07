"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, TrendingUp } from "lucide-react"
import { places } from "@/lib/data"

export function PopularPlacesSidebar() {
  // Sort places by popularity
  const topPlaces = [...places].sort((a, b) => b.popularity - a.popularity).slice(0, 5)

  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-lg text-foreground">Địa điểm được yêu thích</h3>
      </div>
      <div className="space-y-3">
        {topPlaces.map((place, idx) => (
          <Link key={place.id} href={`/place/${place.id}`}>
            <div className="flex gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group cursor-pointer">
              <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={place.image || "/placeholder.svg"}
                  alt={place.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-semibold group-hover:text-primary transition-colors line-clamp-1 text-sm text-foreground">
                    {idx + 1}. {place.name}
                  </p>
                  <div className="flex items-center gap-0.5 flex-shrink-0">
                    <Star className="w-3 h-3 fill-warning text-warning" />
                    <span className="text-xs font-semibold text-foreground">{place.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">👥 {place.popularity.toLocaleString()} lượt xem</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
