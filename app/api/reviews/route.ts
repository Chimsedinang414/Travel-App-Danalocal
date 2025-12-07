import { type NextRequest, NextResponse } from "next/server"
import { addReview } from "@/lib/data"

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { place_id, rating, comment, userName } = body

  if (!place_id || !rating || !comment || !userName) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  if (rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 })
  }

  const newReview = addReview(place_id, rating, comment, userName)

  return NextResponse.json(newReview, { status: 201 })
}
