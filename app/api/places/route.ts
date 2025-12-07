import { type NextRequest, NextResponse } from "next/server"
import { getPlaces } from "@/lib/data"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const search = searchParams.get("search") || undefined
  const tagsParam = searchParams.get("tags")
  const tags = tagsParam ? tagsParam.split(",").filter(Boolean) : undefined

  const places = getPlaces(search, tags)

  return NextResponse.json(places)
}
