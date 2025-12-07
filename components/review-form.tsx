"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { StarRating } from "./star-rating"
import { Send, Loader2 } from "lucide-react"

interface ReviewFormProps {
  placeId: number
  onSubmit: (rating: number, comment: string, userName: string) => Promise<void>
  isPremium?: boolean
}

export function ReviewForm({ placeId, onSubmit, isPremium = false }: ReviewFormProps) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState("")
  const [userName, setUserName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (rating === 0) {
      setError("Vui lòng chọn số sao đánh giá")
      return
    }
    if (!userName.trim()) {
      setError("Vui lòng nhập tên của bạn")
      return
    }
    if (!comment.trim()) {
      setError("Vui lòng nhập nhận xét")
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(rating, comment, userName)
      setRating(0)
      setComment("")
      setUserName("")
    } catch {
      setError("Có lỗi xảy ra, vui lòng thử lại")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`rounded-2xl p-5 shadow-sm ${
      isPremium 
        ? 'bg-slate-800/50 border border-amber-400/30' 
        : 'bg-card border border-border'
    }`}>
      <h4 className={`font-semibold mb-4 ${
        isPremium ? 'text-amber-300' : 'text-foreground'
      }`}>
        Viết đánh giá của bạn
      </h4>

      <div className="mb-4">
        <label className={`block text-sm mb-2 ${
          isPremium ? 'text-slate-400' : 'text-muted-foreground'
        }`}>
          Đánh giá
        </label>
        <StarRating rating={rating} size="lg" interactive onRatingChange={setRating} />
      </div>

      <div className="mb-4">
        <label className={`block text-sm mb-2 ${
          isPremium ? 'text-slate-400' : 'text-muted-foreground'
        }`}>
          Tên của bạn
        </label>
        <Input
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Nhập tên của bạn"
          className={`rounded-xl ${
            isPremium 
              ? 'bg-slate-900/50 border-amber-400/30 text-white placeholder:text-slate-500' 
              : ''
          }`}
        />
      </div>

      <div className="mb-4">
        <label className={`block text-sm mb-2 ${
          isPremium ? 'text-slate-400' : 'text-muted-foreground'
        }`}>
          Nhận xét
        </label>
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Chia sẻ trải nghiệm của bạn..."
          rows={3}
          className={`rounded-xl resize-none ${
            isPremium 
              ? 'bg-slate-900/50 border-amber-400/30 text-white placeholder:text-slate-500' 
              : ''
          }`}
        />
      </div>

      {error && <p className="text-destructive text-sm mb-4">{error}</p>}

      <Button
        type="submit"
        disabled={isSubmitting}
        className={`w-full rounded-xl py-5 ${
          isPremium
            ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-900'
            : 'bg-primary hover:bg-primary/90 text-primary-foreground'
        }`}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Đang gửi...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Gửi đánh giá
          </>
        )}
      </Button>
    </form>
  )
}