import type { NextRequest } from "next/server";
import { createSuccessResponse, createErrorResponse, requireAuth, validateRequestBody } from "@/lib/api/middleware";
import type { UserCreateRequest, UserResponse } from "@/lib/api/types";
import { db } from "@/lib/db"; // import your MySQL connection

// GET /api/users - List all users (admin only)
export async function GET(request: NextRequest) {
  return requireAuth(["admin"])(request, async (req) => {
    const { searchParams } = new URL(req.url);
    const page = Number.parseInt(searchParams.get("page") || "1");
    const limit = Number.parseInt(searchParams.get("limit") || "10");
    const role = searchParams.get("role");

    try {
      let query = "SELECT * FROM users";
      const params: any[] = [];

      if (role) {
        query += " WHERE role = ?";
        params.push(role);
      }

      query += " LIMIT ? OFFSET ?";
      params.push(limit, (page - 1) * limit);

      const [rows] = await db.query(query, params);

      return createSuccessResponse(rows, "Users retrieved successfully");
    } catch (error: any) {
      return createErrorResponse(error.message, 500);
    }
  });
}

// POST /api/users - Create a new user (admin only)
export async function POST(request: NextRequest) {
  return requireAuth(["admin"])(
    request,
    validateRequestBody<UserCreateRequest>({})(async (req, body) => {
      try {
        // Check if user already exists
        const [existing] = await db.query("SELECT * FROM users WHERE email = ?", [body.email]);
        if ((existing as any[]).length > 0) {
          return createErrorResponse("User with this email already exists", 409);
        }

        const newUser: Omit<UserResponse, "id"> = {
          email: body.email,
          name: body.name,
          role: body.role,
          organization: body.organization,
          createdAt: new Date().toISOString(),
          lastLogin: null,
          isActive: true,
        };

        const [result]: any = await db.query(
          "INSERT INTO users (email, name, role, organization, createdAt, isActive) VALUES (?, ?, ?, ?, ?, ?)",
          [newUser.email, newUser.name, newUser.role, newUser.organization, newUser.createdAt, newUser.isActive]
        );

        return createSuccessResponse({ id: result.insertId, ...newUser }, "User created successfully");
      } catch (error: any) {
        return createErrorResponse(error.message, 500);
      }
    })
  );
}
