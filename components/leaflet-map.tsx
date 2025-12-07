"use client"

import { useEffect, useRef, useState } from "react"
import { Loader2, Navigation, X } from "lucide-react"
import { Button } from "@/components/ui/button"


declare global {
  interface Window {
    L: typeof import("leaflet") & {
      Routing?: {
        control: (options: any) => any
      }
    }
  }
}

interface LeafletMapProps {
  destinationLat: number
  destinationLng: number
  destinationName: string
  onClose: () => void
  isFullscreen?: boolean
}

export function LeafletMap({
  destinationLat,
  destinationLng,
  destinationName,
  onClose,
  isFullscreen = false,
}: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)

  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [isFullscreenMode, setIsFullscreenMode] = useState(isFullscreen)

  const flyToUserLocation = () => {
  if (mapInstanceRef.current && userLocation) {
    mapInstanceRef.current.flyTo([userLocation.lat, userLocation.lng], 15, {
      duration: 1.5
    })
  }
}


  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return

    const loadScript = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const existingScript = document.querySelector(`script[src="${src}"]`)
        if (existingScript) {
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
      const map = L.map(mapRef.current).setView([destinationLat, destinationLng], 13)
      mapInstanceRef.current = map

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map)

      const userIcon = L.divIcon({
        html: '<div style="background: #0ea5e9; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
        className: "custom-marker",
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      })

      const destIcon = L.divIcon({
        html: '<div style="background: #ef4444; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
        className: "custom-marker",
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      })

      L.marker([userLat, userLng], { icon: userIcon }).addTo(map).bindPopup("Vị trí của bạn")
      L.marker([destinationLat, destinationLng], { icon: destIcon }).addTo(map).bindPopup(destinationName).openPopup()

      if (window.L.Routing) {
        try {
          const routingControl = window.L.Routing.control({
            waypoints: [L.latLng(userLat, userLng), L.latLng(destinationLat, destinationLng)],
            routeWhileDragging: false,
            addWaypoints: false,
            draggableWaypoints: false,
            fitSelectedRoutes: true,
            showAlternatives: false,
            lineOptions: {
              styles: [{ color: "#0ea5e9", weight: 5, opacity: 0.8 }],
              extendToWaypoints: true,
              missingRouteTolerance: 0,
            },
            createMarker: () => null,
          }).addTo(map)

          setTimeout(() => {
            const container = routingControl.getContainer()
            if (container) container.style.display = "none"
          }, 100)
        } catch (err) {
          console.log("[v0] routing failed but map OK")
        }
      }

      const bounds = L.latLngBounds([
        [userLat, userLng],
        [destinationLat, destinationLng],
      ])
      map.fitBounds(bounds, { padding: [50, 50] })

      setIsLoading(false)
    }
    const flyToUserLocation = () => {
  if (mapInstanceRef.current && userLocation) {
    mapInstanceRef.current.flyTo([userLocation.lat, userLocation.lng], 15, {
      duration: 1.5
    })
  }
}

    const loadMap = async () => {
      try {
        loadCSS("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css")
        loadCSS("https://unpkg.com/leaflet-routing-machine@3.2.12/dist/leaflet-routing-machine.css")

        await loadScript("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js")

        await new Promise<void>((resolve) => {
          const check = () => (window.L ? resolve() : setTimeout(check, 50))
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

        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const { latitude, longitude } = pos.coords
              setUserLocation({ lat: latitude, lng: longitude })
              initializeMap(latitude, longitude)
            },
            () => {
              const fallbackLat = 16.0544
              const fallbackLng = 108.2022
              setUserLocation({ lat: fallbackLat, lng: fallbackLng })
              initializeMap(fallbackLat, fallbackLng)
            },
            { enableHighAccuracy: true, timeout: 10000 },
          )
        }
      } catch (err) {
        console.error(err)
        setError("Không thể tải bản đồ")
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
  }, [destinationLat, destinationLng, destinationName, isFullscreenMode])


  useEffect(() => {
    if (mapInstanceRef.current) {
      setTimeout(() => {
        mapInstanceRef.current.invalidateSize()
      }, 200)
    }
  }, [isFullscreenMode])

  return (
    <div
      className={`${isFullscreenMode ? "fixed inset-0 z-50 bg-background" : "bg-card rounded-2xl overflow-hidden border border-border shadow-lg"}`}
    >
      <div className="flex items-center justify-between px-4 py-3 bg-secondary/50 border-b border-border">
        <div className="flex items-center gap-2">
          <Navigation className="w-5 h-5 text-primary" />
          <span className="font-medium text-foreground">Chỉ đường đến {destinationName}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFullscreenMode(!isFullscreenMode)}
            className="hover:bg-primary/10 hover:text-primary"
          >
            <span className="text-lg font-bold">↔</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className={`relative ${isFullscreenMode ? "h-[calc(100vh-60px)]" : "h-[350px] md:h-[400px]"}`}>
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted z-10">
            <Loader2 className="w-8 h-8 text-primary animate-spin mb-3" />
            <p className="text-muted-foreground">Đang lấy vị trí của bạn...</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted z-10">
            <p className="text-destructive">{error}</p>
          </div>
        )}

        <div ref={mapRef} className="w-full h-full" />
        {!isLoading && userLocation && (
  <Button
    onClick={flyToUserLocation}
    size="icon"
    className="absolute bottom-6 right-6 z-[1000] bg-white hover:bg-gray-100 text-gray-700 shadow-lg border border-gray-300 rounded-lg w-12 h-12"
    title="Bay về vị trí của bạn"
  >
    <Navigation className="w-5 h-5 text-blue-600" />
  </Button>
)}
      </div>
           
      {userLocation && !isLoading && (
        <div className="px-4 py-3 bg-secondary/30 border-t border-border">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span>Vị trí của bạn</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <span>{destinationName}</span>
              
            </div>
          </div>
        </div>
      )}
      
    </div>
  )
}
