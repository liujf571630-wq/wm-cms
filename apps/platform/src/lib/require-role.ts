import { can, type Permission, type Role } from "@wm/auth/roles";

export function requireRole(role: Role, permission: Permission) {
  if (!can(role, permission)) {
    throw new Error(`Forbidden: missing ${permission}`);
  }
}
