import { type NextRequest, NextResponse } from "next/server"
import { getReviewsByPlaceId } from "@/lib/data"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const reviews = getReviewsByPlaceId(Number.parseInt(id))

  return NextResponse.json(reviews)
}
