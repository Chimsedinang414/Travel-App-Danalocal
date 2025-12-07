// components/premium-place-card.tsx
"use client"

import Link from "next/link"
import Image from "next/image"
import { Star, Zap, Phone } from "lucide-react" // Thêm icon Phone
import type { Place } from "@/lib/data"

interface PremiumPlaceCardProps {
  place: Place
}

export function PremiumPlaceCard({ place }: PremiumPlaceCardProps) {
  const phoneNumber = "0975683680"; // Đặt số điện thoại vào biến để dễ quản lý

  const handleCallClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // 1. NGĂN CHẶN click lan truyền lên thẻ Link (<a>) bên ngoài.
    e.stopPropagation(); 
    
    // 2. Chặn hành vi mặc định của button (nếu có, thường là submit form).
    e.preventDefault(); 
    
    // 3. Thực hiện hành động gọi điện.
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    // THẺ <a> BÊN NGOÀI (Từ Next/Link)
    <Link href={`/place/${place.id}`}>
      <article className="relative group cursor-pointer h-full">
        <div className="relative overflow-hidden rounded-2xl border-2 border-amber-400/30 bg-gradient-to-br from-slate-900 to-slate-950 shadow-2xl hover:shadow-amber-500/30 transition-all duration-500 group-hover:border-amber-400/60 h-full flex flex-col">
          {/* ... (Phần hiển thị ảnh và badge không đổi) ... */}
          <div className="relative h-48 overflow-hidden">
             <Image
               src={place.image || "/placeholder.svg"}
               alt={place.name}
               fill
               className="object-cover group-hover:scale-110 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/80" />
             <div className="absolute top-3 left-3 bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-500 text-slate-900 px-2.5 py-1 rounded-full font-bold text-xs shadow-lg shadow-amber-500/50 flex items-center gap-1">
               <span>⭐</span>
               <span>Nổi bật</span>
             </div>
             <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 border border-amber-400/30">
               <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
               <span className="text-white font-semibold text-sm">{place.rating}</span>
             </div>
             <div className="absolute bottom-2 right-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-2 py-1 rounded-lg font-bold text-xs shadow-lg shadow-red-500/50 flex items-center gap-1">
               <Zap className="w-3 h-3" />
               Giảm 15%
             </div>
          </div>
          {/* Content */}
          <div className="p-3 flex-1 flex flex-col">
            <h3 className="text-white font-bold text-base mb-1 group-hover:text-amber-300 transition-colors line-clamp-1">
              {place.name}
            </h3>
            <p className="text-slate-300 text-xs line-clamp-2 mb-2 flex-1">{place.description}</p>
            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-2">
              {place.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-amber-500/20 text-amber-200 text-xs rounded-full font-medium border border-amber-400/40"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA Button ĐÃ SỬA: Thay <a> bằng <button> */}
            <button // <--- Đã thay thế thẻ <a>
              type="button" // Luôn thêm type="button" cho các nút không phải submit
              onClick={handleCallClick} // <--- Dùng hàm đã tạo để xử lý logic gọi điện và ngăn chặn sự kiện
              className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 hover:from-orange-600 hover:via-red-600 hover:to-orange-700 text-white font-bold py-2 px-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/50 flex items-center justify-center gap-2 group/btn text-sm"
            >
              <Phone className="w-4 h-4" /> {/* Thêm icon Phone để trực quan hơn */}
              <span>Gọi đặt ngay</span>
            </button>
          </div>
        </div>
      </article>
    </Link>
  )
}