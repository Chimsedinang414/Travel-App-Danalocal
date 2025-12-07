export interface BookingPartner {
  name: string
  url: string
  logo: string
}

export interface Place {
  id: number
  name: string
  description: string
  image: string
  tags: string[]
  bookingPartners: BookingPartner[]
  rating: number
  lat: number
  lng: number
  hidden?: boolean
  popularity: number
  featured?: boolean
  pro?: boolean
  isPremium?: boolean // Thêm field isPremium để sử dụng
}

export interface Review {
  id: number
  user_id: string
  place_id: number
  rating: number
  comment: string
  created_at: string
  userName: string
}

export const places: Place[] = [
  {
    id: 1,
    name: "Bà Nà Hills",
    description:
      "Khu du lịch nổi tiếng với cáp treo và Cầu Vàng. Nằm ở độ cao 1.487m so với mực nước biển, nơi đây có khí hậu mát mẻ quanh năm và là điểm đến lý tưởng cho gia đình.",
    image: "/banahills.jpg",
    tags: ["checkin", "gia đình", "giải trí"],
    bookingPartners: [
      { name: "Agoda", url: "https://www.agoda.com/vi-vn/mercure-danang-french-village-bana-hills_2/hotel/da-nang-vn.html?countryId=38&finalPriceView=1&isShowMobileAppPrice=false&cid=-1&numberOfBedrooms=&familyMode=false&adults=2&children=0&rooms=1&maxRooms=0&checkIn=2025-12-13&isCalendarCallout=false&childAges=&numberOfGuest=0&missingChildAges=false&travellerType=1&showReviewSubmissionEntry=false&currencyCode=VND&isFreeOccSearch=false&flightSearchCriteria=%5Bobject+Object%5D&los=1&searchrequestid=86588b01-41f9-457c-993f-b8d996254d52&ds=qOSrgDlcsF3hJvhn", logo: "agoda" },
      { name: "Klook", url: "https://www.klook.com/activity/13283-ba-na-hills-ticket-da-nang/?spm=Home.SearchStart_TopicListing_LIST&clickId=339a15366a", logo: "klook" },
      { name: "Traveloka", url: "https://www.traveloka.com/en-en/hotel/search?spec=04-12-2025.05-12-2025.1.1.LANDMARK.91663072401401.Ba%20Na%20Hills%20SunWorld.2", logo: "traveloka" },
      { name: "Booking.com", url: "https://www.booking.com/ba-na-hills", logo: "booking" },
    ],
    rating: 4.7,
    lat: 15.9977,
    lng: 107.9875,
    hidden: false,
    popularity: 3500,
    featured: true,
    pro: true,
    isPremium: true, //  Đánh dấu premium
  },
  {
   id: 2,
    name: "Biển Mỹ Khê",
    description:
      "Bãi biển đẹp, nước trong xanh, cát trắng mịn. Được Forbes bình chọn là một trong những bãi biển đẹp nhất hành tinh, phù hợp cho tắm biển và các hoạt động thể thao nước.",
    image: "/mykhebeach.jpg",
    tags: ["biển", "chill", "gia đình"],
    bookingPartners: [
      { name: "Traveloka", url: "https://www.traveloka.com/my-khe-beach", logo: "traveloka" },
      { name: "Agoda", url: "https://www.agoda.com/my-khe-beach", logo: "agoda" },
      { name: "Booking.com", url: "https://www.booking.com/my-khe-beach", logo: "booking" },
    ],
    rating: 4.5,
    lat: 16.0544,
    lng: 108.2472,
    hidden: false,
    popularity: 4200,
    featured: true,
  },
  {
   id: 3,
    name: "Chùa Linh Ứng",
    description:
      "Ngôi chùa lớn, nổi tiếng với tượng Phật Bà cao 67m. Tọa lạc trên bán đảo Sơn Trà, từ đây có thể ngắm toàn cảnh thành phố và vịnh Đà Nẵng tuyệt đẹp.",
    image: "/chualinhung.jpg",
    tags: ["văn hóa", "checkin", "chill"],
    bookingPartners: [
      { name: "Klook", url: "https://www.klook.com/linh-ung-pagoda", logo: "klook" },
      { name: "Traveloka", url: "https://www.traveloka.com/linh-ung", logo: "traveloka" },
      { name: "Agoda", url: "https://www.agoda.com/linh-ung", logo: "agoda" },
    ],
    rating: 4.6,
    lat: 16.1004,
    lng: 108.2772,
    hidden: false,
    popularity: 2800,
    featured: true,
  },
  {
    id: 4,
    name: "Cầu Rồng",
    description:
      "Cây cầu biểu tượng Đà Nẵng, phun lửa và nước vào 21h thứ 7 và Chủ nhật. Dài 666m, là cây cầu hình rồng dài nhất thế giới và điểm check-in không thể bỏ qua.",
    image: "/cầu rồng nét.jpg",
    tags: ["checkin", "chill", "văn hóa"],
    bookingPartners: [
      { name: "Traveloka", url: "https://www.traveloka.com/vi-vn/hotel/vietnam/landmark/dragon-bridge-91753403423370?id=12581114202439918079&adloc=vi-vn&kw=&gmt=&gn=g&gd=c&gdm=&gcid=713939306842&gdp=&gdt=&gap=&pc=1&cp=VN_HO_SM_AU_AL_Google+-+HO+-+DSA-VN/vi+-+H+-+Hotel+Page+-+DOM+-+VN_Da+Nang_X-X+|+CID:10009958,RID:10010083_&aid=168399847620&wid=dsa-2418174931087&fid=&gid=1028809&utm_id=HRyChEiZ&ad_id=713939306842&target_id=dsa-2418174931087&click_id=CjwKCAiAxc_JBhA2EiwAFVs7XHLRf1BtrrZ8a-S5U6U0qBFDlInn1ZQzweCocQ2z7ETfdKaVTKsl4RoCEF4QAvD_BwE&group_id=168399847620&gad_source=1&gad_campaignid=21718339576&gbraid=0AAAAADi60UmQ5fc1roMrb-O93ElMSNOBD&gclid=CjwKCAiAxc_JBhA2EiwAFVs7XHLRf1BtrrZ8a-S5U6U0qBFDlInn1ZQzweCocQ2z7ETfdKaVTKsl4RoCEF4QAvD_BwE", logo: "traveloka" },
      { name: "Klook", url: "https://www.klook.com/dragon-bridge", logo: "klook" },
      { name: "Booking.com", url: "https://www.booking.com/dragon-bridge", logo: "booking" },
      { name: "Agoda", url: "https://www.agoda.com/dragon-bridge", logo: "agoda" },
    ],
    rating: 4.8,
    lat: 16.061,
    lng: 108.227,
    hidden: false,
    popularity: 5100,
    featured: true,
    pro: false,
    isPremium: true, // Đánh dấu premium
  },
  {
     id: 5,
    name: "Helio Center",
    description:
      "Khu vui chơi – ăn uống – giải trí cho gia đình. Tổ hợp giải trí lớn nhất miền Trung với nhiều trò chơi, nhà hàng và khu mua sắm đa dạng.",
    image: "/helio.jpg",
    tags: ["giải trí", "gia đình", "ẩm thực"],
    bookingPartners: [
      { name: "Klook", url: "https://helio.vn/vi/", logo: "klook" },
      { name: "Traveloka", url: "https://www.traveloka.com/helio-center", logo: "traveloka" },
      { name: "Agoda", url: "https://www.agoda.com/helio-center", logo: "agoda" },
    ],
    rating: 4.4,
    lat: 16.0471,
    lng: 108.2068,
    hidden: false,
    popularity: 2100,
    featured: true,
  },
  {
    id: 6,
    name: "Quán chè Bắc Mỹ An",
    description:
      "Quán chè truyền thống nổi tiếng ở chợ Bắc Mỹ An với các loại chè mát, nước chanh, nước ép trái cây tươi. Quán được yêu thích bởi học sinh, sinh viên và những người thích đồ uống mát lạnh.",
    image: "/chebo.jpg",
    tags: ["ẩm thực", "chill"],
    bookingPartners: [
      { name: "ShoopeFood", url: "https://shopee.vn/m/dat-do-an-online-shopeefood", logo: "klook" },
      { name: "Grap Ngay", url: "https://www.grab.com/vn/food-blog/talk-of-the-town/danang-ghe-hang-kem-bo-co-van-noi-tieng-khu-cho-bac-my-an/", logo: "Grap" },
    ],
    rating: 4.3,
    lat: 16.0456,
    lng: 108.2089,
    hidden: true,
    popularity: 1200,
  },
  {
    id: 7,
    name: "Vinpearl Nam Hội An",
    description:
      "Chợ truyền thống Đà Nẵng nổi tiếng với các hàng hóa địa phương, thực phẩm tươi sống, lịch sử lâu đời. Là nơi lý tưởng để trải nghiệm cuộc sống địa phương và mua sắm.",
    image: "/vinperlhoian.jpg",
    tags: ["ẩm thực", "chill", "gia đình"],
    bookingPartners: [
      { name: "Traveloka", url: "https://www.traveloka.com/bac-my-an-market", logo: "traveloka" },
      { name: "Agoda", url: "https://www.agoda.com/bac-my-an", logo: "agoda" },
    ],
    rating: 4.2,
    lat: 16.0445,
    lng: 108.2095,
    hidden: true,
    popularity: 800,
    pro: true,
  },
  {
     id: 8,
    name: "Sơn Trà Marina",
    description:
      "Bến du thuyền mang đến một trải nghiệm du lịch mới mẻ nhờ vẻ đẹp thiên nhiên được tạo hóa ban tặng, bên cạnh những dịch vụ và tiện ích chất lượng.",
    image: "/sontramarina.jpg",
    tags: ["biển", "gia đình", "thể thao"],
    bookingPartners: [
      { name: "Klook", url: "https://www.klook.com/hang-cop-beach", logo: "klook" },
      { name: "Booking.com", url: "https://www.booking.com/hang-cop", logo: "booking" },
    ],
    rating: 4.6,
    lat: 16.0122,
    lng: 108.1889,
    hidden: false,
    popularity: 1600,
    pro: true,
  },
  {
  "id": 9,
  "name": "InterContinental Đà Nẵng Sun Peninsula Resort",
  "description": "Nghỉ dưỡng sang trọng tại khu nghỉ dưỡng 5 sao đẳng cấp thế giới, tọa lạc tại Bán đảo Sơn Trà. Nơi có kiến trúc độc đáo, bãi biển riêng tư và dịch vụ hoàn hảo, mang đến trải nghiệm nghỉ dưỡng khó quên.",
  "image": "/intercoldential.webp",
  "tags": ["nghỉ dưỡng", "checkin", "sang trọng", "bãi biển"],
  "bookingPartners": [
    {
      "name": "Website",
      "url": "https://www.ihg.com/intercontinental/hotels/gb/en/find-hotels/select-roomrate?fromRedirect=true&qSrt=sBR&qIta=99502222&icdv=99502222&qSlH=DADHA&qRms=1&qAdlt=2&qChld=0&qCiD=07&qCiMy=112025&qCoD=09&qCoMy=112025&setPMCookies=true&qSHBrC=IC&qDest=Bai%20Bac%20Marine%20Ecology,%20Danang,%20VN&srb_u=1&qRmFltr=",
      "logo": "intercontinental"
    },
    {
      "name": "Booking.com",
      "url": "https://www.booking.com/hotel/vn/intercontinental-danang-sun-peninsula-resort.vi.html",
      "logo": "booking"
    },
    {
      "name": "Agoda",
      "url": "https://www.agoda.com/vi-vn/intercontinental-danang-sun-peninsula-resort/hotel/da-nang-vn.html",
      "logo": "agoda"
    }
  ],
  "rating": 4.9,
  "lat": 16.1265,
  "lng": 108.2871,
  "hidden": false,
  "popularity": 4500,
  "pro": true,
  "isPremium": true
},
  {
   id: 10,
    name: "Nhà hàng Madame Lân",
    description:
      "Nhà hàng ẩm thực Việt nổi tiếng với các món ăn truyền thống Huế, trang trí sang trọng với cảnh quan đẹp. Menu đa dạng từ hải sản tươi sống đến các món ăn đặc sắc Đà Nẵng.",
    image: "/madamlan.jpg",
    tags: ["ẩm thực", "chill"],
    bookingPartners: [
      { name: "Shoppe Food", url: "https://shopee.vn/m/dat-do-an-online-shopeefood", logo: "klook" },
      { name: "Traveloka", url: "https://www.traveloka.com/madame-lan", logo: "traveloka" },
      { name: "Booking.com", url: "https://www.booking.com/madame-lan", logo: "booking" },
    ],
    rating: 4.7,
    lat: 16.0602,
    lng: 108.2191,
    hidden: true,
    popularity: 2200,
    pro: true,
    isPremium: true, // Đánh dấu premium
  },
  {
   id: 11,
    name: "Tour chèo Súp ở Mân Thái",
    description:
      "Tour chèo thuyền thúng truyền thống ở làng Mân Thái, trải nghiệm cuộc sống địa phương, ngắm cảnh quê hương xinh đẹp. Thích hợp cho gia đình muốn tìm hiểu về nền văn hóa địa phương.",
    image: "/manthaisup.jpg",
    tags: ["gia đình", "giải trí", "chill"],
    bookingPartners: [
      { name: "Klook", url: "https://www.klook.com/man-thai-tour", logo: "klook" },
      { name: "Traveloka", url: "https://www.traveloka.com/man-thai-tour", logo: "traveloka" },
      { name: "Booking.com", url: "https://www.booking.com/man-thai-tour", logo: "booking" },
    ],
    rating: 4.6,
    lat: 16.0178,
    lng: 108.1667,
    hidden: true,
    popularity: 1400,
  },
  {
     id: 12,
    name: "Tour thuyền trên Sông Hàn",
    description:
      "Tour du lịch bằng thuyền trên Sông Hàn, ngắm toàn cảnh Cầu Rồng, các công trình kiến trúc ven sông, Bà Nà Hills và Linh Ứng. Tối có thể xem cầu Rồng phun lửa nước.",
    image: "/toursonghan.jpg",
    tags: ["gia đình", "checkin", "chill"],
    bookingPartners: [
      { name: "Klook", url: "https://www.klook.com/activity/23321-han-river-cruise-my-xuan-cruise-da-nang/", logo: "klook" },
      { name: "Agoda", url: "https://www.agoda.com/han-river-cruise", logo: "agoda" },
      { name: "Traveloka", url: "https://www.traveloka.com/han-river-cruise", logo: "traveloka" },
      { name: "Booking.com", url: "https://www.booking.com/han-river-cruise", logo: "booking" },
    ],
    rating: 4.8,
    lat: 16.0633,
    lng: 108.2268,
    hidden: true,
    popularity: 3100,
    pro: true,
    isPremium: true, 
  },
  {
    id: 13,
    name: "HighLand Coffee Phạm Văn Đồng",
    description:
      "Highlands Coffee – Nơi hương vị cà phê Việt kết hợp hoàn hảo với không gian đẳng cấp và thoải mái. Thưởng thức cà phê rang xay tươi ngon cùng các món ăn nhẹ hấp dẫn trong không gian sang trọng.",
    image: "/highland.jpg",
    tags: ["checkin", "chill", "ăn uống"],
    bookingPartners: [
      { name: "Trang chủ", url: "https://www.highlandscoffee.com.vn/", logo: "highlands" },
      { name: "ShopeeFood", url: "https://shopeefood.vn/thuong-hieu/highlands-coffee", logo: "shopeefood" },
      { name: "GrabFood", url: "https://www.grab.com/vn/food/highlands-coffee/", logo: "grabfood" },
    ],
    rating: 4.7,
    lat: 16.0633, 
    lng: 108.2268, 
    hidden: false, 
    popularity: 4100,
    pro: true, 
    isPremium: false, 
  },
  
]

export const reviews: Review[] = [
  {
    id: 1,
    user_id: "user1",
    place_id: 1,
    rating: 5,
    comment: "Cầu Vàng đẹp tuyệt vời! Cảnh quan hùng vĩ, không khí trong lành. Rất đáng để đến.",
    created_at: "2024-01-15T10:30:00Z",
    userName: "Minh Anh",
  },
  {
    id: 2,
    user_id: "user2",
    place_id: 1,
    rating: 4,
    comment: "Khu du lịch rộng, nhiều trò chơi. Nên đi vào ngày trong tuần để tránh đông.",
    created_at: "2024-01-10T14:20:00Z",
    userName: "Hoàng Long",
  },
  {
    id: 3,
    user_id: "user3",
    place_id: 2,
    rating: 5,
    comment: "Biển sạch đẹp, cát trắng mịn. Hoàng hôn ở đây rất lãng mạn!",
    created_at: "2024-01-12T08:15:00Z",
    userName: "Thu Hà",
  },
  {
    id: 4,
    user_id: "user4",
    place_id: 4,
    rating: 5,
    comment: "Xem rồng phun lửa vào tối thứ 7 cực kỳ ấn tượng. Đông người nhưng xứng đáng!",
    created_at: "2024-01-08T21:45:00Z",
    userName: "Văn Đức",
  },
  {
    id: 5,
    user_id: "user5",
    place_id: 3,
    rating: 5,
    comment: "Chùa linh thiêng, view đẹp nhìn ra biển. Tượng Phật Bà rất uy nghiêm.",
    created_at: "2024-01-05T16:30:00Z",
    userName: "Ngọc Lan",
  },
]

// In-memory storage for new reviews
const allReviews = [...reviews]
let nextReviewId = reviews.length + 1

export function getPlaces(search?: string, tags?: string[]): Place[] {
  let result = [...places]

  if (!search && (!tags || tags.length === 0)) {
    result = result.filter((place) => !place.hidden)
  }

  if (search) {
    const searchLower = search.toLowerCase()
    result = result.filter(
      (place) =>
        place.name.toLowerCase().includes(searchLower) ||
        place.tags.some((tag) => tag.toLowerCase().includes(searchLower)) ||
        place.description.toLowerCase().includes(searchLower),
    )
  }

  if (tags && tags.length > 0) {
    result = result.filter((place) => tags.some((tag) => place.tags.includes(tag.toLowerCase())))
  }

  return result
}

export function getPlaceById(id: number): Place | undefined {
  return places.find((place) => place.id === id)
}

export function getReviewsByPlaceId(placeId: number): Review[] {
  return allReviews
    .filter((review) => review.place_id === placeId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5)
}

export function addReview(placeId: number, rating: number, comment: string, userName: string): Review {
  const newReview: Review = {
    id: nextReviewId++,
    user_id: `user${nextReviewId}`,
    place_id: placeId,
    rating,
    comment,
    created_at: new Date().toISOString(),
    userName,
  }
  allReviews.push(newReview)
  return newReview
}

export function getAverageRating(placeId: number): number {
  const placeReviews = allReviews.filter((r) => r.place_id === placeId)
  if (placeReviews.length === 0) {
    return places.find((p) => p.id === placeId)?.rating || 0
  }
  const sum = placeReviews.reduce((acc, r) => acc + r.rating, 0)
  return Math.round((sum / placeReviews.length) * 10) / 10
}