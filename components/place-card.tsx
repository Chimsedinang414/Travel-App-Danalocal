import Link from "next/link"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Place } from "@/lib/data"

interface PlaceCardProps {
  place: Place
}

const tagLabels: Record<string, string> = {
  biển: "Biển",
  "ẩm thực": "Ẩm thực",
  checkin: "Check-in",
  chill: "Chill",
  "gia đình": "Gia đình",
  "văn hóa": "Văn hóa",
  "giải trí": "Giải trí",
}

export function PlaceCard({ place }: PlaceCardProps) {
  return (
    <Link href={`/place/${place.id}`}>
      <article className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-border/50">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={place.image || "/placeholder.svg"}
            alt={place.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
            <Star className="w-4 h-4 fill-warning text-warning" />
            <span className="text-sm font-semibold text-foreground">{place.rating}</span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-foreground text-lg leading-tight group-hover:text-primary transition-colors mb-2">
            {place.name}
          </h3>
         <p className="text-muted-foreground text-sm line-clamp-2 **min-h-[2.5rem]** mb-3">
  {place.description}

        </p>
         <div className="flex flex-wrap gap-1.5 **min-h-[1.5rem]**">
  {place.tags.slice(0, 3).map((tag) => (
    <span
      key={tag}
      className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs rounded-full font-medium"
    >
      {tagLabels[tag] || tag}
    </span>
  ))}
</div>
        </div>
      </article>
    </Link>
  )
}
