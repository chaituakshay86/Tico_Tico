import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { extractToken, verifyToken } from "@/lib/auth";
import { RoleEnum } from "@/lib/enums";
import type { Role } from "@/lib/enums";

// Enterprise Logical Roles mapping to Prisma Role enum
export type EnterpriseRole =
  | "SUPER_ADMINISTRATOR"
  | "ADMINISTRATOR"
  | "CONTENT_EDITOR"
  | "MARKETING_MANAGER"
  | "RESERVATIONS_MANAGER"
  | "CUSTOMER_SUPPORT"
  | "READ_ONLY_AUDITOR"
  | "GUEST";

// Defined permissions for RBAC
export type Permission =
  | "SYSTEM_ADMIN"
  | "CONTENT_WRITE"
  | "MARKETING_WRITE"
  | "RESERVATIONS_WRITE"
  | "SUPPORT_READ"
  | "AUDIT_READ";

// Database Role to Enterprise Role mapping helper
export function mapDbRoleToEnterpriseRole(role: Role | string): EnterpriseRole {
  switch (role) {
    case "OWNER":
      return "SUPER_ADMINISTRATOR";
    case "ADMIN":
      return "ADMINISTRATOR";
    case "CONCIERGE":
      return "CUSTOMER_SUPPORT";
    case "GUEST":
    default:
      return "GUEST";
  }
}

// Enterprise Role to Permissions Map
const ROLE_PERMISSIONS_MAP: Record<EnterpriseRole, Permission[]> = {
  SUPER_ADMINISTRATOR: [
    "SYSTEM_ADMIN",
    "CONTENT_WRITE",
    "MARKETING_WRITE",
    "RESERVATIONS_WRITE",
    "SUPPORT_READ",
    "AUDIT_READ",
  ],
  ADMINISTRATOR: [
    "CONTENT_WRITE",
    "MARKETING_WRITE",
    "RESERVATIONS_WRITE",
    "SUPPORT_READ",
    "AUDIT_READ",
  ],
  CONTENT_EDITOR: ["CONTENT_WRITE", "AUDIT_READ"],
  MARKETING_MANAGER: ["MARKETING_WRITE", "AUDIT_READ"],
  RESERVATIONS_MANAGER: ["RESERVATIONS_WRITE", "SUPPORT_READ", "AUDIT_READ"],
  CUSTOMER_SUPPORT: ["SUPPORT_READ", "AUDIT_READ"],
  READ_ONLY_AUDITOR: ["AUDIT_READ"],
  GUEST: [],
};

// Also support direct DB Role mapping for permissions
const DB_ROLE_PERMISSIONS_MAP: Record<Role | string, Permission[]> = {
  OWNER: ROLE_PERMISSIONS_MAP.SUPER_ADMINISTRATOR,
  ADMIN: ROLE_PERMISSIONS_MAP.ADMINISTRATOR,
  CONCIERGE: [
    "SUPPORT_READ",
    "RESERVATIONS_WRITE",
    "AUDIT_READ",
  ],
  GUEST: [],
};

/**
 * Checks if a given DB Role or Enterprise Role has a specific permission.
 */
export function hasPermission(
  role: Role | EnterpriseRole | string,
  permission: Permission
): boolean {
  // Check if role matches direct DB role map
  const dbPermissions = DB_ROLE_PERMISSIONS_MAP[role as Role];
  if (dbPermissions && dbPermissions.includes(permission)) {
    return true;
  }

  // Check enterprise role map
  const entPermissions = ROLE_PERMISSIONS_MAP[role as EnterpriseRole];
  if (entPermissions && entPermissions.includes(permission)) {
    return true;
  }

  // Check if role is OWNER or SUPER_ADMINISTRATOR (has all permissions)
  if (role === "OWNER" || role === "SUPER_ADMINISTRATOR") {
    return true;
  }

  return false;
}

export interface RbacAuthResult {
  authorized: boolean;
  status?: number;
  error?: string;
  user?: {
    id: string;
    email: string;
    role: Role | string;
    enterpriseRole: EnterpriseRole;
  };
}

/**
 * Authenticates request and verifies user has the required permission.
 */
export async function requirePermission(
  request: NextRequest,
  permission: Permission
): Promise<RbacAuthResult> {
  const token = extractToken(request);

  if (!token) {
    return {
      authorized: false,
      status: 401,
      error: "Unauthorized access. Authentication required.",
    };
  }

  const payload = verifyToken(token);

  if (!payload) {
    return {
      authorized: false,
      status: 401,
      error: "Invalid or expired session token.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      email: true,
      role: true,
    },
  });

  if (!user) {
    return {
      authorized: false,
      status: 401,
      error: "User account not found.",
    };
  }

  const enterpriseRole = mapDbRoleToEnterpriseRole(user.role);

  if (!hasPermission(user.role, permission)) {
    return {
      authorized: false,
      status: 403,
      error: `Forbidden: Permission '${permission}' required for user role '${user.role}'.`,
    };
  }

  return {
    authorized: true,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      enterpriseRole,
    },
  };
}

/**
 * Authenticates request and verifies user has ANY of the specified permissions.
 */
export async function requireAnyPermission(
  request: NextRequest,
  permissions: Permission[]
): Promise<RbacAuthResult> {
  const token = extractToken(request);

  if (!token) {
    return {
      authorized: false,
      status: 401,
      error: "Unauthorized access. Authentication required.",
    };
  }

  const payload = verifyToken(token);

  if (!payload) {
    return {
      authorized: false,
      status: 401,
      error: "Invalid or expired session token.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      email: true,
      role: true,
    },
  });

  if (!user) {
    return {
      authorized: false,
      status: 401,
      error: "User account not found.",
    };
  }

  const enterpriseRole = mapDbRoleToEnterpriseRole(user.role);
  const userHasPermission = permissions.some((perm) => hasPermission(user.role, perm));

  if (!userHasPermission) {
    return {
      authorized: false,
      status: 403,
      error: `Forbidden: One of permissions [${permissions.join(", ")}] required for user role '${user.role}'.`,
    };
  }

  return {
    authorized: true,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      enterpriseRole,
    },
  };
}
