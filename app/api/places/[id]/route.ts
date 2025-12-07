import { type NextRequest, NextResponse } from "next/server"
import { getPlaceById, getAverageRating } from "@/lib/data"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const place = getPlaceById(Number.parseInt(id))

  if (!place) {
    return NextResponse.json({ error: "Place not found" }, { status: 404 })
  }

  const avgRating = getAverageRating(Number.parseInt(id))

  return NextResponse.json({ ...place, rating: avgRating })
}
