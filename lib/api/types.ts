export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface ClaimCreateRequest {
  claimType: "individual" | "community" | "traditional" | "habitat"
  claimantName: string
  claimantId: string
  village: string
  district: string
  state: string
  area: number // in hectares
  coordinates: number[][]
  description: string
  documents?: string[]
}

export interface ClaimUpdateRequest extends Partial<ClaimCreateRequest> {
  status?: "pending" | "approved" | "rejected" | "under_review"
  reviewComments?: string
  assignedOfficer?: string
}

export interface ClaimResponse {
  id: string
  applicationNumber: string
  claimType: string
  claimantName: string
  claimantId: string
  village: string
  district: string
  state: string
  area: number
  coordinates: number[][]
  description: string
  status: "pending" | "approved" | "rejected" | "under_review"
  submissionDate: string
  lastUpdated: string
  reviewComments?: string
  assignedOfficer?: string
  documents: string[]
  createdBy: string
}

export interface UserCreateRequest {
  email: string
  name: string
  role: "admin" | "government" | "public" | "tribal" | "ngo"
  organization?: string
}

export interface UserResponse {
  id: string
  email: string
  name: string
  role: string
  organization?: string
  createdAt: string
  lastLogin?: string
  isActive: boolean
}

export interface GISFeatureResponse {
  id: string
  type: "forest" | "village" | "claim" | "boundary"
  name: string
  geometry: {
    type: string
    coordinates: number[] | number[][] | number[][][]
  }
  properties: Record<string, any>
  status?: string
  createdAt: string
  updatedAt: string
}

export interface StatisticsResponse {
  totalClaims: number
  approvedClaims: number
  pendingClaims: number
  rejectedClaims: number
  totalVillages: number
  participatingVillages: number
  forestAreaClaimed: number
  totalForestArea: number
  avgProcessingDays: number
  monthlySubmissions: number
  stateWiseData: Array<{
    state: string
    claims: number
    approved: number
  }>
  claimTypeDistribution: Array<{
    type: string
    count: number
  }>
}
