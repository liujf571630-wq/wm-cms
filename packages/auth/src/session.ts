import type { Role } from "./roles";

export type SessionUser = {
  id: string;
  organizationId: string;
  siteIds: string[];
  role: Role;
};
