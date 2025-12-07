"use client"

import { useState } from "react"
import { Clock, MapPin, Sparkles, ArrowRight, ArrowLeft, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ItineraryMap } from "@/components/itinerary-map"
import { useRouter } from "next/navigation"
import { generateSmartItinerary } from "@/lib/itinerary-algorithms"
import { getPlacesByInterests } from "@/lib/place-database"

export default function ItineraryPage() {
  const router = useRouter()
  const [showMap, setShowMap] = useState(false)
  const [itinerary, setItinerary] = useState<any[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  
  const [formData, setFormData] = useState({
    timeSlot: "morning",
    duration: "3",
    interests: [] as string[],
    startLocation: "hoian_center"
  })

  const timeSlots = [
    { value: "morning", label: "Buổi sáng (6h-11h)" },
    { value: "afternoon", label: "Buổi chiều (13h-17h)" },
    { value: "evening", label: "Buổi tối (18h-22h)" }
  ]

  const durations = [
    { value: "2", label: "2 giờ" },
    { value: "3", label: "3 giờ" },
    { value: "4", label: "4 giờ" },
    { value: "5", label: "5+ giờ" }
  ]

  const interestOptions = [
    { value: "food", label: "Ẩm thực", icon: "🍜" },
    { value: "culture", label: "Văn hóa", icon: "🏛️" },
    { value: "nature", label: "Thiên nhiên", icon: "🌿" },
    { value: "adventure", label: "Mạo hiểm", icon: "🚴" },
    { value: "photo", label: "Chụp ảnh", icon: "📸" },
    { value: "shopping", label: "Mua sắm", icon: "🛍️" }
  ]

  const toggleInterest = (value: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(value)
        ? prev.interests.filter(i => i !== value)
        : [...prev.interests, value]
    }))
  }

  const generateItinerary = async () => {
    setIsGenerating(true)

    // Giả lập loading
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Lấy vị trí người dùng (hoặc dùng fallback)
    let userLocation = { lat: 15.8797, lng: 108.3267 } // Trung tâm Hội An

    if (navigator.geolocation) {
      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 5000
          })
        })
        userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        }
      } catch (err) {
        console.log("Dùng vị trí mặc định Hội An")
      }
    }

    // Tạo user preferences từ interests
    const userPrefs: any = {}
    formData.interests.forEach(interest => {
      userPrefs[interest] = 1.0 // Điểm tối đa cho sở thích đã chọn
    })

    // Lấy tất cả places theo interests
    const allPlaces = getPlacesByInterests(formData.interests)

    // Chạy thuật toán thông minh
    const maxTime = parseInt(formData.duration) * 60 // Đổi sang phút
    const optimizedItinerary = generateSmartItinerary(
      userLocation,
      allPlaces,
      userPrefs,
      maxTime
    )

    setItinerary(optimizedItinerary)
    setIsGenerating(false)
    setShowMap(true)
  }

  if (showMap) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto p-4">
          <Button 
            variant="outline" 
            onClick={() => setShowMap(false)}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại
          </Button>
          <ItineraryMap places={itinerary} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Nút quay lại */}
        <Button 
          variant="outline" 
          className="mb-6"
          onClick={() => router.push('/')}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
        </Button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-400 to-emerald-400 text-white px-4 py-2 rounded-full mb-4 shadow-lg">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">Gợi ý thông minh</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Tạo lịch trình du lịch</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
          {/* Time Slot */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium mb-3">
              <Clock className="w-4 h-4" />
              Thời gian
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {timeSlots.map(slot => (
                <button
                  key={slot.value}
                  onClick={() => setFormData({ ...formData, timeSlot: slot.value })}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.timeSlot === slot.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="font-medium">{slot.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="text-sm font-medium mb-3 block">Thời lượng dự kiến</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {durations.map(d => (
                <button
                  key={d.value}
                  onClick={() => setFormData({ ...formData, duration: d.value })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.duration === d.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="text-sm font-medium mb-3 block">
              Sở thích (chọn nhiều)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {interestOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => toggleInterest(opt.value)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.interests.includes(opt.value)
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="text-2xl mb-1">{opt.icon}</div>
                  <div className="text-sm font-medium">{opt.label}</div>
                </button>
              ))}
            </div>
          </div>

       

          {/* Generate Button */}
          <Button
            onClick={generateItinerary}
            disabled={formData.interests.length === 0 || isGenerating}
            className="w-full h-12 text-base"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                Đang tính đường đi...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Tạo lịch trình thông minh
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}