"use client"

import Link from "next/link"
import Image from "next/image"
import { NavigationBar } from "@/components/navigation-bar"
import { Header } from "@/components/header"
import { ArrowLeft, MapPin, Heart, Clock, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

// Sample user profile data
const userProfile = {
  name: "Trương Minh Anh",
  email: "minh.anh@example.com",
  phone: "+84 987 654 321",
  avatar: "/placeholder-user.jpg",
  bio: "Yêu du lịch, thích khám phá các địa điểm mới tại Đà Nẵng ❤️",
  joinDate: "2024-01-10",
  stats: {
    placesVisited: 12,
    favorites: 8,
    reviews: 5,
  },
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <Header />

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Hồ sơ của tôi</h1>
        </div>

        {/* Profile Card */}
        <div className="bg-card border border-border rounded-3xl shadow-lg p-8 mb-8">
          {/* Avatar & Basic Info */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8 pb-8 border-b border-border">
            <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src={userProfile.avatar || "/placeholder.svg"}
                alt={userProfile.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-foreground">{userProfile.name}</h2>
              <p className="text-muted-foreground mt-1">{userProfile.bio}</p>
              <div className="mt-4 space-y-2 text-sm">
                <p className="text-foreground">
                  <span className="font-semibold">Email:</span> {userProfile.email}
                </p>
                <p className="text-foreground">
                  <span className="font-semibold">Điện thoại:</span> {userProfile.phone}
                </p>
                <p className="text-muted-foreground">
                  Tham gia từ: {new Date(userProfile.joinDate).toLocaleDateString("vi-VN")}
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-background rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-primary mb-2">
                <MapPin className="w-5 h-5" />
                <span className="text-2xl font-bold">{userProfile.stats.placesVisited}</span>
              </div>
              <p className="text-sm text-muted-foreground">Địa điểm đã xem</p>
            </div>
            <div className="bg-background rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-rose-500 mb-2">
                <Heart className="w-5 h-5 fill-rose-500" />
                <span className="text-2xl font-bold">{userProfile.stats.favorites}</span>
              </div>
              <p className="text-sm text-muted-foreground">Yêu thích</p>
            </div>
            <div className="bg-background rounded-xl p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-blue-500 mb-2">
                <span className="text-2xl font-bold">{userProfile.stats.reviews}</span>
              </div>
              <p className="text-sm text-muted-foreground">Đánh giá</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <Button className="w-full" size="lg">
              <span className="mr-2">✏️</span> Chỉnh sửa hồ sơ
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="w-4 h-4 mr-2" />
              Chia sẻ
            </Button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-card border border-border rounded-2xl shadow-md p-6">
          <h3 className="font-bold text-lg mb-4">Liên kết nhanh</h3>
          <div className="space-y-3">
            <Link
              href="/"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
            >
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-foreground group-hover:text-primary">Lịch sử xem</p>
                <p className="text-xs text-muted-foreground">Xem các địa điểm đã xem</p>
              </div>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors group"
            >
              <Heart className="w-5 h-5 text-rose-500" />
              <div>
                <p className="font-medium text-foreground group-hover:text-primary">Yêu thích</p>
                <p className="text-xs text-muted-foreground">Quản lý danh sách yêu thích</p>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
