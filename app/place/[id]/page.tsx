import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { PlaceDetail } from "./place-detail"
import { getPlaceById, getReviewsByPlaceId, getAverageRating } from "@/lib/data"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function PlacePage({ params }: PageProps) {
  const { id } = await params
  const placeId = Number.parseInt(id)
  const place = getPlaceById(placeId)

  if (!place) {
    notFound()
  }

  const reviews = getReviewsByPlaceId(placeId)
  const avgRating = getAverageRating(placeId)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PlaceDetail place={{ ...place, rating: avgRating }} initialReviews={reviews} />
      </main>
    </div>
  )
}
