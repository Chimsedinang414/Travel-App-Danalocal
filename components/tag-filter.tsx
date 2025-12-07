"use client"

import { cn } from "@/lib/utils"

interface TagFilterProps {
  tags: string[]
  selectedTags: string[]
  onTagToggle: (tag: string) => void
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

export function TagFilter({ tags, selectedTags, onTagToggle }: TagFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onTagToggle(tag)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
            selectedTags.includes(tag)
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-secondary text-secondary-foreground hover:bg-primary/10",
          )}
        >
          {tagLabels[tag] || tag}
        </button>
      ))}
    </div>
  )
}
