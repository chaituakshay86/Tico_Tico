import { NextRequest } from "next/server";
import { requireAnyPermission, RbacAuthResult } from "@/lib/rbac";

export type AdminAuthResult = RbacAuthResult;

export async function requireAdmin(request: NextRequest): Promise<RbacAuthResult> {
  return requireAnyPermission(request, [
    "SYSTEM_ADMIN",
    "CONTENT_WRITE",
    "MARKETING_WRITE",
    "RESERVATIONS_WRITE",
  ]);
}

