// ============================================
// FILE 1: components/navigation-bar.tsx
// CẬP NHẬT: Thêm nút "Lên lịch trình"
// ============================================

"use client"

import { useState } from "react"
import Link from "next/link"
import { Home, User, Clock, Menu, X, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NavigationBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { icon: Home, label: "Trang chủ", href: "/" },
    { icon: MapPin, label: "Lên lịch trình", href: "/itinerary" }, // ⭐ THÊM MỚI
    { icon: Clock, label: "Lịch sử", href: "/history" },
    { icon: User, label: "Hồ sơ", href: "/profile" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-primary">
          DanaLocal
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ icon: Icon, label, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-secondary transition-colors text-foreground"
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </div>

        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="flex flex-col">
            {navItems.map(({ icon: Icon, label, href }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 px-4 py-3 hover:bg-secondary transition-colors border-b border-border last:border-0"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}