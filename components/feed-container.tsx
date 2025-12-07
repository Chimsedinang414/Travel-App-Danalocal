"use client"
import { Heart, MessageCircle, Share2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

interface FeedItem {
  id: number
  name: string
  image: string
  rating: number
  tags: string[]
  description: string
  visible: boolean
}

interface FeedContainerProps {
  places: FeedItem[]
  onLike: (id: number) => void
  favorites: number[]
}

export function FeedContainer({ places, onLike, favorites }: FeedContainerProps) {
  const visiblePlaces = places.filter((p) => p.visible)

  return (
    <div className="w-full space-y-4 md:space-y-6">
      {visiblePlaces.map((place) => (
        <Link key={place.id} href={`/place/${place.id}`}>
          <div className="bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow cursor-pointer overflow-hidden">
            {/* Image */}
            <div className="relative h-[280px] w-full bg-muted overflow-hidden">
              <Image
                src={place.image || "/placeholder.svg"}
                alt={place.name}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="p-4 md:p-5">
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-1 truncate">{place.name}</h3>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.floor(place.rating) ? "text-yellow-400" : "text-gray-300"}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{place.rating.toFixed(1)}</span>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{place.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {place.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="inline-block bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={(e) => {
                    e.preventDefault()
                    onLike(place.id)
                  }}
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.includes(place.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"
                    }`}
                  />
                  <span className="text-xs">Yêu thích</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex-1 gap-2">
                  <MessageCircle className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs">Bình luận</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex-1 gap-2">
                  <Share2 className="w-5 h-5 text-muted-foreground" />
                  <span className="text-xs">Chia sẻ</span>
                </Button>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
