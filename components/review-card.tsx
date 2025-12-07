import { StarRating } from "./star-rating"
import type { Review } from "@/lib/data"

interface ReviewCardProps {
  review: Review
  isPremium?: boolean
}

export function ReviewCard({ review, isPremium = false }: ReviewCardProps) {
  const date = new Date(review.created_at)
  const formattedDate = date.toLocaleDateString("vi-VN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })

  return (
    <div className={`rounded-xl p-4 ${
      isPremium 
        ? 'bg-slate-800/50 border border-amber-400/20' 
        : 'bg-secondary/50 border border-border/50'
    }`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isPremium 
              ? 'bg-amber-500/20 border border-amber-400/40' 
              : 'bg-primary/10'
          }`}>
            <span className={`font-semibold ${
              isPremium ? 'text-amber-300' : 'text-primary'
            }`}>
              {review.userName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className={`font-medium ${isPremium ? 'text-white' : 'text-foreground'}`}>
              {review.userName}
            </p>
            <p className={`text-xs ${isPremium ? 'text-slate-400' : 'text-muted-foreground'}`}>
              {formattedDate}
            </p>
          </div>
        </div>
        <StarRating rating={review.rating} size="sm" />
      </div>
      <p className={`text-sm leading-relaxed ${
        isPremium ? 'text-slate-300' : 'text-muted-foreground'
      }`}>
        {review.comment}
      </p>
    </div>
  )
}