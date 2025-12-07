"use client"

import { useEffect, useRef, useState } from "react"
import { Loader2, MapPin } from "lucide-react"

declare global {
  interface Window {
    L: typeof import("leaflet") & {
      Routing?: { control: (options: any) => any }
    }
  }
}

interface Place {
  id: number
  name: string
  lat: number
  lng: number
  type: string
  duration: number
  order: number
}

interface ItineraryMapProps {
  places: Place[]
}

export function ItineraryMap({ places }: ItineraryMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!mapRef.current || places.length === 0) return
    
    // Xóa map cũ 
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove()
      mapInstanceRef.current = null
    }

    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`)
        if (existing) { resolve(); return }
        const script = document.createElement("script")
        script.src = src
        script.async = true
        script.onload = () => resolve()
        script.onerror = () => reject(new Error(`Failed to load ${src}`))
        document.head.appendChild(script)
      })
    }

    const loadCSS = (href: string) => {
      if (document.querySelector(`link[href="${href}"]`)) return
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = href
      document.head.appendChild(link)
    }

    const initMap = async () => {
      try {
        loadCSS("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css")
        loadCSS("https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.css")
        
        await loadScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js")
        await new Promise<void>(resolve => {
          const check = () => window.L ? resolve() : setTimeout(check, 50)
          check()
        })

        await loadScript("https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.min.js")
        await new Promise<void>(resolve => setTimeout(resolve, 1000))

        const L = window.L
        
        // Clear container trước khi khởi tạo
        if (mapRef.current) {
          mapRef.current.innerHTML = ''
          mapRef.current._leaflet_id = null as any
        }
        
        const map = L.map(mapRef.current!).setView([places[0].lat, places[0].lng], 14)
        mapInstanceRef.current = map

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap"
        }).addTo(map)

        // Màu cho từng điểm (theo thứ tự)
        const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6"]
        
        // Thêm markers theo thứ tự
        places.forEach((place, idx) => {
          const color = colors[idx % colors.length]
          const icon = L.divIcon({
            html: `<div style="background: ${color}; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; font-weight: bold; color: white; font-size: 14px;">${place.order}</div>`,
            className: "custom-marker",
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          })

          L.marker([place.lat, place.lng], { icon })
            .addTo(map)
            .bindPopup(`<b>${place.order}. ${place.name}</b><br/>⏱️ ${place.duration} phút`)
        })

        // Vẽ routing qua tất cả các điểm
        if (window.L.Routing && places.length > 1) {
          const waypoints = places.map(p => L.latLng(p.lat, p.lng))
          const routingControl = window.L.Routing.control({
            waypoints,
            routeWhileDragging: false,
            addWaypoints: false,
            draggableWaypoints: false,
            fitSelectedRoutes: true,
            showAlternatives: false,
            lineOptions: {
              styles: [{ color: "#3b82f6", weight: 4, opacity: 0.7 }]
            },
            createMarker: () => null
          }).addTo(map)

          setTimeout(() => {
            const container = routingControl.getContainer()
            if (container) container.style.display = "none"
          }, 100)
        }

        // Fit bounds để hiển thị tất cả điểm
        const bounds = L.latLngBounds(places.map(p => [p.lat, p.lng]))
        map.fitBounds(bounds, { padding: [50, 50] })

        setIsLoading(false)
      } catch (err) {
        console.error(err)
        setIsLoading(false)
      }
    }

    initMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [places])

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <MapPin className="w-6 h-6" />
          Lịch trình của bạn ({places.length} điểm)
        </h2>
      </div>

      {/* Map */}
      <div className="relative h-[500px]">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}
        <div ref={mapRef} className="w-full h-full" />
      </div>

      {/* Timeline bên dưới */}
      <div className="p-6 bg-gray-50">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <span className="text-lg">📍</span>
          Chi tiết lịch trình:
        </h3>
        <div className="space-y-3">
          {places.map((place, idx) => (
            <div
              key={place.id}
              className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                {place.order}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-base">{place.name}</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  ⏱️ {place.duration} phút • 📍 {place.type}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tổng thời gian */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm font-medium text-blue-900">
            ⏱️ Tổng thời gian: {places.reduce((sum, p) => sum + p.duration, 0)} phút 
            ({Math.round(places.reduce((sum, p) => sum + p.duration, 0) / 60 * 10) / 10} giờ)
          </p>
        </div>
      </div>
    </div>
  )
}