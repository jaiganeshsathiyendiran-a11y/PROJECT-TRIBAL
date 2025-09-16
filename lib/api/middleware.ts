import { type NextRequest, NextResponse } from "next/server"
import type { UserRole } from "@/lib/auth/auth-provider"

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    id: string
    email: string
    name: string
    role: UserRole
    permissions: string[]
  }
}

export function createApiResponse<T>(success: boolean, data?: T, error?: string, message?: string): NextResponse<any> {
  return NextResponse.json({
    success,
    data,
    error,
    message,
  })
}

export function createErrorResponse(error: string, status = 400): NextResponse {
  return NextResponse.json(
    {
      success: false,
      error,
    },
    { status },
  )
}

export function createSuccessResponse<T>(data: T, message?: string): NextResponse {
  return NextResponse.json({
    success: true,
    data,
    message,
  })
}

export async function authenticateRequest(request: NextRequest): Promise<AuthenticatedRequest["user"] | null> {
  try {
    // TODO: Replace with actual JWT token validation when database is connected
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return null
    }

    // Mock authentication for now
    const token = authHeader.substring(7)
    if (token === "mock-admin-token") {
      return {
        id: "1",
        email: "admin@fra-atlas.gov.in",
        name: "System Admin",
        role: "admin",
        permissions: ["read", "write", "delete"],
      }
    }

    if (token === "mock-user-token") {
      return {
        id: "2",
        email: "user@example.com",
        name: "Public User",
        role: "public",
        permissions: ["read"],
      }
    }

    return null
  } catch (error) {
    console.error("Authentication error:", error)
    return null
  }
}

export function requireAuth(requiredRoles?: UserRole[]) {
  return async (request: NextRequest, handler: (req: AuthenticatedRequest) => Promise<NextResponse>) => {
    const user = await authenticateRequest(request)

    if (!user) {
      return createErrorResponse("Authentication required", 401)
    }

    if (requiredRoles && !requiredRoles.includes(user.role)) {
      return createErrorResponse("Insufficient permissions", 403)
    }

    const authenticatedRequest = request as AuthenticatedRequest
    authenticatedRequest.user = user

    return handler(authenticatedRequest)
  }
}

export function validateRequestBody<T>(schema: any) {
  return (handler: (req: NextRequest, body: T) => Promise<NextResponse>) => {
    return async (request: NextRequest) => {
      try {
        const body = await request.json()
        // TODO: Add proper schema validation (e.g., with Zod) when needed
        return handler(request, body as T)
      } catch (error) {
        return createErrorResponse("Invalid request body", 400)
      }
    }
  }
}
