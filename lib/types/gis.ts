export interface Coordinates {
  lat: number
  lng: number
}

export interface BoundingBox {
  north: number
  south: number
  east: number
  west: number
}

export interface GISProperties {
  [key: string]: string | number | boolean | null
}

export interface GISFeature {
  id: string
  type: "forest" | "village" | "claim" | "boundary" | "point"
  name: string
  geometry: {
    type: "Point" | "Polygon" | "LineString" | "MultiPolygon"
    coordinates: number[] | number[][] | number[][][]
  }
  properties: GISProperties
  status?: "approved" | "pending" | "rejected" | "under_review"
  createdAt: Date
  updatedAt: Date
  createdBy?: string
}

export interface MapLayer {
  id: string
  name: string
  description?: string
  type: "forest" | "village" | "claim" | "boundary" | "administrative"
  visible: boolean
  opacity: number
  color: string
  strokeColor?: string
  strokeWidth?: number
  features: GISFeature[]
  metadata: {
    source: string
    lastUpdated: Date
    featureCount: number
    bounds: BoundingBox
  }
}

export interface MapViewState {
  center: Coordinates
  zoom: number
  bounds?: BoundingBox
}

export interface ClaimData extends GISFeature {
  claimantName: string
  claimantId: string
  claimType: "individual" | "community" | "traditional"
  area: number // in hectares
  submissionDate: Date
  reviewDate?: Date
  approvalDate?: Date
  documents: string[]
  reviewComments?: string
  assignedOfficer?: string
}

export interface ForestData extends GISFeature {
  forestType: "reserved" | "protected" | "national_park" | "wildlife_sanctuary"
  area: number
  jurisdiction: string
  legalStatus: string
  managementPlan?: string
}

export interface VillageData extends GISFeature {
  population: number
  households: number
  gramPanchayat: string
  block: string
  district: string
  state: string
  hasForestRights: boolean
  activeClaimsCount: number
}
