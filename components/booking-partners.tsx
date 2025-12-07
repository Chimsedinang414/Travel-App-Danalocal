"use client"

import { ExternalLink } from "lucide-react"
import type { BookingPartner } from "@/lib/data"

interface BookingPartnersProps {
  partners: BookingPartner[]
}

const partnerColors: Record<string, { bg: string; hover: string; text: string }> = {
  agoda: { bg: "bg-[#5392f9]", hover: "hover:bg-[#4080e8]", text: "text-white" },
  klook: { bg: "bg-[#ff5722]", hover: "hover:bg-[#e64a19]", text: "text-white" },
  traveloka: { bg: "bg-[#0064d2]", hover: "hover:bg-[#0052b3]", text: "text-white" },
  booking: { bg: "bg-[#003580]", hover: "hover:bg-[#00264d]", text: "text-white" },
}

export function BookingPartners({ partners }: BookingPartnersProps) {
  return (
    <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
      <h2 className="font-semibold text-foreground mb-4">Đặt chỗ qua đối tác</h2>
      <div className="grid grid-cols-2 gap-3">
        {partners.map((partner) => {
          const colors = partnerColors[partner.logo] || {
            bg: "bg-primary",
            hover: "hover:bg-primary/90",
            text: "text-primary-foreground",
          }
          return (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-colors ${colors.bg} ${colors.hover} ${colors.text}`}
            >
              <span>{partner.name}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )
        })}
      </div>
      <p className="text-xs text-muted-foreground mt-3 text-center">
        Bạn sẽ được chuyển đến trang đối tác để hoàn tất đặt chỗ
      </p>
    </div>
  )
}
