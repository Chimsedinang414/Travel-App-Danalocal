"use client"

import { useEffect, useRef, useState } from "react"
import { Loader2, MapPin, Navigation2 } from "lucide-react"
import { Button } from "@/components/ui/button"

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
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null)

  // Hàm bay về vị trí người dùng
  const flyToUserLocation = () => {
    if (mapInstanceRef.current && userLocation) {
      mapInstanceRef.current.flyTo([userLocation.lat, userLocation.lng], 15, {
        duration: 1.5
      })
    }
  }

  useEffect(() => {
    if (!mapRef.current || places.length === 0 || mapInstanceRef.current) return

    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`)
        if (existing) { 
          resolve()
          return 
        }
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

    const initializeMap = (userLat: number, userLng: number) => {
      if (!mapRef.current || !window.L) return

      const L = window.L
      
      // KHÔNG XÓA innerHTML - đây là lý do dragging bị mất!
      const map = L.map(mapRef.current).setView([userLat, userLng], 14)
      mapInstanceRef.current = map

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
        maxZoom: 19
      }).addTo(map)

      // Marker vị trí người dùng (màu xanh lá, icon location)
      const userIcon = L.divIcon({
        html: `<div style="background: #10b981; width: 36px; height: 36px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; font-size: 18px;">📍</div>`,
        className: "user-location-marker",
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      })

      L.marker([userLat, userLng], { icon: userIcon })
        .addTo(map)
        .bindPopup("<b>📍 Vị trí của bạn</b><br/>Điểm xuất phát")

      // Màu cho từng điểm du lịch
      const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6"]
      
      // Thêm markers cho các điểm du lịch
      places.forEach((place) => {
        const color = colors[(place.order - 1) % colors.length]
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

      // Vẽ routing từ vị trí người dùng qua tất cả các điểm
      if (window.L.Routing && places.length > 0) {
        const waypoints = [
          L.latLng(userLat, userLng),
          ...places.map(p => L.latLng(p.lat, p.lng))
        ]
        
        try {
          const routingControl = window.L.Routing.control({
            waypoints,
            routeWhileDragging: false,
            addWaypoints: false,
            draggableWaypoints: false,
            fitSelectedRoutes: true,
            showAlternatives: false,
            lineOptions: {
              styles: [{ color: "#3b82f6", weight: 4, opacity: 0.7 }],
              extendToWaypoints: true,
              missingRouteTolerance: 0
            },
            createMarker: () => null
          }).addTo(map)

          setTimeout(() => {
            const container = routingControl.getContainer()
            if (container) container.style.display = "none"
          }, 100)
        } catch (err) {
          console.warn("Routing failed but map OK")
        }
      }

      // Fit bounds để hiển thị tất cả điểm
      const allPoints = [
        [userLat, userLng],
        ...places.map(p => [p.lat, p.lng])
      ]
      const bounds = L.latLngBounds(allPoints as [number, number][])
      map.fitBounds(bounds, { padding: [50, 50] })

      setIsLoading(false)
    }

    const loadMap = async () => {
      try {
        loadCSS("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css")
        loadCSS("https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.css")
        
        await loadScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js")
        await new Promise<void>(resolve => {
          const check = () => window.L ? resolve() : setTimeout(check, 50)
          check()
        })

        await loadScript("https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.min.js")
        
        await new Promise<void>((resolve) => {
          const timeout = setTimeout(resolve, 2000)
          const check = () => {
            if (window.L?.Routing) {
              clearTimeout(timeout)
              resolve()
            } else setTimeout(check, 50)
          }
          check()
        })

        // Lấy vị trí người dùng
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const { latitude, longitude } = pos.coords
              setUserLocation({ lat: latitude, lng: longitude })
              initializeMap(latitude, longitude)
            },
            () => {
              // Fallback về trung tâm Hội An
              const fallbackLat = 15.8797
              const fallbackLng = 108.3267
              setUserLocation({ lat: fallbackLat, lng: fallbackLng })
              initializeMap(fallbackLat, fallbackLng)
            },
            { enableHighAccuracy: true, timeout: 10000 }
          )
        }
      } catch (err) {
        console.error(err)
        setIsLoading(false)
      }
    }

    loadMap()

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
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 z-[1000] pointer-events-none">
            <Loader2 className="w-8 h-8 text-primary animate-spin mb-3" />
            <p className="text-muted-foreground">Đang lấy vị trí của bạn...</p>
          </div>
        )}
        
        <div ref={mapRef} className="w-full h-full" />
        
        {/* Nút định vị - giống Google Maps */}
        {!isLoading && userLocation && (
          <Button
            onClick={flyToUserLocation}
            size="icon"
            className="absolute bottom-6 right-6 z-[1000] bg-white hover:bg-gray-100 text-gray-700 shadow-lg border border-gray-300 rounded-lg w-12 h-12"
            title="Bay về vị trí của bạn"
          >
            <Navigation2 className="w-5 h-5 text-blue-600" />
          </Button>
        )}
      </div>

      {/* Timeline bên dưới */}
      <div className="p-6 bg-gray-50">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <span className="text-lg">🗓</span>
          Chi tiết lịch trình:
        </h3>
        
        {/* Điểm xuất phát */}
        <div className="mb-3 p-4 bg-green-50 rounded-lg border-2 border-green-200">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-sm">
              📍
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-base">Vị trí của bạn</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Điểm xuất phát
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {places.map((place) => (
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