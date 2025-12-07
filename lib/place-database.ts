// lib/places-database.ts
export interface Place {
  id: number
  name: string
  lat: number
  lng: number
  type: string
  duration: number
  rating: number
  tags: string[]
}
export const placesDatabase = {
  food: [
    {
      id: 1,
      name: "Bánh Mì Phượng",
      lat: 15.8794,
      lng: 108.33,
      type: "food",
      duration: 30,
      rating: 9.5,
      tags: ["food"],
    },
    {
      id: 2,
      name: "Cơm Gà Bà Buội",
      lat: 15.875,
      lng: 108.325,
      type: "food",
      duration: 45,
      rating: 9.0,
      tags: ["food"],
    },
    {
      id: 3,
      name: "Cao Lầu Thanh",
      lat: 15.8785,
      lng: 108.328,
      type: "food",
      duration: 40,
      rating: 8.8,
      tags: ["food"],
    },
  ],
  culture: [
    {
      id: 4,
      name: "Chùa Cầu",
      lat: 15.8783,
      lng: 108.3249,
      type: "culture",
      duration: 30,
      rating: 9.8,
      tags: ["culture", "photo"],
    },
    {
      id: 5,
      name: "Phố Cổ Hội An",
      lat: 15.8797,
      lng: 108.3267,
      type: "culture",
      duration: 60,
      rating: 10,
      tags: ["culture", "photo", "shopping"],
    },
    {
      id: 6,
      name: "Hội Quán Phúc Kiến",
      lat: 15.8802,
      lng: 108.3275,
      type: "culture",
      duration: 40,
      rating: 8.5,
      tags: ["culture"],
    },
    {
      id: 7,
      name: "Nhà Cổ Tấn Ký",
      lat: 15.8789,
      lng: 108.3258,
      type: "culture",
      duration: 30,
      rating: 8.2,
      tags: ["culture"],
    },
  ],
  nature: [
    {
      id: 8,
      name: "Rừng Dừa Bảy Mẫu",
      lat: 15.89,
      lng: 108.34,
      type: "nature",
      duration: 90,
      rating: 9.2,
      tags: ["nature", "adventure", "photo"],
    },
    {
      id: 9,
      name: "Bãi Biển An Bàng",
      lat: 15.9085,
      lng: 108.3536,
      type: "nature",
      duration: 120,
      rating: 9.0,
      tags: ["nature", "photo"],
    },
    {
      id: 10,
      name: "Cù Lao Chàm",
      lat: 15.9531,
      lng: 108.5117,
      type: "nature",
      duration: 240,
      rating: 9.5,
      tags: ["nature", "adventure"],
    },
  ],
  adventure: [
    {
      id: 11,
      name: "Đạp Xe Quanh Làng Rau",
      lat: 15.8650,
      lng: 108.3150,
      type: "adventure",
      duration: 90,
      rating: 8.5,
      tags: ["adventure", "nature"],
    },
    {
      id: 12,
      name: "Chèo Thuyền Thúng Rừng Dừa",
      lat: 15.8895,
      lng: 108.3398,
      type: "adventure",
      duration: 60,
      rating: 8.8,
      tags: ["adventure", "nature"],
    },
  ],
  photo: [
    {
      id: 13,
      name: "Cầu An Hội",
      lat: 15.882,
      lng: 108.331,
      type: "photo",
      duration: 20,
      rating: 8.0,
      tags: ["photo"],
    },
    {
      id: 14,
      name: "Phố Đèn Lồng",
      lat: 15.8791,
      lng: 108.3263,
      type: "photo",
      duration: 30,
      rating: 9.3,
      tags: ["photo", "culture"],
    },
  ],
  shopping: [
    {
      id: 15,
      name: "Chợ Hội An",
      lat: 15.8812,
      lng: 108.3282,
      type: "shopping",
      duration: 60,
      rating: 7.5,
      tags: ["shopping", "food"],
    },
    {
      id: 16,
      name: "Reaching Out Tea House",
      lat: 15.8795,
      lng: 108.3255,
      type: "shopping",
      duration: 45,
      rating: 8.7,
      tags: ["shopping", "culture"],
    },
  ],
}

// Helper: Lấy tất cả places theo interests
export function getPlacesByInterests(interests: string[]) {
  const allPlaces: any[] = []

  interests.forEach((interest) => {
    if (placesDatabase[interest as keyof typeof placesDatabase]) {
      allPlaces.push(...placesDatabase[interest as keyof typeof placesDatabase])
    }
  })

  // Loại bỏ duplicate (nếu 1 place có nhiều tags)
  const uniquePlaces = Array.from(
    new Map(allPlaces.map((p) => [p.id, p])).values()
  )

  return uniquePlaces
}