"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, Crown } from "lucide-react"
import { places } from "@/lib/data"
import type { Place } from "@/lib/data"

export function FeaturedSidebar() {
  const [featuredPlaces, setFeaturedPlaces] = useState<Place[]>([])
  const [proPlaces, setProPlaces] = useState<Place[]>([])

  useEffect(() => {
    const featured = places
      .filter((place) => place.featured && !place.pro)
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 3)

    const pro = places
      .filter((place) => place.pro)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3)

    setFeaturedPlaces(featured)
    setProPlaces(pro)
  }, [])

  return (
    <div className="space-y-6">
      {/* Featured Places Section */}
      {featuredPlaces.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <span className="text-orange-500">⭐</span>
            Địa điểm nổi tiếng
          </h3>
          <div className="space-y-3">
            {featuredPlaces.map((place) => (
              <Link key={place.id} href={`/place/${place.id}`}>
                <div className="bg-orange-50/50 border border-orange-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow p-3 group">
                  <div className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={place.image || "/placeholder.svg"}
                        alt={place.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-orange-700 truncate group-hover:text-orange-800">
                        {place.name}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-warning text-warning" />
                        <span className="text-xs font-semibold text-foreground">{place.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Pro Businesses Section */}
      {proPlaces.length > 0 && (
        <div>
          <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <Crown className="w-4 h-4 text-purple-600" />
            Doanh nghiệp nổi bật (Pro)
          </h3>
          <div className="space-y-3">
            {proPlaces.map((place) => (
              <Link key={place.id} href={`/place/${place.id}`}>
                <div className="bg-purple-50/70 border-2 border-purple-400 rounded-xl overflow-hidden hover:shadow-lg transition-all p-3 group">
                  <div className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 ring-2 ring-purple-300">
                      <Image
                        src={place.image || "/placeholder.svg"}
                        alt={place.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1">
                        <p className="font-bold text-sm text-purple-700 truncate group-hover:text-purple-800">
                          {place.name}
                        </p>
                        <span className="text-xs font-bold text-purple-600 bg-purple-200 px-1.5 py-0.5 rounded">
                          PRO
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-warning text-warning" />
                        <span className="text-xs font-semibold text-foreground">{place.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
