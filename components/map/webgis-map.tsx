"use client"

import { useEffect, useRef, useState } from "react"
import { useAuth } from "@/lib/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Layers, ZoomIn, ZoomOut, Home, MapPin, Trees, Users, FileText, Settings, Eye, EyeOff } from "lucide-react"

// Mock GIS data types
export interface GISFeature {
  id: string
  type: "forest" | "village" | "claim" | "boundary"
  name: string
  coordinates: [number, number][]
  properties: Record<string, any>
  status?: "approved" | "pending" | "rejected"
}

export interface MapLayer {
  id: string
  name: string
  type: "forest" | "village" | "claim" | "boundary"
  visible: boolean
  color: string
  features: GISFeature[]
}

// Mock data for demonstration
const mockLayers: MapLayer[] = [
  {
    id: "forests",
    name: "Forest Boundaries",
    type: "forest",
    visible: true,
    color: "#22c55e",
    features: [
      {
        id: "forest-1",
        type: "forest",
        name: "Satpura Forest Reserve",
        coordinates: [
          [78.5, 22.3],
          [78.7, 22.3],
          [78.7, 22.5],
          [78.5, 22.5],
        ],
        properties: { area: "2500 hectares", type: "Reserved Forest" },
      },
      {
        id: "forest-2",
        type: "forest",
        name: "Kanha National Park",
        coordinates: [
          [80.6, 22.2],
          [80.9, 22.2],
          [80.9, 22.4],
          [80.6, 22.4],
        ],
        properties: { area: "1945 hectares", type: "National Park" },
      },
    ],
  },
  {
    id: "villages",
    name: "Villages",
    type: "village",
    visible: true,
    color: "#3b82f6",
    features: [
      {
        id: "village-1",
        type: "village",
        name: "Bamhani Village",
        coordinates: [[78.6, 22.4]],
        properties: { population: 1200, households: 240 },
      },
      {
        id: "village-2",
        type: "village",
        name: "Khatiya Village",
        coordinates: [[80.7, 22.3]],
        properties: { population: 850, households: 170 },
      },
    ],
  },
  {
    id: "claims",
    name: "FRA Claims",
    type: "claim",
    visible: true,
    color: "#f59e0b",
    features: [
      {
        id: "claim-1",
        type: "claim",
        name: "Individual Forest Rights - Bamhani",
        coordinates: [
          [78.58, 22.38],
          [78.62, 22.38],
          [78.62, 22.42],
          [78.58, 22.42],
        ],
        properties: { claimant: "Ramesh Kumar", area: "2.5 hectares", type: "Individual" },
        status: "pending",
      },
      {
        id: "claim-2",
        type: "claim",
        name: "Community Forest Rights - Khatiya",
        coordinates: [
          [80.68, 22.28],
          [80.72, 22.28],
          [80.72, 22.32],
          [80.68, 22.32],
        ],
        properties: { claimant: "Khatiya Gram Sabha", area: "15 hectares", type: "Community" },
        status: "approved",
      },
    ],
  },
]

export function WebGISMap() {
  const { user } = useAuth()
  const mapRef = useRef<HTMLDivElement>(null)
  const [layers, setLayers] = useState<MapLayer[]>(mockLayers)
  const [selectedFeature, setSelectedFeature] = useState<GISFeature | null>(null)
  const [mapCenter, setMapCenter] = useState<[number, number]>([79.0, 22.0])
  const [zoomLevel, setZoomLevel] = useState(8)

  // Initialize map (placeholder for actual Leaflet integration)
  useEffect(() => {
    if (mapRef.current) {
      // TODO: Initialize Leaflet map here when ready
      console.log("[v0] Map container ready for Leaflet initialization")
    }
  }, [])

  const toggleLayerVisibility = (layerId: string) => {
    setLayers((prev) => prev.map((layer) => (layer.id === layerId ? { ...layer, visible: !layer.visible } : layer)))
  }

  const zoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 1, 18))
  }

  const zoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 1, 1))
  }

  const resetView = () => {
    setMapCenter([79.0, 22.0])
    setZoomLevel(8)
  }

  const getLayerIcon = (type: string) => {
    switch (type) {
      case "forest":
        return <Trees className="h-4 w-4" />
      case "village":
        return <Users className="h-4 w-4" />
      case "claim":
        return <FileText className="h-4 w-4" />
      default:
        return <MapPin className="h-4 w-4" />
    }
  }

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      case "rejected":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="flex h-full">
      {/* Map Container */}
      <div className="flex-1 relative">
        <div
          ref={mapRef}
          className="w-full h-full bg-muted/20 rounded-lg border"
          style={{
            backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
              linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, rgba(34, 197, 94, 0.05) 100%)
            `,
          }}
        >
          {/* Map Placeholder Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8 bg-background/80 backdrop-blur rounded-lg border">
              <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Interactive WebGIS Map</h3>
              <p className="text-muted-foreground mb-4">
                Zoom Level: {zoomLevel} | Center: {mapCenter[0].toFixed(2)}, {mapCenter[1].toFixed(2)}
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {layers
                  .filter((l) => l.visible)
                  .map((layer) => (
                    <div key={layer.id} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: layer.color }} />
                      <span>
                        {layer.features.length} {layer.name}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <Button size="sm" variant="secondary" onClick={zoomIn}>
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" onClick={zoomOut}>
              <ZoomOut className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" onClick={resetView}>
              <Home className="h-4 w-4" />
            </Button>
          </div>

          {/* Scale and Coordinates */}
          <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur rounded px-3 py-1 text-sm">
            Scale: 1:{Math.pow(2, 20 - zoomLevel).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-80 border-l bg-background/50 backdrop-blur">
        {/* Layer Control */}
        <Card className="m-4 mb-2">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Layers className="h-4 w-4" />
              Map Layers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {layers.map((layer) => (
              <div key={layer.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getLayerIcon(layer.type)}
                  <span className="text-sm font-medium">{layer.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {layer.features.length}
                  </Badge>
                </div>
                <Button size="sm" variant="ghost" onClick={() => toggleLayerVisibility(layer.id)}>
                  {layer.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Feature Information */}
        <Card className="m-4 mt-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Feature Information</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedFeature ? (
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium">{selectedFeature.name}</h4>
                  <Badge variant="outline" className="mt-1">
                    {selectedFeature.type}
                  </Badge>
                  {selectedFeature.status && (
                    <Badge className={`ml-2 ${getStatusColor(selectedFeature.status)}`}>{selectedFeature.status}</Badge>
                  )}
                </div>
                <Separator />
                <div className="space-y-2">
                  {Object.entries(selectedFeature.properties).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-muted-foreground capitalize">{key}:</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">Click on a map feature to view details</p>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="m-4 mt-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {layers.find((l) => l.id === "forests")?.features.length || 0}
                </div>
                <div className="text-xs text-muted-foreground">Forest Areas</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  {layers.find((l) => l.id === "villages")?.features.length || 0}
                </div>
                <div className="text-xs text-muted-foreground">Villages</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">
                  {layers.find((l) => l.id === "claims")?.features.filter((f) => f.status === "pending").length || 0}
                </div>
                <div className="text-xs text-muted-foreground">Pending Claims</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {layers.find((l) => l.id === "claims")?.features.filter((f) => f.status === "approved").length || 0}
                </div>
                <div className="text-xs text-muted-foreground">Approved Claims</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Role Info */}
        {user && (
          <Card className="m-4 mt-2">
            <CardContent className="pt-4">
              <div className="text-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Settings className="h-4 w-4" />
                  <span className="font-medium">Access Level</span>
                </div>
                <Badge variant={user.role === "admin" ? "default" : "secondary"}>{user.role.toUpperCase()}</Badge>
                <p className="text-muted-foreground mt-2 text-xs">
                  {user.role === "admin"
                    ? "Full access to all layers and administrative tools"
                    : user.role === "government"
                      ? "Access to government and public data layers"
                      : "Access to public transparency data only"}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
