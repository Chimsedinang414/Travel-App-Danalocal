// lib/itinerary-algorithms.ts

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

export interface UserPreferences {
  [key: string]: number // e.g., { "food": 0.8, "culture": 0.6 }
}

export interface Location {
  lat: number
  lng: number
}

// ============================================
// 1. CALCULATE DISTANCE (Haversine Formula)
// ============================================
export function calculateDistance(point1: Location, point2: Location): number {
  const R = 6371 // Bán kính Trái Đất (km)
  const dLat = ((point2.lat - point1.lat) * Math.PI) / 180
  const dLon = ((point2.lng - point1.lng) * Math.PI) / 180

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((point1.lat * Math.PI) / 180) *
      Math.cos((point2.lat * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c // Kết quả: km
}

// ============================================
// 2. SCORING SYSTEM
// ============================================

// 2.1 Tính điểm sở thích
function matchInterests(place: Place, userPrefs: UserPreferences): number {
  let score = 0
  let totalWeight = 0

  place.tags.forEach((tag) => {
    if (userPrefs[tag]) {
      score += userPrefs[tag]
      totalWeight += 1
    }
  })

  return totalWeight > 0 ? score / totalWeight : 0
}

// 2.2 Tính điểm khoảng cách
function calculateProximityScore(place: Place, userLocation: Location): number {
  const distance = calculateDistance(userLocation, place)

  if (distance < 0.5) return 1.0 // < 500m: tuyệt vời
  if (distance < 1.0) return 0.9 // < 1km: rất tốt
  if (distance < 2.0) return 0.7 // < 2km: tốt
  if (distance < 5.0) return 0.5 // < 5km: chấp nhận được
  return 0.3 // > 5km: xa
}

// 2.3 Đánh giá tổng hợp
export function scorePlaces(
  places: Place[],
  userPrefs: UserPreferences,
  userLocation: Location
): (Place & { score: number })[] {
  return places
    .map((place) => {
      // Điểm sở thích (40%)
      const interestScore = matchInterests(place, userPrefs)

      // Điểm khoảng cách (30%)
      const proximityScore = calculateProximityScore(place, userLocation)

      // Điểm phổ biến (30%)
      const popularityScore = place.rating / 10

      // Tổng hợp
      const totalScore =
        interestScore * 0.4 + proximityScore * 0.3 + popularityScore * 0.3

      return {
        ...place,
        score: totalScore,
      }
    })
    .sort((a, b) => b.score - a.score) // Sắp xếp giảm dần
}

// ============================================
// 3. KNAPSACK ALGORITHM
// ============================================
export function knapsackItinerary(
  places: (Place & { score: number })[],
  maxTime: number
): (Place & { score: number })[] {
  const n = places.length

  // dp[i][t] = giá trị tối đa với i địa điểm đầu và t phút
  const dp: number[][] = Array(n + 1)
    .fill(0)
    .map(() => Array(maxTime + 1).fill(0))

  // Dynamic Programming
  for (let i = 1; i <= n; i++) {
    const place = places[i - 1]

    for (let t = 0; t <= maxTime; t++) {
      // Không chọn địa điểm này
      dp[i][t] = dp[i - 1][t]

      // Nếu đủ thời gian thì xét có nên chọn không
      if (t >= place.duration) {
        const valueIfChoose = place.score + dp[i - 1][t - place.duration]
        dp[i][t] = Math.max(dp[i][t], valueIfChoose)
      }
    }
  }

  // Truy vết để tìm các địa điểm được chọn
  const selected: (Place & { score: number })[] = []
  let i = n
  let t = maxTime

  while (i > 0 && t > 0) {
    if (dp[i][t] !== dp[i - 1][t]) {
      selected.push(places[i - 1])
      t -= places[i - 1].duration
    }
    i--
  }

  return selected.reverse()
}

// ============================================
// 4. TSP - NEAREST NEIGHBOR
// ============================================
export function optimizeRoute(
  userLocation: Location,
  places: Place[]
): Place[] {
  if (places.length === 0) return []
  if (places.length === 1) return places

  const unvisited = [...places]
  const route: Place[] = []
  let current: Location = userLocation

  while (unvisited.length > 0) {
    let nearest: Place | null = null
    let minDist = Infinity

    // Tìm điểm gần nhất chưa đi
    unvisited.forEach((place) => {
      const dist = calculateDistance(current, place)
      if (dist < minDist) {
        minDist = dist
        nearest = place
      }
    })

    if (nearest) {
      route.push(nearest)
      current = { lat: nearest.lat, lng: nearest.lng }
      const index = unvisited.findIndex((p) => p.id === nearest!.id)
      unvisited.splice(index, 1)
    }
  }

  return route
}

// ============================================
// 5. KẾT HỢP TẤT CẢ - SMART ITINERARY
// ============================================
export function generateSmartItinerary(
  userLocation: Location,
  allPlaces: Place[],
  userPrefs: UserPreferences,
  maxTime: number
): Place[] {
  // BƯỚC 1: Scoring - Lọc & xếp hạng
  const rankedPlaces = scorePlaces(allPlaces, userPrefs, userLocation)

  // BƯỚC 2: Knapsack - Chọn trong giới hạn thời gian
  const selectedPlaces = knapsackItinerary(rankedPlaces, maxTime)

  // BƯỚC 3: TSP - Tối ưu thứ tự đi
  const optimizedRoute = optimizeRoute(userLocation, selectedPlaces)

  // Thêm order number
  return optimizedRoute.map((place, index) => ({
    ...place,
    order: index + 1,
  }))
}