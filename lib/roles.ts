import type { Role } from "@prisma/client";

export function isAdminRole(role: string | undefined | null): boolean {
  return role === "ADMIN";
}

export function roleLabel(role: Role): string {
  switch (role) {
    case "ADMIN":
      return "Administrator";
    case "DOCTOR":
      return "Doctor";
    case "STAFF":
      return "Staff";
    default:
      return role;
  }
}
