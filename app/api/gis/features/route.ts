import type { NextRequest } from "next/server"
import { createSuccessResponse } from "@/lib/api/middleware"
import type { GISFeatureResponse } from "@/lib/api/types"

// Mock GIS features data
const mockGISFeatures: GISFeatureResponse[] = [
  {
    id: "forest-1",
    type: "forest",
    name: "Satpura Forest Reserve",
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [78.5, 22.3],
          [78.7, 22.3],
          [78.7, 22.5],
          [78.5, 22.5],
          [78.5, 22.3],
        ],
      ],
    },
    properties: {
      area: 2500,
      type: "Reserved Forest",
      jurisdiction: "Madhya Pradesh Forest Department",
    },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "village-1",
    type: "village",
    name: "Bamhani Village",
    geometry: {
      type: "Point",
      coordinates: [78.6, 22.4],
    },
    properties: {
      population: 1200,
      households: 240,
      gramPanchayat: "Bamhani GP",
      block: "Mandla",
      district: "Mandla",
      state: "Madhya Pradesh",
    },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "claim-1",
    type: "claim",
    name: "Individual Forest Rights - Bamhani",
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [78.58, 22.38],
          [78.62, 22.38],
          [78.62, 22.42],
          [78.58, 22.42],
          [78.58, 22.38],
        ],
      ],
    },
    properties: {
      claimant: "Ramesh Kumar",
      area: 2.5,
      claimType: "Individual",
      applicationNumber: "FRA-2024-MP-001",
    },
    status: "pending",
    createdAt: "2024-01-15T00:00:00Z",
    updatedAt: "2024-03-01T00:00:00Z",
  },
]

// GET /api/gis/features - Get GIS features with filtering
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get("type")
  const bbox = searchParams.get("bbox") // bounding box: "minLng,minLat,maxLng,maxLat"

  let filteredFeatures = mockGISFeatures

  // Filter by type
  if (type) {
    filteredFeatures = filteredFeatures.filter((feature) => feature.type === type)
  }

  // Filter by bounding box
  if (bbox) {
    const [minLng, minLat, maxLng, maxLat] = bbox.split(",").map(Number)
    filteredFeatures = filteredFeatures.filter((feature) => {
      // Simple point-in-bbox check (for more complex geometries, use proper GIS library)
      if (feature.geometry.type === "Point") {
        const [lng, lat] = feature.geometry.coordinates as number[]
        return lng >= minLng && lng <= maxLng && lat >= minLat && lat <= maxLat
      }
      return true // For now, include all non-point features
    })
  }

  return createSuccessResponse(filteredFeatures, "GIS features retrieved successfully")
}
