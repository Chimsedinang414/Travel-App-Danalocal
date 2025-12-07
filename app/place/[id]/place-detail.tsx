"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import useSWR, { mutate } from "swr"
import { ArrowLeft, Navigation, Star, MapPin, Share2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/star-rating"
import { ReviewCard } from "@/components/review-card"
import { ReviewForm } from "@/components/review-form"
import { LeafletMap } from "@/components/leaflet-map"
import { BookingPartners } from "@/components/booking-partners" // Import BookingPartners
import type { Place, Review } from "@/lib/data"

interface PlaceDetailProps {
  place: Place
  initialReviews: Review[]
}

const tagLabels: Record<string, string> = {
  biển: "🏖️ Biển",
  "ẩm thực": "🍜 Ẩm thực",
  checkin: "📸 Check-in",
  chill: "☕ Chill",
  "gia đình": "👨‍👩‍👧‍👦 Gia đình",
  "văn hóa": "🏛️ Văn hóa",
  "giải trí": "🎡 Giải trí",
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function PlaceDetail({ place, initialReviews }: PlaceDetailProps) {
  useEffect(() => {
    const viewed = localStorage.getItem("recentlyViewed")
    const viewedList = viewed ? JSON.parse(viewed) : []

    // Xóa nếu đã tồn tại, rồi thêm vào đầu
    const filtered = viewedList.filter((v: any) => v.id !== place.id)
    const newViewed = [{ id: place.id, name: place.name, image: place.image, viewedAt: Date.now() }, ...filtered].slice(
      0,
      20,
    ) // Lưu tối đa 20 địa điểm

    localStorage.setItem("recentlyViewed", JSON.stringify(newViewed))
  }, [place.id, place.name, place.image])

  const [isFavorited, setIsFavorited] = useState(false)

  useEffect(() => {
    const favorites = localStorage.getItem("favorites")
    const favoritesList = favorites ? JSON.parse(favorites) : []
    setIsFavorited(favoritesList.some((fav: any) => fav.id === place.id))
  }, [place.id])

  const handleToggleFavorite = () => {
    const favorites = localStorage.getItem("favorites")
    const favoritesList = favorites ? JSON.parse(favorites) : []

    if (isFavorited) {
      // Xóa khỏi yêu thích
      const updated = favoritesList.filter((fav: any) => fav.id !== place.id)
      localStorage.setItem("favorites", JSON.stringify(updated))
      setIsFavorited(false)
    } else {
      // Thêm vào yêu thích
      const newFavorite = {
        id: place.id,
        name: place.name,
        image: place.image,
        rating: place.rating,
        tags: place.tags,
      }
      const updated = [newFavorite, ...favoritesList].slice(0, 50)
      localStorage.setItem("favorites", JSON.stringify(updated))
      setIsFavorited(true)
    }
  }

  const [showMap, setShowMap] = useState(false)
  const [fullscreenMap, setFullscreenMap] = useState(false)

  const { data: reviews } = useSWR<Review[]>(`/api/places/${place.id}/reviews`, fetcher, {
    fallbackData: initialReviews,
  })

  const handleSubmitReview = async (rating: number, comment: string, userName: string) => {
    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        place_id: place.id,
        rating,
        comment,
        userName,
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to submit review")
    }

    mutate(`/api/places/${place.id}/reviews`)
    mutate(`/api/places/${place.id}`)
  }

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/place/${place.id}`
    const shareText = `Hãy ghé thăm ${place.name}! Địa điểm tuyệt vời ở Đà Nẵng 🌟`

    if (navigator.share) {
      navigator.share({
        title: place.name,
        text: shareText,
        url: shareUrl,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
      alert("Đã copy link vào clipboard!")
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {fullscreenMap && (
        <LeafletMap
          destinationLat={place.lat}
          destinationLng={place.lng}
          destinationName={place.name}
          onClose={() => setFullscreenMap(false)}
          isFullscreen={true}
        />
      )}

      <div className="relative h-64 md:h-80">
        <Image src={place.image || "/placeholder.svg"} alt={place.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

        <Link
          href="/"
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </Link>

        <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <Star className="w-5 h-5 fill-warning text-warning" />
          <span className="font-semibold text-foreground">{place.rating}</span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h1 className="text-2xl md:text-3xl font-bold text-card mb-2">{place.name}</h1>
          <div className="flex items-center gap-2 text-card/90">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Đà Nẵng, Việt Nam</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        <div className="flex flex-wrap gap-2">
          {place.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-full font-medium"
            >
              {tagLabels[tag] || tag}
            </span>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
          <h2 className="font-semibold text-foreground mb-3">Giới thiệu</h2>
          <p className="text-muted-foreground leading-relaxed">{place.description}</p>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleToggleFavorite}
            variant="outline"
            className={`flex-1 py-5 rounded-xl ${
              isFavorited
                ? "bg-red-50 border-red-300 text-red-600 hover:bg-red-100"
                : "border-primary text-primary hover:bg-primary/10"
            }`}
          >
            <Heart className={`w-5 h-5 mr-2 ${isFavorited ? "fill-red-600" : ""}`} />
            {isFavorited ? "Đã yêu thích" : "Yêu thích"}
          </Button>

          <Button
            onClick={() => setShowMap(!showMap)}
            variant="outline"
            className="flex-1 py-5 rounded-xl border-primary text-primary hover:bg-primary/10"
          >
            <Navigation className="w-5 h-5 mr-2" />
            {showMap ? "Ẩn bản đồ" : "Chỉ đường"}
          </Button>
          <Button
            onClick={handleShare}
            variant="outline"
            className="flex-1 py-5 rounded-xl border-primary text-primary hover:bg-primary/10 bg-transparent"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Chia sẻ
          </Button>
        </div>

        {showMap && (
          <LeafletMap
            destinationLat={place.lat}
            destinationLng={place.lng}
            destinationName={place.name}
            onClose={() => setShowMap(false)}
          />
        )}

        <BookingPartners partners={place.bookingPartners} />

        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Đánh giá</h2>
            <div className="flex items-center gap-2">
              <StarRating rating={Math.round(place.rating)} size="sm" />
              <span className="font-semibold text-foreground">{place.rating}</span>
              <span className="text-muted-foreground text-sm">({reviews?.length || 0} đánh giá)</span>
            </div>
          </div>
        </div>

        {reviews && reviews.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-foreground">Nhận xét gần đây</h3>
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}

        <ReviewForm placeId={place.id} onSubmit={handleSubmitReview} />
      </div>
    </div>
  )
}
