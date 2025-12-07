"use client"

import { useState } from "react"
import { Clock, MapPin, Sparkles, ArrowRight, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ItineraryMap } from "@/components/itinerary-map"
import { useRouter } from "next/navigation"

export default function ItineraryPage() {
  const router = useRouter()
  const [showMap, setShowMap] = useState(false)
  const [itinerary, setItinerary] = useState<any[]>([])
  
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

  const generateItinerary = () => {
    // DATABASE MẪU - Thay bằng API của bạn
    const mockPlaces = {
      morning: {
        food: [
          { id: 1, name: "Bánh Mì Phượng", lat: 15.8794, lng: 108.3300, type: "food", duration: 30 },
          { id: 2, name: "Cơm Gà Bà Buội", lat: 15.8750, lng: 108.3250, type: "food", duration: 45 }
        ],
        culture: [
          { id: 3, name: "Chùa Cầu", lat: 15.8783, lng: 108.3249, type: "culture", duration: 30 },
          { id: 4, name: "Phố Cổ Hội An", lat: 15.8797, lng: 108.3267, type: "culture", duration: 60 }
        ],
        photo: [
          { id: 5, name: "Cầu An Hội", lat: 15.8820, lng: 108.3310, type: "photo", duration: 20 }
        ],
        nature: [
          { id: 6, name: "Rừng Dừa Bảy Mẫu", lat: 15.8900, lng: 108.3400, type: "nature", duration: 90 }
        ]
      }
    }

    // THUẬT TOÁN ĐƠN GIẢN
    const selectedPlaces: any[] = []
    const maxDuration = parseInt(formData.duration) * 60
    let totalDuration = 0

    // 1. Ưu tiên đồ ăn đầu tiên (nếu buổi sáng)
    if (formData.timeSlot === "morning" && formData.interests.includes("food")) {
      const foodPlace = mockPlaces.morning.food[0]
      selectedPlaces.push({ ...foodPlace, order: 1 })
      totalDuration += foodPlace.duration
    }

    // 2. Thêm các điểm khác theo sở thích
    formData.interests.forEach(interest => {
      if (interest !== "food" && mockPlaces.morning[interest as keyof typeof mockPlaces.morning]) {
        const places = mockPlaces.morning[interest as keyof typeof mockPlaces.morning]
        places.forEach((place: any) => {
          if (totalDuration + place.duration <= maxDuration && !selectedPlaces.find(p => p.id === place.id)) {
            selectedPlaces.push({ ...place, order: selectedPlaces.length + 1 })
            totalDuration += place.duration
          }
        })
      }
    })

    setItinerary(selectedPlaces)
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
            ← Quay lại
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
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">AI Gợi ý Lịch trình</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Tạo lịch trình du lịch</h1>
          <p className="text-muted-foreground">Điền thông tin để nhận gợi ý tối ưu</p>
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
            disabled={formData.interests.length === 0}
            className="w-full h-12 text-base"
            size="lg"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Tạo lịch trình
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  )
}