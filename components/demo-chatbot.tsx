"use client"

import { useState, useRef, useEffect } from "react"
import { Send, MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Message {
  id: number
  text: string
  sender: "user" | "bot"
  timestamp: Date
  suggestions?: string[]
}

const botResponses: Record<string, { reply: string; suggestions: string[]; keywords?: string[] }> = {
  buồn: {
    reply:
      "Tôi hiểu bạn đang buồn rồi! 😊 Để tâm trạng tốt hơn, hãy thử:\n\n🏖️ Bãi biển Mỹ Khê - thăng hoa giữa lòng đại dương xanh\n☕ Chèo súp Mân Thái - trải nghiệm độc đáo ở rừng dừa\n🌿 Chùa Linh Ứng - tâm linh và yên bình\n\nBạn muốn biết thêm chi tiết nào không?",
    keywords: ["buồn", "đau khổ", "chán", "lạc lõng", "cô đơn"],
    suggestions: ["Biển", "Cafe chill", "Thiên nhiên"],
  },
  ăn: {
    reply:
      "Đà Nẵng có nhiều đặc sản ngon lắm! Tôi gợi ý cho bạn:\n\n🍜 Madame Lân - Nhà hàng nổi tiếng với hải sản tươi sống\n🍲 Quán chè Bắc Mỹ An - Chè truyền thống Việt Nam\n🦐 Helio Center - Buffet hải sản cao cấp\n\nThử món gì trước nhé?",
    keywords: ["ăn", "đặc sản", "quán", "nhà hàng", "đói", "thức ăn", "ẩm thực"],
    suggestions: ["Hải sản", "Chè", "Buffet"],
  },
  tour: {
    reply:
      "Bạn muốn khám phá Đà Nẵng? Những tour tuyệt vời:\n\n🚤 Tour thuyền Sông Hàn - Ngắm cầu Rồng, Bà Nà Hills lúc hoàng hôn\n⛰️ Núi Thần Tài - Suối nóng, tắm bùn, công viên nước\n🎋 Rừng dừa Mân Thái - Chèo thuyền thúng Hội An\n🏛️ Tháp Champa Mỹ Sơn - Di sản thế giới\n\nTour nào hấp dẫn bạn?",
    keywords: ["tour", "khám phá", "du lịch", "trải nghiệm", "đi chơi", "expedition"],
    suggestions: ["Sông Hàn", "Núi Thần Tài", "Hội An"],
  },
  yêu: {
    reply:
      "Đó là tình yêu du lịch! ❤️ Hãy chia sẻ chuyến đi của bạn với người thương. Những địa điểm lãng mạn tại Đà Nẵng:\n\n💑 Cầu Rồng lúc hoàng hôn - nơi chụp ảnh cưới tuyệt đẹp\n🌅 Bãi Mỹ Khê - dạo bộ tay trong tay trên bãi cát trắng\n☕ Cafe view sông Hàn - không gian lãng mạn với đặc sản cà phê",
    keywords: ["yêu", "tình yêu", "lãng mạn", "đẹp lắm", "tuyệt vời"],
    suggestions: ["Cầu Rồng", "Bãi biển", "Cafe"],
  },
  "thời tiết": {
    reply:
      "Hôm nay thời tiết thế nào ở Đà Nẵng? 🌤️ Dù sao cũng tuyệt vời để:\n\n☀️ Nắng: Ghé bãi biển, lặn biển, thuyền kayak\n🌧️ Mưa: Vào quán cafe chill, tham quan bảo tàng, Chùa Linh Ứng\n💨 Gió: Lên Bà Nà Hills, thăm Cầu Vàng, picnic ở công viên\n\nChọn activity phù hợp đi!",
    keywords: ["thời tiết", "nắng", "mưa", "gió", "lạnh", "nóng"],
    suggestions: ["Bãi biển", "Cafe", "Núi"],
  },
  "pháo hoa": {
    reply:
      "🎆 Lễ Hội Pháo Hoa Quốc Tế Đà Nẵng - Sự kiện hàng năm tuyệt vời!\n\n📅 Thời gian: Thường diễn ra vào tháng 6 hàng năm\n📍 Địa điểm: Bãi Mỹ Khê và Cầu Rồng\n⏰ Giờ chiếu: 21:00 - 21:45 tối\n\n✨ Các quốc gia tham gia:\n• Việt Nam\n• Nhật Bản\n• Hàn Quốc\n• Pháp\n• Úc\n\n💡 Lời khuyên:\n→ Đến sớm khoảng 2-3 tiếng để chốt vị trí tốt\n→ Mang theo ghế, nước, kem chống nắng\n→ Nhìn từ Cầu Rồng hoặc bãi biển Mỹ Khê\n\nBạn muốn biết địa điểm nào gần đó để chuẩn bị không?",
    keywords: ["pháo hoa", "lễ hội pháo hoa", "đà nẵng", "pháo", "hội"],
    suggestions: ["Bãi Mỹ Khê", "Cầu Rồng", "Cafe gần đó"],
  },
  default: {
    reply:
      "Xin chào! 👋 Tôi là DanaLocal Bot - trợ lý du lịch Đà Nẵng của bạn.\n\nTôi có thể giúp bạn:\n✨ Tìm địa điểm hay ho khi buồn, cần chill\n🍽️ Gợi ý món đặc sản và nhà hàng\n🎒 Đề xuất tour và trải nghiệm\n❤️ Lưu yêu thích để dễ tìm lại\n💑 Tìm địa điểm lãng mạn\n🌤️ Gợi ý activity theo thời tiết\n\nCó gì tôi giúp được không?",
    suggestions: ["Tôi đang buồn", "Muốn ăn đặc sản", "Tour du lịch"],
  },
}

function findBotResponse(userMessage: string) {
  const lowerMessage = userMessage.toLowerCase()

  for (const [key, response] of Object.entries(botResponses)) {
    if (key === "default") continue

    const keywords = response.keywords || [key]
    if (keywords.some((keyword) => lowerMessage.includes(keyword))) {
      return response
    }
  }

  return botResponses.default
}

export function DemoChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: botResponses.default.reply,
      sender: "bot",
      timestamp: new Date(),
      suggestions: botResponses.default.suggestions,
    },
  ])
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (text: string = input) => {
    if (!text.trim()) return

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: text,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")

    // Simulate bot delay
    setTimeout(() => {
      const botResponse = findBotResponse(text)
      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse.reply,
        sender: "bot",
        timestamp: new Date(),
        suggestions: botResponse.suggestions,
      }
      setMessages((prev) => [...prev, botMessage])
    }, 600)
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 md:bottom-32 md:right-8 z-40 w-80 md:w-96 bg-card border border-border rounded-3xl shadow-2xl flex flex-col max-h-[500px]">
          {/* Header */}
          <div className="bg-primary text-primary-foreground p-4 rounded-t-3xl">
            <h3 className="font-bold text-base md:text-lg">DanaLocal Bot</h3>
            <p className="text-xs text-primary-foreground/80">Trợ lý du lịch Đà Nẵng</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-sm px-4 py-2.5 rounded-lg text-sm whitespace-pre-wrap ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {/* Suggestions */}
            {messages.length > 0 &&
              messages[messages.length - 1].sender === "bot" &&
              messages[messages.length - 1].suggestions && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {messages[messages.length - 1].suggestions?.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(suggestion)}
                      className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-border p-4 rounded-b-3xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Hỏi tôi gì đó..."
                className="flex-1 text-sm bg-muted border border-border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="icon" className="rounded-full h-10 w-10" onClick={() => handleSendMessage()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
